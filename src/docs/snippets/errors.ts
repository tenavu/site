import { block, cut, file, plain, swap, uncommented } from "../../lib/example";
import { type Snippets, files, inFile, short } from "../code";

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
const mapping = uncommented(plain(cut(PAYMENTS, 'path="/processor/authorise"', 'targetType="PAYMENT:DECLINED"')));
const row = `tenavu_errors: 1\nrows:\n${cut(TABLE, "PAYMENT:OVER_LIMIT:", "code:").replace(/^/gm, "  ")}`;
/** The test of the declined card, with only what is about the answer. */
const test = [
  / *<flow-ref name="read-lines"\/>\n/,
  / *<munit-tools:assert-that doc:name="The audit trail"[\s\S]*?(?=  <\/munit:validation>)/,
].reduce((code, pattern) => swap(code, pattern, ""), block(SUITE, '<munit:test name="declined-payment"'));

/** The files of the example that take part in an error. */
const SAMPLE = [HANDLER, GLOBAL, TABLE, COMPANY, API, PAYMENTS, RISK, PROPERTIES, LOCAL, "pom.xml"];

export const ERRORS: Snippets = {
  sample: (l) =>
    files(
      l,
      SAMPLE.map((path) => ({ path, text: file(path) })),
    ),
  config: (l) => inFile(l, short(l, GLOBAL), alone),
  "config-logger": (l) => inFile(l, GLOBAL, withLogger),
  handler: (l) => inFile(l, short(l, HANDLER), handlerAlone),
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
