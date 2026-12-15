// Reads the built site (npm run build first): every address the site had before the new design (SW-441) still
// leads to a page, because READMEs, the organisation profile and search engines link to them.
// tests/addresses.txt holds them, one per line, as the build of main wrote them on 2026-12-15.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const DIST = new URL("../dist/", import.meta.url);
const addresses = readFileSync(new URL("./addresses.txt", import.meta.url), "utf8").split("\n").filter(Boolean);

test("every address of the site before the new design still exists", () => {
  const missing = addresses.filter((address) => !existsSync(new URL(`.${address.endsWith("/") ? `${address}index.html` : address}`, DIST)));
  assert.deepEqual(missing, []);
});
