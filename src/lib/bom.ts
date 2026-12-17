// What the page of the BOMs and the parent says about them is read from their POMs (examples/tenavu-bom, at one
// commit of tenavu-bom): a count, a version or a name is never typed here. A POM that no longer has what the page
// reads stops the build.
import { file } from "./example";

const PATH = {
  bom: "tenavu-bom:tenavu-bom/pom.xml",
  platform: "tenavu-bom:tenavu-platform-bom/pom.xml",
  parent: "tenavu-bom:tenavu-app-parent/pom.xml",
} as const;
export type Pom = keyof typeof PATH;

const text = (pom: Pom) => file(PATH[pom]);
const part = (xml: string, tag: string) => {
  const found = xml.match(new RegExp(`<${tag}>[\\s\\S]*?</${tag}>`));
  if (!found) throw new Error(`The POM has no <${tag}>`);
  return found[0];
};

/** The properties of a POM, by name. */
export const properties = (pom: Pom) =>
  Object.fromEntries([...part(text(pom), "properties").matchAll(/<([\w.-]+)>([^<]*)<\/\1>/g)].map((m) => [m[1]!, m[2]!]));

/** The properties a POM sees: its own, and those of the POMs it inherits (the parent inherits the platform BOM). */
const seen = (pom: Pom): Record<string, string> =>
  pom === "parent" ? { ...properties("platform"), ...properties("parent") } : properties(pom);

const resolve = (value: string, props: Record<string, string>) =>
  value.replace(/\$\{([^}]+)\}/g, (_, name: string) => {
    const found = props[name];
    if (found === undefined) throw new Error(`No property ${name}`);
    return found;
  });

export interface Managed {
  group: string;
  artifact: string;
  version: string;
  /** The property that holds the version, when it has one. */
  property?: string;
}

/** The dependencies a POM manages, in the groups its comments make (a comment before the dependencies of a group). */
export const managed = (pom: Pom) => {
  const props = seen(pom);
  const body = part(text(pom), "dependencyManagement");
  const groups: { title: string; items: Managed[] }[] = [];
  // Before the first comment, a POM with no comments has its dependencies in one group with no title.
  const pieces = body.split(/<!--\s*/).map((piece, i) => (i === 0 ? ["", piece] : (piece.split(/\s*-->/) as [string, string])));
  for (const [title, rest] of pieces as [string, string][]) {
    const items = [...rest.matchAll(/<dependency>\s*<groupId>([^<]+)<\/groupId>\s*<artifactId>([^<]+)<\/artifactId>\s*<version>([^<]+)<\/version>/g)].map(
      (m) => ({
        group: m[1]!,
        artifact: m[2]!,
        version: resolve(m[3]!, props),
        property: m[3]!.match(/^\$\{([^}]+)\}$/)?.[1],
      }),
    );
    if (items.length) groups.push({ title: title.trim(), items });
  }
  return groups;
};

/** The repositories of a POM, with their ids and addresses. */
export const repositories = (pom: Pom) => {
  const body = part(text(pom), "repositories");
  return [...body.matchAll(/<repository>\s*<id>([^<]+)<\/id>\s*<url>([^<]+)<\/url>/g)].map((m) => ({ id: m[1]!, url: m[2]! }));
};

/** The plugins of the pluginManagement of a POM. */
export const plugins = (pom: Pom) => {
  const props = seen(pom);
  const body = part(part(text(pom), "build"), "pluginManagement");
  return [...body.matchAll(/<plugin>\s*<groupId>([^<]+)<\/groupId>\s*<artifactId>([^<]+)<\/artifactId>\s*<version>([^<]+)<\/version>/g)].map((m) => ({
    group: m[1]!,
    artifact: m[2]!,
    version: resolve(m[3]!, props),
  }));
};

/** The version of the three, which is the same number. */
export const version = () => {
  const found = [...new Set((["bom", "platform", "parent"] as Pom[]).map((pom) => text(pom).match(/<artifactId>tenavu-[\w-]+<\/artifactId>\s*<version>([^<]+)<\/version>/)?.[1]))];
  if (found.length !== 1 || !found[0]) throw new Error(`The three POMs have versions ${found.join(", ")}`);
  return found[0];
};
