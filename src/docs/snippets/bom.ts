// The snippets of the docs of the BOMs and the parent (SW-451). Every number, version, group and name comes
// from the three POMs (lib/bom.ts); a count or a version is never typed in a page.
import { BOM } from "../../items/bom";
import { type Managed, managed, plugins, properties, repositories, version } from "../../lib/bom";
import { esc } from "../../lib/html";
import { type Snippets, shown } from "../code";

const V = version();
if (V !== BOM.version) throw new Error(`The site says ${BOM.version} and the POMs ${V}`);
const [BOM_, PLATFORM, PARENT] = BOM.artifacts;
const NAMES = { parent: PARENT.name, platform: PLATFORM.name, bom: BOM_.name } as const;
const POM_ON_GITHUB = (name: string) => `${BOM.repo}/blob/v${V}/${name}/pom.xml`;

type Pair = readonly [en: string, pt: string];
const say = (lang: "en" | "pt", [en, pt]: Pair) => (lang === "pt" ? pt : en);

/** The table of the docs: the same markup as a Markdown table. */
const table = (head: string[], rows: string[][], mono = [0], dotted: number[] = []) => {
  const th = head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join("");
  const body = rows
    .map(
      (row) =>
        `<tr>${row.map((cell, i) => `<td data-h="${esc(head[i]!)}">${mono.includes(i) && cell ? `<code>${dotted.includes(i) ? esc(cell).replace(/\./g, ".<wbr>") : esc(cell)}</code>` : esc(cell)}</td>`).join("")}</tr>`,
    )
    .join("");
  return `<div class="table-wrap"><table class="doc-table"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`;
};

const groups = managed("platform");
const named = (start: string) => groups.find((g) => g.title.startsWith(start))!.items;
const OPEN = named("MuleSoft connectors");
const MAYBE_EE = named("Connectors that may need");
const MODULES = named("Modules");
const MUNIT = named("MUnit");
const TENAVU = managed("bom")[0]!.items;
const MULESOFT = OPEN.length + MAYBE_EE.length + MODULES.length + MUNIT.length;
if (TENAVU.length !== 4) throw new Error("The pages say four connectors");

export const COUNTS = { tenavu: TENAVU.length, mulesoft: MULESOFT, open: OPEN.length, maybeEe: MAYBE_EE.length, modules: MODULES.length, munit: MUNIT.length };


const IMPORT = (artifact: string) => `<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>com.tenavu</groupId>
      <artifactId>${artifact}</artifactId>
      <version>${V}</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>`;

const PARENT_BLOCK = `<parent>
  <groupId>com.tenavu</groupId>
  <artifactId>tenavu-app-parent</artifactId>
  <version>${V}</version>
  <relativePath/>
</parent>`;

const MINIMAL = `<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  ${PARENT_BLOCK.replace(/\n/g, "\n  ")}
  <groupId>com.example</groupId>
  <artifactId>orders-app</artifactId>
  <version>1.0.0-SNAPSHOT</version>
  <packaging>mule-application</packaging>
  <dependencies>
    <dependency>
      <groupId>org.mule.connectors</groupId>
      <artifactId>mule-http-connector</artifactId>
      <classifier>mule-plugin</classifier>
    </dependency>
    <dependency>
      <groupId>com.tenavu</groupId>
      <artifactId>tenavu-logger-connector</artifactId>
      <classifier>mule-plugin</classifier>
    </dependency>
    <dependency>
      <groupId>com.mulesoft.munit</groupId>
      <artifactId>munit-runner</artifactId>
      <classifier>mule-plugin</classifier>
    </dependency>
    <dependency>
      <groupId>com.mulesoft.munit</groupId>
      <artifactId>munit-tools</artifactId>
      <classifier>mule-plugin</classifier>
    </dependency>
  </dependencies>
</project>`;

const BEFORE = `<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-http-connector</artifactId>
  <version>1.11.3</version>
  <classifier>mule-plugin</classifier>
</dependency>`;
const AFTER = `<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-http-connector</artifactId>
  <classifier>mule-plugin</classifier>
</dependency>`;
if (!BEFORE.includes(properties("platform")["mule.http.connector.version"]!)) throw new Error("The HTTP connector has another version");

