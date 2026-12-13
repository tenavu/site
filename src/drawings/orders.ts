import {
  Application,
  COLORS,
  Caller,
  ExternalSystem,
  Message,
  Queue,
  StateSign,
  Trace,
} from "@brunosouzas/signwright/motion";
import { tokens } from "@brunosouzas/signwright/tokens";
import { createElement as h } from "react";
import { found } from "../docs/orders";
import type { Event } from "../docs/declined";
import type { Lang } from "../i18n";
import { type Point, along, on, points, scene, standing } from "./scene";

// The two stories of the three APIs, read from recordings/orders.json: an order that fails after its 201, and
// a 401 that becomes a 502.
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
export const late = { ...place(failed), status: statusOf(failed) };

const refusal = found("unauthorised", { app: "sys", body: "Request failed" });
/** What each API got and what it answered, from the last one to the first. */
export const hops = ["sys", "prc", "exp"].map((app) => ({
  got: statusOf(found("unauthorised", { app, body: "Request failed" })),
  gave: statusOf(found("unauthorised", { app, body: "Error handled" })),
}));
if (hops.map(({ got, gave }) => `${got}>${gave}`).join() !== "401>500,500>502,502>502")
  throw new Error("The story of the 401 says another status");
export const refused = place(refusal);

const text = (x: number, y: number, words: string, size: number, fill: string, anchor = "middle", mono = true) =>
  h(
    "text",
    {
      x,
      y,
      textAnchor: anchor,
      fill,
      fontSize: size,
      fontWeight: 700,
      style: { fontFamily: mono ? tokens.font.mono : tokens.font.sans },
    },
    words,
  );
const idle = (way: Point[]) => h(Trace, { points: points(way), role: "flow", progress: 0 });
/** A line that lights up in one step and stays lit. */
const lit = (from: number, way: Point[]) =>
  h(
    "g",
    { "data-from": from, "data-draw": "" },
    h(Trace, { points: points(way), role: "flow", progress: 1, idle: false }),
  );
const go = (step: number, way: Point[], number?: string) => along(step, way, h(Message, { x: 0, y: 0, number }));
/** A note with what was seen there. */
const sheet = (x: number, y: number, lines: string[], width: number, state?: string) => {
  const height = 26 + 28 * lines.length;
  const edge = { stroke: tokens.color.ink, strokeWidth: 3.5 };
  return h(
    "g",
    { transform: `translate(${x - width / 2} ${y - height / 2})` },
    h("rect", { width, height, rx: 8, fill: tokens.color.white, ...edge }),
    state ? h("rect", { width: 12, height, rx: 4, fill: state, ...edge }) : null,
    ...lines.map((one, i) => text(24, 33 + 28 * i, one, 18, tokens.color.ink, "start")),
  );
};
/** A client or a system, on the phone. */
const box = (x: number, y: number, width: number, name: string, state?: string) =>
  h(
    "g",
    { transform: `translate(${x} ${y})` },
    h("rect", {
      x: -width / 2,
      y: -29,
      width,
      height: 58,
      rx: 8,
      fill: COLORS.body,
      stroke: state ?? COLORS.line,
      strokeWidth: state ? 6 : 4,
    }),
    text(0, 7, name, 20, COLORS.text),
  );
const NAMES = ["Experience", "Process", "System"];
const apis = (x: number, ys: number[], width: number, space: number) =>
  NAMES.flatMap((name, i) => [
    h(Application, { x, y: ys[i]!, w: width, h: 172 }),
    text(x + width / 2 - space, ys[i]! - 50, name, 26, COLORS.text, "end", false),
  ]);
const tag = (id: string) => [
  text(1075, 92, "ID", 20, COLORS.muted, "middle", false),
  text(1075, 126, id, 28, COLORS.text),
];
const below = (name: string, state: object = {}) =>
  h("g", { transform: "translate(240 0)" }, h(ExternalSystem, { x: 850, y: 564, name, ...state }));

const WIDE: [number, number, number, number] = [0, 0, 1200, 675];
const ROWS = [112, 338, 564];
const ROWS_TALL = [176, 372, 568];

const NAMED = {
  en: { client: "Client", queue: "queue", carrier: "Carrier", card: "Processor" },
  pt: { client: "Cliente", queue: "fila", carrier: "Transportadora", card: "Processador" },
} satisfies Record<Lang, object>;

