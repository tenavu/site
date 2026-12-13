import { type Lang, UI } from "../../i18n";
import { block, cut, file, having, plain, tall, uncommented } from "../../lib/example";
import { esc } from "../../lib/html";
import collector from "../../../recordings/logger-collector.yaml?raw";
import otel from "../../../recordings/logger-otel.properties?raw";
import { type Snippets, inFile, short } from "../code";
import { declined, only } from "../declined";
import { inPom } from "./pom";

const GLOBAL = "src/main/mule/common/global.xml";
const API = "src/main/mule/payments-api.xml";
const PAYMENTS = "src/main/mule/impl/payments.xml";
const SETTLEMENTS = "src/main/mule/impl/settlements.xml";
const PROPERTIES = "src/main/resources/properties/config.yaml";
const LOCAL = "src/main/resources/properties/config-local.yaml";
const LOG4J = "src/main/resources/log4j2.xml";
const POLICY = "src/main/resources/tenavu/policy.yaml";
const COMPANY = "src/main/resources/tenavu/policies/acme-baseline.yaml";

const config = cut(GLOBAL, "<tenavu-logger:config", "/>");
/** The smallest configuration: the one of the example, with only the field that is required. */
export const smallest = `<tenavu-logger:config ${["name", "environmentName"]
  .map((field) => {
    const found = config.match(new RegExp(`\\s${field}="[^"]*"`));
    if (!found) throw new Error(`${GLOBAL}: the configuration of the logger has no ${field}`);
    return found[0].trim();
  })
  .join(" ")}/>`;

// Each text given to `having` is what a page says about the code.
const logCall = uncommented(
  plain(block(PAYMENTS, '<tenavu-logger:log-request eventName="payments.card_authorisation"')),
);
having(logCall.slice(0, logCall.indexOf("<http:request")), 'peer="', 'target="');
having(block(SETTLEMENTS, '<try doc:name="The file is a copy"'), "<file:write", "<on-error-continue");
export const automatic = having(
  cut(PROPERTIES, "trace.flows.enabled:", "trace.peers."),
  'trace.flows.enabled: "true"',
  'trace.calls.enabled: "true"',
);

const start = declined("Payment received");
const call = declined("Card authorisation", "client.end");
const error = declined("Error handled");
const end = declined("Flow failed");

const seen = (lang: Lang, event: object) =>
  inFile(lang, short(lang, UI[lang].cloudhubLog), JSON.stringify(event, null, 2));

/** The steps of the declined payment that matter, one in each row. */
const story = (lang: Lang) => {
  const head = lang === "pt" ? ["Onde", "O que aconteceu", "O que diz"] : ["Where", "What happened", "What it says"];
  const rows = [start, declined("Payment kept as pending", "client.end"), call, error, end].map((event) => {
    const time = event["tenavu.duration_ms"];
    const says = [
      event["server.service.name"],
      event["http.response.status_code"],
      event["error.type"],
      time && `${time} ms`,
    ];
    return [
      `<code>${esc(String(event["tenavu.trace_point"]))}</code>`,
      esc(String(event.body)),
      esc(says.filter(Boolean).join(", ")),
    ];
  });
  const cells = (row: string[]) => row.map((cell, i) => `<td data-h="${head[i]}">${cell}</td>`).join("");
  return `<div class="table-wrap"><table class="doc-table"><thead><tr>${head.map((name) => `<th scope="col">${name}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${cells(row)}</tr>`).join("")}</tbody></table></div>`;
};

/** What the request of "Your first events" sends, and what the log has of it. */
export const SENT = {
  orderId: "O-1",
  card: { number: "4111111111111111", expiry: "12/30", cvv: "987", holderName: "Jane Example" },
};
const { orderId, card } = start["tenavu.content"] as Record<string, unknown>;

export const LOGGER: Snippets = {
  ...inPom("logger"),
  "config-small": (l) => inFile(l, short(l, GLOBAL), tall(smallest)),
  config: (l) => inFile(l, GLOBAL, tall(config)),
  "env-local": (l) => inFile(l, LOCAL, cut(LOCAL, "tenavu:", "environment.name")),
  start: (l) =>
    inFile(
      l,
      API,
      having(
        tall(cut(API, 'message="Payment received"', "/>")),
        'tracePoint="server.start"',
        'businessKey="',
        'content="',
      ),
    ),
  "event-start": (l) =>
    seen(
      l,
      only(
        start,
        "timestamp",
        "severity_text",
        "body",
        "service.name",
        "deployment.environment.name",
        "tenavu.correlation_id",
        "tenavu.business.key",
        "tenavu.trace_point",
        "http.request.method",
        "http.route",
        "tenavu.masked_fields",
        "tenavu.content",
      ),
    ),
  story,
  "event-error": (l) =>
    seen(
      l,
      only(
        error,
        "severity_text",
        "body",
        "service.name",
        "tenavu.correlation_id",
        "tenavu.business.key",
        "tenavu.trace_point",
        "error.type",
        "exception.message",
        "http.response.status_code",
        "tenavu.problem.code",
        "tenavu.upstream.body",
      ),
    ),
  "event-call": (l) =>
    seen(
      l,
      only(
        call,
        "severity_text",
        "body",
        "tenavu.trace_point",
        "tenavu.process.stage",
        "server.service.name",
        "tenavu.connector",
        "http.response.status_code",
        "tenavu.duration_ms",
        "error.type",
        "code.file.path",
        "code.line.number",
      ),
    ),
  "event-end": (l) =>
    seen(
      l,
      only(
        end,
        "body",
        "tenavu.trace_point",
        "http.response.status_code",
        "tenavu.duration_ms",
        "tenavu.outcome",
        "tenavu.outcome_category",
        "tenavu.summary",
      ),
    ),
  otel: (l) =>
    inFile(l, l === "pt" ? "Runtime Manager, aba Properties" : "Runtime Manager, the Properties tab", otel.trimEnd()),
  collector: (l) =>
    inFile(
      l,
      l === "pt" ? "a configuração do seu collector" : "the configuration of your collector",
      collector.trimEnd(),
    ),
  "log-json": (l) =>
    inFile(l, SETTLEMENTS, having(tall(cut(SETTLEMENTS, "<tenavu-logger:log-json", "/>")), 'target="settledEvent"')),
  "log-use": (l) =>
    inFile(
      l,
      SETTLEMENTS,
      having(tall(block(SETTLEMENTS, '<file:write config-ref="reconciliations"')), "vars.settledEvent"),
    ),
  "log-call": (l) => inFile(l, PAYMENTS, logCall),
  headers: (l) =>
    inFile(l, short(l, PAYMENTS), having(cut(PAYMENTS, "TenavuLogger::businessHeaders"), "<http:headers>")),
  trace: (l) => inFile(l, short(l, PROPERTIES), `tenavu:\n${automatic.replace(/^/gm, "  ")}`),
  policy: (l) => inFile(l, POLICY, file(POLICY)),
  acme: (l) => inFile(l, COMPANY, file(COMPANY)),
  levels: (l) =>
    inFile(
      l,
      LOG4J,
      having(
        cut(LOG4J, '<AsyncLogger name="tenavu.logger"', '<AsyncLogger name="tenavu.audit"'),
        'name="tenavu.logger.debug" level="DEBUG"',
      ),
    ),
  masked: (l) =>
    inFile(l, short(l, l === "pt" ? "o que o cliente enviou" : "what the client sent"), JSON.stringify(SENT, null, 2)) +
    seen(l, { ...only(start, "tenavu.masked_fields"), "tenavu.content": { orderId, card } }),
  attributes: (l) =>
    inFile(
      l,
      PAYMENTS,
      having(tall(cut(PAYMENTS, 'message="Card authorised"', "/>")), "payment.amount", "payment.branch"),
    ),
};
