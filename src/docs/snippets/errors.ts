import type { Lang } from "../../i18n";
import { block, cut, entry, file, plain, swap, uncommented } from "../../lib/example";
import declined from "../../../recordings/errors-declined.json";
import { type Snippets, files, inFile, short } from "../code";
import { inPom } from "./pom";

const HANDLER = "src/main/mule/common/error-handler.xml";
const GLOBAL = "src/main/mule/common/global.xml";
const API = "src/main/mule/payments-api.xml";
const PAYMENTS = "src/main/mule/impl/payments.xml";
const RISK = "src/main/mule/impl/risk.xml";
const TABLE = "src/main/resources/tenavu/errors.yaml";
const COMPANY = "src/main/resources/tenavu/errors/acme-errors.yaml";
const PROPERTIES = "src/main/resources/properties/config.yaml";
const DEV = "src/main/resources/properties/config-dev.yaml";
const LOCAL = "src/main/resources/properties/config-local.yaml";
const SUITE = "src/test/munit/payments-test-suite.xml";
const SHIPPED = "tenavu-errors:src/main/resources/tenavu/errors.xml";
const EXPERIENCE = "tenavu-tests:layers/orders-exp-api/src/main/resources/app.properties";

const withLogger = plain(cut(GLOBAL, "<tenavu-errors:config"));
const alone = swap(withLogger, / loggerWritesEvent="true"/, "");
const handlerWithLogger = plain(`${cut(HANDLER, "<configuration ")}\n\n${block(HANDLER, "<error-handler name=")}`);
/** The same handler for an application without tenavu-logger: step 3 is the event of the logger. */
const handlerAlone = swap(handlerWithLogger, /\n *<!-- 3\. One error event[\s\S]*?<\/choice>/, "");

const environment = ["<global-property", 'file="properties/config.yaml"', 'file="properties/config-$'];
/** The call to the card processor, with only its error mapping. */
const mapping = swap(
  uncommented(plain(block(PAYMENTS, 'path="/processor/authorise"'))),
  /(<error-mapping [^>]*\/>)[\s\S]*(?=\n<\/http:request>)/,
  "$1\n  <!-- ... -->",
);
const overLimit = entry(TABLE, "PAYMENT:OVER_LIMIT");
for (const field of ["status", "slug", "title", "detail", "code"])
  if (!overLimit.includes(`\n  ${field}: `)) throw new Error(`${TABLE}: PAYMENT:OVER_LIMIT has no ${field}`);
const row = `tenavu_errors: 1\nrows:\n${overLimit.trimEnd().replace(/^/gm, "  ")}`;
/** The test of the declined card, with only what is about the answer. */
const test = [
  / *<flow-ref name="read-lines"\/>\n/,
  / *<munit-tools:assert-that doc:name="The audit trail"[\s\S]*?(?=  <\/munit:validation>)/,
].reduce((code, pattern) => swap(code, pattern, ""), block(SUITE, '<munit:test name="declined-payment"'));

for (const checked of ["vars.response", "body.status", "body.code", "body.correlationId"])
  if (!test.includes(checked)) throw new Error(`${SUITE}: the test of the page does not check ${checked}`);

const {
  timestamp: _timestamp,
  severity_number: _number,
  "service.version": _version,
  "deployment.environment.name": _environment,
  "tenavu.contract.version": _contract,
  "tenavu.api.layer": _layer,
  "tenavu.problem.origin": _origin,
  "tenavu.masked_fields": _masked,
  ...event
} = declined;

/** The caption of code of the example that was changed for an application without tenavu-logger. */
const withoutLogger = (lang: Lang, path: string) =>
  lang === "pt" ? `baseado em ${path}, sem o tenavu-logger` : `based on ${path}, without tenavu-logger`;

/** The files of the example that take part in an error. */
const SAMPLE = [HANDLER, GLOBAL, TABLE, COMPANY, API, PAYMENTS, RISK, PROPERTIES, LOCAL, "pom.xml"];

export const ERRORS: Snippets = {
  ...inPom("errors"),
  event: (l) =>
    inFile(
      l,
      short(l, l === "pt" ? "o log da aplicação no CloudHub" : "the application's log on CloudHub"),
      JSON.stringify(event, null, 2),
    ),
  sample: (l) =>
    files(
      l,
      SAMPLE.map((path) => ({ path, text: file(path) })),
    ),
  config: (l) => inFile(l, withoutLogger(l, GLOBAL), alone),
  "config-logger": (l) => inFile(l, GLOBAL, withLogger),
  handler: (l) => inFile(l, withoutLogger(l, HANDLER), handlerAlone),
  "handler-logger": (l) => inFile(l, HANDLER, handlerWithLogger),
  listener: (l) =>
    inFile(
      l,
      `${API}, ${l === "pt" ? "dentro do listener" : "inside the listener"}`,
      block(API, "<http:error-response"),
    ),
  mapping: (l) => inFile(l, short(l, PAYMENTS), mapping),
  "your-table": (l) => inFile(l, TABLE, file(TABLE)),
  company: (l) => inFile(l, COMPANY, file(COMPANY)),
  "over-limit": (l) => inFile(l, RISK, plain(cut(RISK, "<set-variable", "<raise-error"))),
  "over-limit-row": (l) => inFile(l, short(l, TABLE), row),
  env: (l) => inFile(l, GLOBAL, plain(environment.map((line) => cut(GLOBAL, line)).join("\n"))),
  "env-dev": (l) => inFile(l, DEV, file(DEV)),
  trust: (l) =>
    inFile(
      l,
      "orders-exp-api: src/main/resources/app.properties",
      cut(EXPERIENCE, "tenavu.errors.trusted_type_bases="),
    ),
  test: (l) => inFile(l, short(l, SUITE), test),
  "test-call": (l) => inFile(l, SUITE, block(SUITE, '<sub-flow name="post-to-app"')),
  shipped: (l) =>
    inFile(
      l,
      `tenavu/errors.xml, ${l === "pt" ? "dentro do conector" : "inside the connector"}`,
      cut(SHIPPED, "<tenavu-errors:config", "</error-handler>"),
    ),
};
