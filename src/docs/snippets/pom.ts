import { element, swap } from "../../lib/example";
import { type Snippets, inFile } from "../code";

const POM = "pom.xml";

/** The dependency of a connector, with its version, and the repository of the snapshots. */
export const inPom = (connector: string): Snippets => {
  const property = `tenavu-${connector}.version`;
  const version = element(POM, property, "").replace(/<[^>]+>/g, "");
  const dependency = element(POM, "dependency", `tenavu-${connector}-connector`);
  return {
    dep: (l) => inFile(l, POM, swap(dependency, new RegExp(`\\$\\{${property}\\}`), version)),
    repo: (l) => inFile(l, POM, element(POM, "repository", "central-snapshots")),
  };
};
