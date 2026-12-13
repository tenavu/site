// Copies the files that the docs quote from tenavu-examples, at one commit:
//   npm run sync-example -- <commit>
// The copy is committed, so a build needs no network and a page changes only with a pull request.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const FILES = [
  "pom.xml",
  "src/main/mule/common/global.xml",
  "src/main/mule/payments-api.xml",
  "src/main/mule/impl/payments.xml",
  "src/main/mule/impl/settlements.xml",
  "src/main/resources/properties/config-dev.yaml",
  "src/main/resources/properties/config-local.yaml",
];
const commit = process.argv[2];
if (!/^[0-9a-f]{40}$/.test(commit ?? "")) throw new Error("Give the full commit of tenavu-examples.");

const texts = await Promise.all(
  FILES.map(async (file) => {
    const answer = await fetch(`https://raw.githubusercontent.com/tenavu/tenavu-examples/${commit}/${file}`);
    if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
    return answer.text();
  }),
);
for (const [i, file] of FILES.entries()) {
  const path = new URL(`../examples/tenavu-examples/${file}`, import.meta.url);
  await mkdir(dirname(path.pathname), { recursive: true });
  await writeFile(path, texts[i]);
}
await writeFile(new URL("../examples/tenavu-examples/COMMIT", import.meta.url), `${commit}\n`);
