import type { Lang } from "../../i18n";
import { cut, plain, tall } from "../../lib/example";
import line from "../../../recordings/audit-declined.json";
import { type Snippets, inFile } from "../code";

const GLOBAL = "src/main/mule/common/global.xml";
const API = "src/main/mule/payments-api.xml";
const PAYMENTS = "src/main/mule/impl/payments.xml";
const SETTLEMENTS = "src/main/mule/impl/settlements.xml";
const DEV = "src/main/resources/properties/config-dev.yaml";
const LOCAL = "src/main/resources/properties/config-local.yaml";

const DEPENDENCY = `<dependency>
  <groupId>com.tenavu</groupId>
  <artifactId>tenavu-audit-connector</artifactId>
  <version>1.0.0-SNAPSHOT</version>
  <classifier>mule-plugin</classifier>
</dependency>`;
const REPOSITORY = `<repository>
  <id>central-snapshots</id>
  <url>https://central.sonatype.com/repository/maven-snapshots/</url>
  <releases><enabled>false</enabled></releases>
  <snapshots><enabled>true</enabled></snapshots>
</repository>`;

const CLIENT = 'variableName="clientId"';
const USER = 'variableName="userId"';
const keep = plain(cut(API, CLIENT, USER));

/** The authorisation of a card, with its three audits. */
const charge = cut(PAYMENTS, '<try doc:name="Audit the authorisation">', "    </try>");
const step = (outcome: string) => {
  const found = charge.match(new RegExp(`<tenavu-audit:audit [^>]*outcome="${outcome}"[\\s\\S]*?/>`));
  if (!found) throw new Error(`${PAYMENTS} has no audit with the outcome ${outcome}`);
  return tall(found[0]);
};
const outcomes = plain(charge)
  .replace(/^\s*<!--[\s\S]*?-->\n/gm, "")
  .replace(/ *<tenavu-logger:log-request[\s\S]*?<\/tenavu-logger:log-request>/, "  <!-- ... -->")
  .replace(/<tenavu-audit:audit [^>]*?(outcome="[^"]*")[^>]*?\/>/g, "<tenavu-audit:audit $1 .../>");

const short = (lang: Lang, path: string) => `${path}, ${lang === "pt" ? "encurtado" : "shortened"}`;
const log = (lang: Lang) => (lang === "pt" ? "o log da aplicação" : "the application's log");
/** The fields that say who did what; the whole line is on its own page. */
const {
  severity_text,
  severity_number,
  "service.version": _version,
  "deployment.environment.name": _environment,
  "tenavu.contract.version": _contract,
  "tenavu.api.layer": _layer,
  "tenavu.business.key": _key,
  ...essential
} = line;
const json = (value: object) => JSON.stringify(value, null, 2);

export const AUDIT: Snippets = {
  dep: (l) => inFile(l, "pom.xml", DEPENDENCY),
  repo: (l) => inFile(l, "pom.xml", REPOSITORY),
  "config-small": (l) => inFile(l, GLOBAL, '<tenavu-audit:config name="Tenavu_Audit_Config"/>'),
  config: (l) => inFile(l, GLOBAL, tall(cut(GLOBAL, "<tenavu-audit:config"))),
  "env-local": (l) => inFile(l, LOCAL, cut(LOCAL, "tenavu:", "environment.name")),
  released: (l) => inFile(l, DEV, cut(DEV, "audit:", "user.released")),
  "keep-client": (l) => inFile(l, API, plain(cut(API, CLIENT))),
  keep: (l) => inFile(l, API, keep),
  success: (l) => inFile(l, short(l, PAYMENTS), step("success").replace(/\n {2}userId="[^"]*"/, "")),
  denied: (l) => inFile(l, PAYMENTS, step("denied")),
  outcomes: (l) => inFile(l, short(l, PAYMENTS), outcomes),
  "queue-send": (l) => inFile(l, PAYMENTS, plain(cut(PAYMENTS, "<jms:properties>"))),
  "queue-read": (l) => inFile(l, SETTLEMENTS, plain(cut(SETTLEMENTS, CLIENT, USER))),
  line: (l) => inFile(l, short(l, log(l)), json(essential)),
  "line-all": (l) => inFile(l, log(l), json(line)),
};
