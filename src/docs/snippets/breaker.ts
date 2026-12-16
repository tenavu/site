import open from "../../../recordings/breaker-open.json";
import { block, cut, entry, tall, uncommented } from "../../lib/example";
import { type Snippets, inFile, short } from "../code";
import { inPom } from "./pom";

const PAYMENTS = "src/main/mule/impl/payments.xml";
const TABLE = "src/main/resources/tenavu/errors.yaml";
const LOCAL = "src/main/resources/properties/config-local.yaml";
const DEV = "src/main/resources/properties/config-dev.yaml";
const OPEN = "TENAVU-CIRCUIT-BREAKER:OPEN";

/** The scope around the call to the card processor, without the comments inside it. */
const execute = tall(uncommented(block(PAYMENTS, "<tenavu-circuit-breaker:execute")));
const json = (value: object) => JSON.stringify(value, null, 2);
const event = open.events.find((one) => one.body === "Card authorisation");
if (!event) throw new Error("recordings/breaker-open.json has no event of the card authorisation");
const { body, "tenavu.correlation_id": id, "tenavu.business.key": key, "error.type": type, "server.service.name": peer, "tenavu.duration_ms": ms } = event;

export const BREAKER: Snippets = {
  ...inPom("circuit-breaker"),
  execute: (l) => inFile(l, short(l, PAYMENTS), execute),
  local: (l) => inFile(l, LOCAL, cut(LOCAL, "circuit:", "resetTimeout:")),
  dev: (l) => inFile(l, DEV, cut(DEV, "circuit:", "resetTimeout:")),
  row: (l) => inFile(l, TABLE, entry(TABLE, OPEN).replace(/\n\s*#.*/g, "")),
  answer: (l) => inFile(l, l === "pt" ? "a resposta, gravada" : "the answer, recorded", json(open.answer)),
  event: (l) =>
    inFile(l, l === "pt" ? "o evento da chamada, encurtado" : "the event of the call, shortened", json({ body, "tenavu.correlation_id": id, "tenavu.business.key": key, "server.service.name": peer, "error.type": type, "tenavu.duration_ms": ms })),
};
