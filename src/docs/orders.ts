import recording from "../../recordings/orders.json";
import type { Event } from "./declined";

interface Line {
  app: string;
  timestamp: number;
  level: string;
  message: string;
}
interface Call {
  id: string;
  answer: { status: number; type: string; body: string };
}
type Name = "success" | "after201" | "unauthorised" | "cancel";

/** The same calls to the same three APIs, without the connectors and with them. */
const plainCalls = recording.plain as Record<Name, Call & { lines: Line[] }>;
const tenavuCalls = recording.tenavu as Record<Name, Call & { events: Event[] }>;
export const call = (name: Name) => ({ plain: plainCalls[name], tenavu: tenavuCalls[name] });

/** The only event of a call that has all of this. */
export const found = (name: Name, fields: Event): Event => {
  const all = tenavuCalls[name].events.filter((e) => Object.entries(fields).every(([key, value]) => e[key] === value));
  if (all.length !== 1) throw new Error(`orders.json: ${all.length} events of ${name} with ${JSON.stringify(fields)}`);
  return all[0]!;
};

/** A row of a log, with the API that wrote it. No times: each side ran once, and that does not compare speed. */
export interface Row {
  app: string;
  text: string;
  more?: string;
  bad?: boolean;
}
export const LAYERS: Record<string, string> = { exp: "Experience", prc: "Process", sys: "System" };
