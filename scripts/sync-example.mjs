// Copies the files that the docs quote from a repository of tenavu, at one commit:
//   npm run sync-example -- <repository> <commit>
// The copy is committed, so a build needs no network and a page changes only with a pull request.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const FILES = {
  "tenavu-examples": [
    "pom.xml",
    "src/main/mule/common/error-handler.xml",
    "src/main/mule/common/global.xml",
    "src/main/mule/payments-api.xml",
    "src/main/mule/impl/payments.xml",
    "src/main/mule/impl/risk.xml",
    "src/main/mule/impl/settlements.xml",
    "src/main/resources/log4j2.xml",
    "src/main/resources/properties/config.yaml",
    "src/main/resources/properties/config-dev.yaml",
    "src/main/resources/properties/config-local.yaml",
    "src/main/resources/tenavu/errors.yaml",
    "src/main/resources/tenavu/errors/acme-errors.yaml",
    "src/main/resources/tenavu/policies/acme-baseline.yaml",
    "src/main/resources/tenavu/policy.yaml",
    "src/test/munit/payments-test-suite.xml",
  ],
  // The three POMs of the BOMs and the parent: the page of the tools counts and lists from them.
  "tenavu-bom": ["tenavu-bom/pom.xml", "tenavu-platform-bom/pom.xml", "tenavu-app-parent/pom.xml"],
  // The handler that the connector brings ready made.
  "tenavu-errors": ["src/main/resources/tenavu/errors.xml"],
  // Three APIs that call each other: what the example, one application, does not have.
  "tenavu-tests": [
    "layers/orders-exp-api/src/main/resources/app.properties",
    "layers/orders-prc-api/src/main/mule/orders.xml",
  ],
};
const [repository, commit] = process.argv.slice(2);
if (!Object.hasOwn(FILES, repository ?? "")) throw new Error(`Give a repository: ${Object.keys(FILES).join(", ")}.`);
if (!/^[0-9a-f]{40}$/.test(commit ?? "")) throw new Error(`Give the full commit of ${repository}.`);

const files = FILES[repository];
const texts = await Promise.all(
  files.map(async (file) => {
    const answer = await fetch(`https://raw.githubusercontent.com/tenavu/${repository}/${commit}/${file}`);
    if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
    return answer.text();
  }),
);
const folder = new URL(`../examples/${repository}/`, import.meta.url);
for (const [i, file] of files.entries()) {
  const path = new URL(file, folder);
  await mkdir(dirname(path.pathname), { recursive: true });
  await writeFile(path, texts[i]);
}
await writeFile(new URL("COMMIT", folder), `${commit}\n`);
