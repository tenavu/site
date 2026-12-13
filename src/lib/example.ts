// The code of the docs is read from the copy of tenavu-examples (scripts/sync-example.mjs): nothing is retyped.
const FILES = import.meta.glob<string>("/examples/tenavu-examples/src/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
});

const file = (path: string) => {
  const text = FILES[`/examples/tenavu-examples/${path}`];
  if (text === undefined) throw new Error(`${path} is not in examples/tenavu-examples`);
  return text.trimEnd();
};

/** The lines from the one with `from` to the first one with `to`, without the indentation they share. */
export const cut = (path: string, from: string, to = from) => {
  const lines = file(path).split("\n");
  const start = lines.findIndex((line) => line.includes(from));
  const end = lines.findIndex((line, i) => i >= start && line.includes(to));
  if (start < 0 || end < 0) throw new Error(`${path} has no lines from ${from} to ${to}`);
  const part = lines.slice(start, end + 1);
  const edge = Math.min(...part.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return part.map((line) => line.slice(edge)).join("\n");
};

/** Without `doc:name`, which Studio writes by itself. */
export const plain = (code: string) => code.replace(/\s+doc:name="[^"]*"/g, "");

/** One attribute in each line, for a narrow column. */
export const tall = (code: string) => plain(code).replace(/\s+([\w-]+)="/g, '\n  $1="');
