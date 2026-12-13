import type { Lang } from "../../i18n";
import { cut, element, plain, swap, tall } from "../../lib/example";
import line from "../../../recordings/audit-declined.json";
import { type Snippets, inFile } from "../code";

const POM = "pom.xml";
const GLOBAL = "src/main/mule/common/global.xml";
const API = "src/main/mule/payments-api.xml";
const PAYMENTS = "src/main/mule/impl/payments.xml";
const SETTLEMENTS = "src/main/mule/impl/settlements.xml";
const DEV = "src/main/resources/properties/config-dev.yaml";
const LOCAL = "src/main/resources/properties/config-local.yaml";

const VERSION = /\$\{tenavu-audit\.version\}/;
const version = element(POM, "tenavu-audit.version", "").replace(/<[^>]+>/g, "");
const dependency = swap(element(POM, "dependency", "tenavu-audit-connector"), VERSION, version);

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
// The page says that the three are there.
for (const outcome of ["success", "denied", "failure"]) step(outcome);
const outcomes = [
  [/^\s*<!--[\s\S]*?-->\n/gm, ""],
  [/ *<tenavu-logger:log-request[\s\S]*?<\/tenavu-logger:log-request>/, "  <!-- ... -->"],
  [/<tenavu-audit:audit [^>]*?(outcome="[^"]*")[^>]*?\/>/g, "<tenavu-audit:audit $1 .../>"],
].reduce((code, [pattern, by]) => swap(code, pattern as RegExp, by as string), plain(charge));
/** The smallest configuration: the one of the example, without its choice about the user. */
const smallest = swap(plain(cut(GLOBAL, "<tenavu-audit:config")), / releaseUserId="[^"]*"/, "");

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
  dep: (l) => inFile(l, POM, dependency),
  repo: (l) => inFile(l, POM, element(POM, "repository", "central-snapshots")),
  "config-small": (l) => inFile(l, short(l, GLOBAL), smallest),
  config: (l) => inFile(l, GLOBAL, tall(cut(GLOBAL, "<tenavu-audit:config"))),
  "env-local": (l) => inFile(l, LOCAL, cut(LOCAL, "tenavu:", "environment.name")),
  released: (l) => inFile(l, DEV, cut(DEV, "audit:", "user.released")),
  "keep-client": (l) => inFile(l, API, plain(cut(API, CLIENT))),
  keep: (l) => inFile(l, API, keep),
  success: (l) => inFile(l, short(l, PAYMENTS), swap(step("success"), /\n {2}userId="[^"]*"/, "")),
  denied: (l) => inFile(l, PAYMENTS, step("denied")),
  outcomes: (l) => inFile(l, short(l, PAYMENTS), outcomes),
  "queue-send": (l) => inFile(l, PAYMENTS, plain(cut(PAYMENTS, "<jms:properties>", "</jms:properties>"))),
  "queue-read": (l) => inFile(l, SETTLEMENTS, plain(cut(SETTLEMENTS, CLIENT, USER))),
  line: (l) => inFile(l, short(l, log(l)), json(essential)),
  "line-all": (l) => inFile(l, log(l), json(line)),
};
