// The code of the docs is read from the copies in examples/ (scripts/sync-example.mjs): nothing is retyped.
const FILES = import.meta.glob<string>("/examples/**/*", { query: "?raw", import: "default", eager: true });

/** A whole file of tenavu-examples, or of another repository when the path is `repository:path`. */
export const file = (path: string) => {
  const where = path.includes(":") ? path.replace(":", "/") : `tenavu-examples/${path}`;
  const text = FILES[`/examples/${where}`];
  if (text === undefined) throw new Error(`${where} is not in examples/`);
  return text.trimEnd();
};

/** Whether the code starts with an element or a comment, and closes every element that it opens. */
const isWhole = (code: string) => {
  const open: string[] = [];
  const rest = code
    .replace(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>/g, "")
    .replace(/<(\/?)([\w:-]+)(?:\s+[\w:-]+="[^"]*")*\s*(\/?)>/g, (_, closes: string, tag: string, alone: string) => {
      if (closes && open.pop() !== tag) open.push("out of order");
      if (!closes && !alone) open.push(tag);
      return "";
    });
  return /^\s*</.test(code) && open.length === 0 && !/<[\w/]/.test(rest);
};

/** The lines from the one with `from` to the first one with `to`, without the indentation they share. */
export const cut = (path: string, from: string, to = from) => {
  const lines = file(path).split("\n");
  const start = lines.findIndex((line) => line.includes(from));
  const end = lines.findIndex((line, i) => i >= start && line.includes(to));
  if (start < 0 || end < 0) throw new Error(`${path} has no lines from ${from} to ${to}`);
  const part = lines.slice(start, end + 1);
  const edge = Math.min(...part.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  const code = part.map((line) => line.slice(edge)).join("\n");
  if (path.endsWith(".xml") && !isWhole(code))
    throw new Error(`${path}: the code from ${from} starts or stops inside an element`);
  return code;
};

/** A whole element: from the line with `from` to the one that closes it, at the same indentation. */
export const block = (path: string, from: string) => {
  const lines = file(path).split("\n");
  const start = lines.findIndex((line) => line.includes(from));
  const [, edge, tag] = lines[start]?.match(/^( *)<([\w:-]+)/) ?? [];
  const end = lines.findIndex((line, i) => i > start && line === `${edge}</${tag}>`);
  if (tag === undefined || end < 0) throw new Error(`${path} has no element with ${from}`);
  const inside = lines.slice(start + 1, end);
  // An element that closes itself has no closing tag: the one found is of another element.
  if (inside.some((line) => line.startsWith(`${edge}<`)))
    throw new Error(`${path}: ${from} has no closing tag of its own`);
  return lines
    .slice(start, end + 1)
    .map((line) => line.slice(edge!.length))
    .join("\n");
};

/** One entry of a YAML file: its key and the lines that are further in, without its indentation. */
export const entry = (path: string, key: string) => {
  const lines = file(path).split("\n");
  const start = lines.findIndex((line) => line.trim() === `${key}:`);
  if (start < 0) throw new Error(`${path} has no ${key}`);
  const edge = lines[start]!.search(/\S/);
  const next = lines.findIndex((line, i) => i > start && /^\s*[^\s#]/.test(line) && line.search(/\S/) <= edge);
  return lines
    .slice(start, next < 0 ? undefined : next)
    .map((line) => line.slice(edge))
    .join("\n");
};

/** Without `doc:name`, which Studio writes by itself. */
export const plain = (code: string) => code.replace(/\s+doc:name="[^"]*"/g, "");

/** Without the comments that take whole lines. */
export const uncommented = (code: string) => code.replace(/^\s*<!--[\s\S]*?-->\n/gm, "");

/** One attribute in each line, for a narrow column. */
export const tall = (code: string) => plain(code).replace(/\s+([\w-]+)="/g, '\n  $1="');

/** The first `<tag>` that holds `text`, without its indentation. */
export const element = (path: string, tag: string, text: string) => {
  const all = file(path).match(new RegExp(`^ *<${tag}>[\\s\\S]*?</${tag}>`, "gm")) ?? [];
  const found = all.find((one) => one.includes(text));
  if (!found) throw new Error(`${path} has no <${tag}> with ${text}`);
  const edge = found.search(/\S/);
  return found
    .split("\n")
    .map((line) => line.slice(edge))
    .join("\n");
};

/** The same code, when it still has what the page says about it. */
export const having = (code: string, ...parts: string[]) => {
  for (const part of parts) if (!code.includes(part)) throw new Error(`The example has no ${part} in:\n${code}`);
  return code;
};

/** `replace` that fails when the example changed and there is nothing to replace. */
export const swap = (code: string, pattern: RegExp, by: string) => {
  if (code.search(pattern) < 0) throw new Error(`Nothing in the example matches ${pattern}`);
  return code.replace(pattern, by);
};
