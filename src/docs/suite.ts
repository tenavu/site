import { file, having } from "../lib/example";

const SUITE = "src/test/munit/payments-test-suite.xml";
const COMMIT = import.meta.glob<string>("/examples/tenavu-examples/COMMIT", {
  query: "?raw",
  import: "default",
  eager: true,
});
const commit = Object.values(COMMIT)[0]!.trim();
const text = file(SUITE);
const names = [...text.matchAll(/<munit:test name="([^"]+)"/g)].map((found) => found[1]!);

/** How many tests the suite of the example has. */
export const total = names.length;

/** A test of the example: where it is, when it still has the values that the page says it checks. */
export const test = (name: string, ...checks: string[]) => {
  const at = text.indexOf(`<munit:test name="${name}"`);
  if (at < 0) throw new Error(`The example has no test ${name}`);
  having(text.slice(at, text.indexOf("</munit:test>", at)), ...checks);
  const line = text.slice(0, at).split("\n").length;
  return { name, href: `https://github.com/tenavu/tenavu-examples/blob/${commit}/${SUITE}#L${line}` };
};

/** Each test with its sentence, in the same order. */
export const withText = <T>(tests: readonly T[], texts: readonly string[]) => {
  if (tests.length !== texts.length) throw new Error(`${tests.length} tests and ${texts.length} texts`);
  return tests.map((one, i) => ({ ...one, text: texts[i]! }));
};

/** The page shows every test of the suite, once. */
export const complete = (shown: string[]) => {
  const left = names.filter((name) => !shown.includes(name));
  const twice = shown.filter((name, i) => shown.indexOf(name) !== i);
  if (left.length) throw new Error(`The page leaves out: ${left.join(", ")}`);
  if (twice.length) throw new Error(`The page has twice: ${twice.join(", ")}`);
};
