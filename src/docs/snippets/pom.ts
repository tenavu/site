import { element, swap } from "../../lib/example";
import { type Snippets, inFile } from "../code";

const POM = "pom.xml";

/** The dependency of a connector, with its version. */
export const dependency = (connector: string) => {
  const property = `tenavu-${connector}.version`;
  const version = element(POM, property, "").replace(/<[^>]+>/g, "");
  return swap(element(POM, "dependency", `tenavu-${connector}-connector`), new RegExp(`\\$\\{${property}\\}`), version);
};
export const REPOSITORY = element(POM, "repository", "central-snapshots");

/** The dependency and the repository of the snapshots, for the docs. */
export const inPom = (connector: string): Snippets => ({
  dep: (l) => inFile(l, POM, dependency(connector)),
  repo: (l) => inFile(l, POM, REPOSITORY),
});
