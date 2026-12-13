import events from "../../recordings/declined.json";

export type Event = Record<string, unknown>;

/** An event of the recorded run: by its message and, when more than one has it, its trace point. */
export const declined = (body: string, point?: string): Event => {
  const found = (events as Event[]).filter((e) => e.body === body && (!point || e["tenavu.trace_point"] === point));
  if (found.length !== 1) throw new Error(`declined.json has ${found.length} events ${body} ${point ?? ""}`);
  return found[0]!;
};

/** Only these fields of an event, in this order. */
export const only = (event: Event, ...fields: string[]) =>
  Object.fromEntries(
    fields.map((field) => {
      if (!(field in event)) throw new Error(`The event ${event.body} has no ${field}`);
      return [field, event[field]];
    }),
  );
