import { type Lang, UI } from "../i18n";
import { esc } from "../lib/html";

/** A function for each {{directive}}, because some captions change with the language. */
export type Snippets = Record<string, (lang: Lang) => string>;

const box = (lang: Lang, text: string, label: string) =>
  `<button type="button" class="copy" hidden aria-label="${esc(label)}">${UI[lang].copy}</button><pre tabindex="0"><code>${esc(text)}</code></pre>`;

export const codeBlock = (lang: Lang, text: string) => `<div class="code">${box(lang, text, UI[lang].copyCode)}</div>`;

/** Code with the file it belongs to. */
export const inFile = (lang: Lang, where: string, text: string) =>
  `<div class="code named"><p class="path mono">${esc(where)}</p>${box(lang, text, UI[lang].copyFile(where))}</div>`;