const REPOSITORIES = `<repositories>\n${repositories("platform").map((r) => `  <repository>\n    <id>${r.id}</id>\n    <url>${r.url}</url>\n  </repository>`).join("\n")}\n</repositories>`;
const PLUGIN_REPOSITORY = `<pluginRepositories>\n  <pluginRepository>\n    <id>mulesoft-releases</id>\n    <url>https://repository.mulesoft.org/releases/</url>\n  </pluginRepository>\n</pluginRepositories>`;
const OVERRIDE_PROPERTY = `<properties>\n  <mule.http.connector.version>1.11.2</mule.http.connector.version>\n</properties>`;
const OVERRIDE_VERSION = `<dependency>\n  <groupId>com.tenavu</groupId>\n  <artifactId>tenavu-logger-connector</artifactId>\n  <version>1.0.0</version>\n  <classifier>mule-plugin</classifier>\n</dependency>`;
const LOGGER_DEP = `<dependency>\n  <groupId>com.tenavu</groupId>\n  <artifactId>tenavu-logger-connector</artifactId>\n  <classifier>mule-plugin</classifier>\n</dependency>`;
const MIRROR = `<settings>
  <mirrors>
    <mirror>
      <id>company-repository</id>
      <url>https://repository.your-company.example/maven-public/</url>
      <mirrorOf>*</mirrorOf>
    </mirror>
  </mirrors>
</settings>`;
const EE_PROPERTIES = `<properties>\n  <mule.product>MULE_EE</mule.product>\n  <mule.coverage>true</mule.coverage>\n</properties>`;
const EE_REPOSITORY = `<repositories>\n  <repository>\n    <id>company-mule-ee</id>\n    <url>https://repository.example.com/mule-ee</url>\n  </repository>\n</repositories>`;
const EE_SERVER = `<servers>\n  <server>\n    <id>company-mule-ee</id>\n    <username>\${env.MULE_EE_USER}</username>\n    <password>\${env.MULE_EE_PASSWORD}</password>\n  </server>\n</servers>`;
const COMPANY_PARENT = `<parent>\n  <groupId>com.example</groupId>\n  <artifactId>company-mule-parent</artifactId>\n  <version>3.0.0</version>\n</parent>`;
const COMPANY_PARENT_POM = `<project xmlns="http://maven.apache.org/POM/4.0.0">\n  <modelVersion>4.0.0</modelVersion>\n  ${PARENT_BLOCK.replace(/\n/g, "\n  ")}\n  <groupId>com.example</groupId>\n  <artifactId>company-mule-parent</artifactId>\n  <version>3.0.0</version>\n  <packaging>pom</packaging>\n</project>`;

const PARENT_PROPERTIES = ["app.runtime", "mule.product", "mule.coverage", "mule.coverage.minimum", "mule.maven.plugin.version", "maven.compiler.release"];
const WHAT: Record<string, Pair> = {
  "app.runtime": ["The Mule runtime that MUnit starts. The runtime of a deployment is chosen by the pipeline.", "O runtime do Mule que o MUnit sobe. O runtime de um deploy é a pipeline que escolhe."],
  "mule.product": ["The edition of the runtime MUnit starts: MULE is Community Edition, MULE_EE is Enterprise. Any other value makes MUnit look for the Enterprise runtime.", "A edição do runtime que o MUnit sobe: MULE é a Community Edition, MULE_EE é a Enterprise. Qualquer outro valor faz o MUnit procurar o runtime Enterprise."],
  "mule.coverage": ["Turns on MUnit's coverage report and its minimum. Off by default.", "Liga o relatório de cobertura do MUnit e o mínimo exigido. Desligado por padrão."],
  "mule.coverage.minimum": ["The coverage a build needs when coverage is on, in percent.", "A cobertura que o build exige quando a cobertura está ligada, em porcentagem."],
  "mule.maven.plugin.version": ["The version of the Mule Maven Plugin.", "A versão do Mule Maven Plugin."],
  "maven.compiler.release": ["The Java version the code compiles for.", "A versão do Java para a qual o código compila."],
};

