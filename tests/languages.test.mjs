// The two languages have the same pages, with the same code, tables and links.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const ROOT = new URL("../content/docs/", import.meta.url);
const pages = (lang) =>
  readdirSync(new URL(lang, ROOT), { recursive: true })
    .filter((file) => file.endsWith(".md"))
    .sort();
const all = (text, pattern) => [...text.matchAll(pattern)].map((found) => found[1] ?? found[0]);
/** What a reader fills in, or reads in a comment, is in the language of the page also inside the code. */
const PLACEHOLDERS = {
  "<sua aplicação>": "<your application>",
  "<nome>": "<name>",
  "<configuração>": "<configuration>",
  "sua-empresa": "your-company",
  "o modelo de projeto da empresa tem as suas próprias pastas": "the company's project template has its own folders",
  "aqui todo build já usa Maven 3.9 e Java 17": "every build here already uses Maven 3.9 and Java 17",
  "Todo flow de endpoint novo grava uma linha na entrada e uma na saída.": "Every new endpoint flow logs one line on entry and one on exit.",
  "O time de suporte procura as duas linhas.": "The support team looks for both lines.",
  "cada flow de endpoint novo tem dois loggers": "each new endpoint flow has two loggers",
};
const neutral = (code) =>
  Object.entries(PLACEHOLDERS)
    .reduce((text, [pt, en]) => text.replaceAll(pt, en), code)
    .replace(/<!--[\s\S]*?-->/g, "<!-- -->")
    .replace(/^(\s*)# .*$/gm, "$1#");
/** What must be equal in the two languages. An anchor is a translated heading, so it is left out. */
const shape = (text) => ({
  headings: all(text, /^(#+) /gm),
  snippets: all(text, /\{\{([^}]+)\}\}/g),
  blocks: all(text, /^```[\s\S]*?^```/gm).map(neutral),
  rows: all(text, /^\|/gm).length,
  inline: [...new Set(all(text, /`[^`\n]+`/g).map(neutral))].sort(),
  links: all(text, /\]\(([^)#\s]+)/g).sort(),
});

test("each page exists in English and in Portuguese", () => {
  assert.deepEqual(pages("pt"), pages("en"));
});

for (const page of pages("en")) {
  test(`${page} says the same in both languages`, () => {
    const [en, pt] = ["en", "pt"].map((lang) => shape(readFileSync(new URL(`${lang}/${page}`, ROOT), "utf8")));
    assert.deepEqual(pt, en);
  });
}