/** The order that failed after its 201. */
export const lateFailure = (lang: Lang) => {
  const name = NAMED[lang];
  const where = [String(late.status), late.at, late.id];
  const wide = () => {
    const call: Point[] = [
      [155, 112],
      [330, 112],
      [330, 338],
      [430, 338],
      [430, 564],
      [510, 564],
      [510, 338],
    ];
    const queue: Point[] = [
      [510, 338],
      [630, 338],
    ];
    const delivery: Point[] = [
      [850, 338],
      [905, 338],
      [905, 564],
      [1038, 564],
    ];
    const waiting = (messages?: number) => h(Queue, { x: 740, y: 338, w: 220, messages });
    return scene(
      WIDE,
      ...apis(600, ROWS, 700, 64),
      idle(call),
      idle(queue),
      idle(delivery),
      lit(1, call),
      lit(2, queue),
      lit(4, delivery),
      on(1, 2, waiting()),
      on(3, 3, waiting(1)),
      on(4, undefined, waiting()),
      text(740, 412, name.queue, 20, COLORS.muted, "middle", false),
      h(Caller, { x: 110, y: 112, name: name.client }),
      ...tag(late.id),
      on(1, 4, below(name.carrier)),
      on(5, 5, below(name.carrier, { state: "failure", event: true })),
      on(6, undefined, below(name.carrier, { state: "failure" })),
      on(4, undefined, sheet(110, 272, ["201", "ACCEPTED"], 160, COLORS.ok)),
      on(6, undefined, sheet(700, 575, where, 214, COLORS.err)),
      go(1, [[190, 112], ...call.slice(1)]),
      go(2, [
        [510, 338],
        [612, 338],
      ]),
      go(
        3,
        [
          [510, 338],
          [330, 338],
          [330, 112],
          [196, 112],
        ],
        "201",
      ),
      go(4, [
        [868, 338],
        [905, 338],
        [905, 564],
        [1015, 564],
      ]),
    );
  };
  const tall = () => {
    const call: Point[] = [
      [90, 60],
      [90, 568],
      [165, 568],
      [165, 372],
    ];
    const queue: Point[] = [
      [165, 372],
      [188, 372],
    ];
    const delivery: Point[] = [
      [392, 372],
      [408, 372],
      [408, 700],
    ];
    const waiting = (messages?: number) => h(Queue, { x: 290, y: 382, w: 204, messages });
    return scene(
      standing(450, 740),
      ...apis(225, ROWS_TALL, 400, 36),
      idle(call),
      idle(queue),
      idle(delivery),
      lit(1, call),
      lit(2, queue),
      lit(4, delivery),
      on(1, 1, waiting()),
      on(2, 3, waiting(1)),
      on(4, undefined, waiting()),
      text(290, 444, name.queue, 20, COLORS.muted, "middle", false),
      box(112, 36, 150, name.client),
      on(3, undefined, sheet(330, 40, ["201 ACCEPTED"], 190, COLORS.ok)),
      on(1, 4, box(330, 704, 220, name.carrier)),
      on(5, undefined, box(330, 704, 220, name.carrier, COLORS.err), h(StateSign, { kind: "failure", x: 424, y: 676 })),
      on(6, undefined, sheet(290, 590, where, 214, COLORS.err)),
      on(1, 5, text(225, 592, late.id, 26, COLORS.text)),
    );
  };
  return { wide: wide(), tall: tall() };
};

/** The 401 that becomes a 502. */
export const refusedCredential = (lang: Lang) => {
  const name = NAMED[lang];
  const where = [String(hops[0]!.got), refused.at, refused.id];
  const [system, process, experience] = hops.map(({ got, gave }) => [`${got} → ${gave}`]);
  const wide = () => {
    const call: Point[] = [
      [155, 112],
      [330, 112],
      [330, 338],
      [430, 338],
      [430, 564],
      [1038, 564],
    ];
    return scene(
      WIDE,
      ...apis(600, ROWS, 700, 64),
      idle(call),
      lit(1, call),
      h(Caller, { x: 110, y: 112, name: name.client }),
      ...tag(refused.id),
      below(name.card),
      on(3, 3, sheet(640, 564, where.slice(0, 2), 214, COLORS.err)),
      on(6, undefined, sheet(640, 564, where, 214, COLORS.err)),
      on(4, 5, sheet(640, 564, system!, 170, COLORS.err)),
      on(
        5,
        undefined,
        sheet(640, 338, process!, 170),
        sheet(640, 112, experience!, 170),
        sheet(110, 250, ["502"], 110),
      ),
      go(1, [[190, 112], ...call.slice(1, -1), [1010, 564]]),
      go(
        2,
        [
          [1010, 564],
          [510, 564],
        ],
        "401",
      ),
      go(
        4,
        [
          [430, 540],
          [430, 338],
          [400, 338],
        ],
        "500",
      ),
      go(
        5,
        [
          [330, 338],
          [330, 112],
          [196, 112],
        ],
        "502",
      ),
    );
  };
  const tall = () => {
    const call: Point[] = [
      [90, 60],
      [90, 640],
      [330, 640],
      [330, 690],
    ];
    return scene(
      standing(450, 740),
      ...apis(225, ROWS_TALL, 400, 36),
      idle(call),
      lit(1, call),
      box(112, 36, 150, name.client),
      box(310, 704, 250, name.card),
      on(1, 4, text(270, 392, refused.id, 26, COLORS.text)),
      on(2, 2, sheet(270, 576, ["401"], 110)),
      on(3, 3, sheet(270, 576, where.slice(0, 2), 214, COLORS.err)),
      on(4, 5, sheet(270, 576, system!, 170, COLORS.err)),
      on(6, undefined, sheet(270, 580, where, 214, COLORS.err)),
      on(5, undefined, sheet(270, 384, process!, 170), sheet(270, 188, experience!, 170), sheet(330, 40, ["502"], 110)),
    );
  };
  return { wide: wide(), tall: tall() };
};
