import { found } from "../docs/orders";
import type { Event } from "../docs/declined";

// The two stories of the three APIs, read from recordings/orders.json: an order that fails after its 201 (the
// home), and a 401 that becomes a 502 (the layers page). The scenes that draw them are in board.ts.
const statusOf = (event: Event) => Number(event["http.response.status_code"]);
const time = (event: Event) => Date.parse(String(event.timestamp));
const place = (event: Event) => {
  const line = Number(event["code.line.number"]);
  return { id: String(event["tenavu.correlation_id"]), at: `${event["code.file.path"]}:${line}`, line };
};

const failed = found("after201", { app: "sys", body: "Request failed" });
const answered = found("after201", { app: "exp", body: "Flow finished" });
const shipment = found("after201", { app: "sys", body: "Shipment requested" });
if (statusOf(answered) !== 201 || time(shipment) <= time(answered) || time(failed) <= time(shipment))
  throw new Error("The home says that the carrier was called, and failed, after the 201");

const refusal = found("unauthorised", { app: "sys", body: "Request failed" });
/** What each API got and what it answered, from the last one to the first. */
export const hops = ["sys", "prc", "exp"].map((app) => ({
  got: statusOf(found("unauthorised", { app, body: "Request failed" })),
  gave: statusOf(found("unauthorised", { app, body: "Error handled" })),
}));
if (hops.map(({ got, gave }) => `${got}>${gave}`).join() !== "401>500,500>502,502>502")
  throw new Error("The story of the 401 says another status");
export const refused = place(refusal);
