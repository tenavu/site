import { Marked } from "marked";
import { type Lang, url } from "../i18n";
import { esc } from "../lib/html";
import { codeBlock } from "./code";
import { PRODUCTS, type Product, docPath } from "./products";

const PAGES = import.meta.glob<string>("/content/docs/**/*.md", { query: "?raw", import: "default", eager: true });

/** The address of a heading: its words, in lower case and without accents. */
const anchor = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/<[^>]+>|&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9 -]/g, "")
    .trim()
    .replace(/ /g, "-");

// The docs that come in the next pull requests (SW-301). Until then a link to them opens the repository,
// which does not have all that the page promises: the site is not deployed before this list is empty.
const COMING = ["errors", "logger"];

/** A link between two Markdown files becomes the address of the page. */
const address = (lang: Lang, from: string, href: string) => {
  const link = href.match(/^(?:\.\.\/([a-z]+)\/)?([a-z-]+)\.md(#.*)?$/);
  if (!link) return href;
  const [, product = from, slug, hash = ""] = link;
  if (COMING.includes(product)) return `https://github.com/tenavu/tenavu-${product}#readme`;
  if (!PRODUCTS.some((p) => p.key === product)) throw new Error(`${href}: there are no docs of ${product}`);
  return url(lang, docPath(product, slug!)) + hash;
};

export interface Rendered {
  html: string;
  /** The second-level headings, for "On this page". */
  headings: { id: string; html: string }[];
}

export const render = (lang: Lang, product: Product, slug: string): Rendered => {
  const path = `/content/docs/${lang}/${product.key}/${slug}.md`;
  const source = PAGES[path];
  if (source === undefined) throw new Error(`${path} does not exist`);
  const headings: Rendered["headings"] = [];

  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const html = this.parser.parseInline(tokens);
        if (depth === 1) return `<h1>${html}</h1>\n`;
        const id = anchor(text);
        if (depth === 2) headings.push({ id, html: html.replace(/<\/?a\b[^>]*>/g, "") });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      code: ({ text }) => codeBlock(lang, text),
      link({ href, tokens }) {
        return `<a href="${esc(address(lang, product.key, href))}">${this.parser.parseInline(tokens)}</a>`;
      },
      // On a phone the table becomes a list, and `data-h` says which column each value is from.
      table({ header, rows }) {
        const bare = header.every((cell) => !cell.text);
        const head = header.map((cell) => `<th scope="col">${this.parser.parseInline(cell.tokens)}</th>`).join("");
        const body = rows
          .map((row) => {
            const cells = row.map(
              (cell, i) =>
                `<td data-h="${esc(header[i]!.text.replace(/`/g, ""))}">${this.parser.parseInline(cell.tokens)}</td>`,
            );
            return `<tr>${cells.join("")}</tr>`;
          })
          .join("");
        return `<div class="table-wrap"><table class="doc-table${bare ? " bare" : ""}">${bare ? "" : `<thead><tr>${head}</tr></thead>`}<tbody>${body}</tbody></table></div>`;
      },
    },
  });

  const html = (marked.parse(source) as string).replace(/<p>\{\{([^}]+)\}\}<\/p>/g, (_, name: string) => {
    const snippet = product.snippets[name];
    if (!snippet) throw new Error(`${path}: there is no snippet ${name}`);
    return snippet(lang);
  });
  if (html.includes("{{")) throw new Error(`${path}: a {{directive}} must be alone in its paragraph`);
  return { html, headings };
};