const WHEN = {
  head: [["Plugin", "Plugin"], ["Version", "Versão"], ["What it does", "O que faz"]] as Pair[],
  plugins: {
    "maven-clean-plugin": ["Cleans the build folder.", "Limpa a pasta do build."],
    "maven-resources-plugin": ["Copies the resources.", "Copia os recursos."],
    "maven-compiler-plugin": ["Compiles the Java of the application.", "Compila o Java da aplicação."],
    "maven-install-plugin": ["Installs the build in your local repository.", "Instala o build no seu repositório local."],
    "maven-deploy-plugin": ["Publishes the build to a Maven repository.", "Publica o build num repositório Maven."],
    "maven-enforcer-plugin": ["Always runs. Requires Maven 3.9, because the Mule Maven Plugin does not run on 3.10.", "Sempre roda. Exige o Maven 3.9, porque o Mule Maven Plugin não roda no 3.10."],
    "mule-maven-plugin": ["Packages the application as a Mule application. Runs only when the project has a mule-artifact.json.", "Empacota a aplicação como aplicação Mule. Roda só quando o projeto tem um mule-artifact.json."],
    "munit-maven-plugin": ["Runs the MUnit tests in the test phase. Runs only when the project has a mule-artifact.json.", "Roda os testes de MUnit na fase test. Roda só quando o projeto tem um mule-artifact.json."],
  } as Record<string, Pair>,
};

/** The artifacts of one group of the POM. When they share a groupId it is said once above the table, not on each row. */
const managedTable = (l: "en" | "pt", items: Managed[]) => {
  const same = new Set(items.map((one) => one.group)).size === 1;
  const head = [say(l, ["Artifact", "Artefato"]), say(l, ["Version", "Versão"]), say(l, ["Property", "Propriedade"])];
  const rows = items.map((one) => [one.artifact, one.version, one.property ?? ""]);
  if (same) {
    return `<p>${say(l, ["groupId", "groupId"])}: <code>${esc(items[0]!.group)}</code></p>${table(head, rows, [0, 2], [2])}`;
  }
  return table([say(l, ["Group", "Grupo"]), ...head], items.map((one) => [one.group, one.artifact, one.version, one.property ?? ""]), [0, 1, 3], [3]);
};

export const stackRows = (lang: "en" | "pt") => [
  [
    NAMES.bom,
    say(lang, [`The versions of the ${COUNTS.tenavu} tenavu connectors.`, `As versões dos ${COUNTS.tenavu} conectores do tenavu.`]),
    say(lang, ["You want only the tenavu versions.", "Você quer só as versões do tenavu."]),
  ],
  [
    NAMES.platform,
    say(lang, [
      `All of ${NAMES.bom}, plus the versions of ${COUNTS.mulesoft} MuleSoft artifacts from public repositories: connectors, modules and MUnit.`,
      `Tudo do ${NAMES.bom}, mais as versões de ${COUNTS.mulesoft} artefatos da MuleSoft de repositórios públicos: conectores, módulos e MUnit.`,
    ]),
    say(lang, ["You keep your own parent.", "Você mantém o seu parent."]),
  ],
  [
    NAMES.parent,
    say(lang, [
      `All of ${NAMES.platform}, plus the plugins and the settings that a Mule application builds with.`,
      `Tudo do ${NAMES.platform}, mais os plugins e as configurações com que uma aplicação Mule faz o build.`,
    ]),
    say(lang, ["You start an application.", "Você começa uma aplicação."]),
  ],
];

