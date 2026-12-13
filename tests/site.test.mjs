// Reads the built site (npm run build first): every link of ours exists, and every page has its Markdown.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const DIST = new URL("../dist/", import.meta.url);
const SITE = "https://tenavu.com";
const files = readdirSync(DIST, { recursive: true }).filter((file) => file.endsWith(".html"));
const html = new Map(
  files.map((file) => [`/${file.replace(/index\.html$/, "")}`, readFileSync(new URL(file, DIST), "utf8")]),
);

test("every link to this site leads to a page, and to a heading when it names one", () => {
  const broken = [];
  for (const [page, text] of html) {
    for (const [, href] of text.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const target = new URL(href, SITE + page);
      if (target.origin !== SITE) continue;
      const found = html.get(target.pathname);
      const file = new URL(`.${target.pathname}`, DIST);
      const id = decodeURIComponent(target.hash.slice(1));
      if (
        found === undefined ? target.pathname.endsWith("/") || !existsSync(file) : id && !found.includes(`id="${id}"`)
      )
        broken.push(`${page} -> ${href}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("every Markdown file is a page of the menu", () => {
  const docs = readdirSync(new URL("../content/docs/", import.meta.url), { recursive: true }).filter((file) =>
    file.endsWith(".md"),
  );
  const missing = docs.filter((file) => {
    const [lang, product, page] = file.replace(/\.md$/, "").split("/");
    return !html.has(`${lang === "pt" ? "/pt" : ""}/docs/${product}/${page === "index" ? "" : `${page}/`}`);
  });
  assert.deepEqual(missing, []);
});
