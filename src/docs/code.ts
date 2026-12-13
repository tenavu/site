import { type Lang, UI } from "../i18n";
import { esc } from "../lib/html";

/** A function for each {{directive}}, because some captions change with the language. */
export type Snippets = Record<string, (lang: Lang) => string>;

const button = (lang: Lang, label: string) =>
  `<button type="button" class="copy" hidden aria-label="${esc(label)}">${UI[lang].copy}</button>`;
const box = (lang: Lang, text: string, label: string) =>
  `${button(lang, label)}<pre tabindex="0"><code>${esc(text)}</code></pre>`;

export const codeBlock = (lang: Lang, text: string) => `<div class="code">${box(lang, text, UI[lang].copyCode)}</div>`;

/** The caption of code that has less than its file. */
export const short = (lang: Lang, path: string) => `${path}, ${lang === "pt" ? "encurtado" : "shortened"}`;

/** Code with the file it belongs to. */
export const inFile = (lang: Lang, where: string, text: string) =>
  `<div class="code named"><p class="path mono">${esc(where)}</p>${box(lang, text, UI[lang].copyFile(where))}</div>`;

/** The same for text with long lines, which break instead of scrolling. */
export const prose = (lang: Lang, where: string, text: string) =>
  inFile(lang, where, text).replace('class="code named"', 'class="code named wrap"');

/** Code of a product page. `lit` are the parts that the page talks about; an answer or a log has nothing to copy. */
export const shown = (
  lang: Lang,
  where: string,
  text: string,
  { lit = [], copy = false }: { lit?: string[]; copy?: boolean } = {},
) => {
  let code = esc(text);
  for (const part of lit) {
    if (!code.includes(esc(part))) throw new Error(`${where} has no ${part}`);
    code = code.replace(esc(part), (found) => `<mark>${found}</mark>`);
  }
  return `<div class="code named wrap"><p class="path mono">${esc(where)}</p>${copy ? button(lang, UI[lang].copyFile(where)) : ""}<pre tabindex="0"><code>${code}</code></pre></div>`;
};

/** Code whose parts depend on what the reader picked: "errors", "errors+logger" (both), "errors-logger" (the first only). */
export const parts = (lang: Lang, where: string, list: [when: string, text: string][]) => {
  const all = list.map(([when, text]) =>
    when ? `<span data-when="${when}"${when.includes("-") ? " hidden" : ""}>${esc(text)}\n</span>` : `${esc(text)}\n`,
  );
  return `<div class="code named"><p class="path mono">${esc(where)}</p>${button(lang, UI[lang].copyFile(where))}<pre tabindex="0"><code>${all.join("")}</code></pre></div>`;
};

/** Several files, one at a time. Without JavaScript they are all there, one after the other. */
export const files = (lang: Lang, list: { path: string; text: string }[]) => {
  const tree = list.map(
    ({ path }, i) =>
      `<button type="button" aria-pressed="${i === 0}" class="mono">${esc(path.split("/").pop()!)}</button>`,
  );
  const all = list.map(({ path, text }) => `<div data-file>${inFile(lang, path, text)}</div>`);
  return `<div class="files"><div class="tree" role="group" aria-label="${UI[lang].files}" hidden>${tree.join("")}</div>${all.join("")}</div>`;
};