const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`;

export const BOM_SNIPPETS: Snippets = {
  stack: (l) => table([say(l, ["File", "Arquivo"]), say(l, ["What it has", "O que tem"])], stackRows(l).map((row) => [row[0]!, row[1]!])),
  central: (l) =>
    `<ul>${BOM.artifacts.map((one) => `<li><code>${one.name}</code> ${V}: ${link(one.central, "Maven Central")}, ${link(POM_ON_GITHUB(one.name), say(l, ["the POM on GitHub", "o POM no GitHub"]))}</li>`).join("")}</ul>`,
  before: (l) => shown(l, say(l, ["A dependency with its version", "Uma dependência com a versão"]), BEFORE, { copy: true }),
  after: (l) => shown(l, say(l, ["The same, with the version managed", "A mesma, com a versão gerenciada"]), AFTER, { copy: true }),
  "logger-dependency": (l) => shown(l, say(l, ["A dependency with no version", "Uma dependência sem versão"]), LOGGER_DEP, { copy: true }),
  "import-bom": (l) => shown(l, "pom.xml", IMPORT(NAMES.bom), { copy: true, lit: [NAMES.bom] }),
  "import-platform": (l) => shown(l, "pom.xml", IMPORT(NAMES.platform), { copy: true, lit: [NAMES.platform] }),
  "parent-block": (l) => shown(l, "pom.xml", PARENT_BLOCK, { copy: true, lit: [NAMES.parent] }),
  "minimal-pom": (l) => shown(l, "pom.xml", MINIMAL, { copy: true, lit: [NAMES.parent] }),
  repositories: (l) => shown(l, "pom.xml", REPOSITORIES, { copy: true }),
  "plugin-repository": (l) => shown(l, "pom.xml", PLUGIN_REPOSITORY, { copy: true }),
  "override-property": (l) => shown(l, "pom.xml", OVERRIDE_PROPERTY, { copy: true }),
  "override-version": (l) => shown(l, "pom.xml", OVERRIDE_VERSION, { copy: true }),
  "company-parent": (l) => shown(l, say(l, ["pom.xml of the application", "pom.xml da aplicação"]), COMPANY_PARENT, { copy: true }),
  "company-parent-pom": (l) => shown(l, say(l, ["pom.xml of the company's parent", "pom.xml do parent da empresa"]), COMPANY_PARENT_POM, { copy: true, lit: [NAMES.parent] }),
  "ee-properties": (l) => shown(l, "pom.xml", EE_PROPERTIES, { copy: true }),
  "ee-repository": (l) => shown(l, "pom.xml", EE_REPOSITORY, { copy: true }),
  "mirror": (l) => shown(l, "settings.xml", MIRROR, { copy: true }),
  "ee-server": (l) => shown(l, "settings.xml", EE_SERVER, { copy: true }),

  "bom-table": (l) => managedTable(l, TENAVU),
  "open-table": (l) => managedTable(l, OPEN),
  "maybe-ee-table": (l) => managedTable(l, MAYBE_EE),
  "modules-table": (l) => managedTable(l, MODULES),
  "munit-table": (l) => managedTable(l, MUNIT),
  "parent-properties": (l) => {
    const set = properties("parent");
    return table(
      [say(l, ["Property", "Propriedade"]), say(l, ["Value", "Valor"]), say(l, ["What it does", "O que faz"])],
      PARENT_PROPERTIES.map((name) => {
        if (set[name] === undefined) throw new Error(`The parent has no ${name}`);
        return [name, set[name]!, say(l, WHAT[name]!)];
      }),
      [0, 1],
    );
  },
  "parent-plugins": (l) =>
    table(
      WHEN.head.map((h) => say(l, h)),
      plugins("parent").map((one) => {
        const what = WHEN.plugins[one.artifact];
        if (!what) throw new Error(`No text for the plugin ${one.artifact}`);
        return [one.artifact, one.version, say(l, what)];
      }),
      [0, 1],
    ),
};

const PLUGIN = (artifact: string) => plugins("parent").find((one) => one.artifact === artifact)!.version;
/** Facts of the parent that the hub shows on its card. */
export const PARENT_FACTS = {
  mulePlugin: PLUGIN("mule-maven-plugin"),
  munitPlugin: PLUGIN("munit-maven-plugin"),
  runtime: properties("parent")["app.runtime"]!,
  java: properties("parent")["maven.compiler.release"]!,
};
export const AFTER_WITH_PARENT = `${PARENT_BLOCK}\n\n${AFTER}`;

/** The words that the pages and the hub share, so a count is written in one place. */
export const count = (key: keyof typeof COUNTS) => COUNTS[key];
export { NAMES, V as BOM_VERSION, PARENT_BLOCK, POM_ON_GITHUB, MINIMAL as MINIMAL_POM, BEFORE as DEP_WITH_VERSION, AFTER as DEP_WITHOUT_VERSION };
