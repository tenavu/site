import { CONNECTORS } from "../../items";
import { element, having } from "../../lib/example";
import { type Snippets, inFile } from "../code";

const POM = "pom.xml";

/** The dependency of a connector, with the version of its page. The example takes the version from its parent, so its
 * dependency has none: a reader without the parent needs it written. */
export const dependency = (connector: string) => {
  const item = CONNECTORS.find((one) => one.key === connector);
  if (!item) throw new Error(`No connector ${connector}`);
  const code = having(element(POM, "dependency", `tenavu-${connector}-connector`), "</artifactId>");
  return code.replace("</artifactId>", `</artifactId>\n  <version>${item.version}</version>`);
};

const NOTE = {
  en: 'With <a href="/tools/bom/">tenavu-app-parent</a>, you leave the version out.',
  pt: 'Com o <a href="/pt/tools/bom/">tenavu-app-parent</a>, você não escreve a versão.',
} as const;

/** The dependency, for the docs. */
export const inPom = (connector: string): Snippets => ({
  dep: (l) => `${inFile(l, POM, dependency(connector))}<p class="fine">${NOTE[l]}</p>`,
});
