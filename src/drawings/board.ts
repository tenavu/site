// The scenes of tenavu.com on the circuit board (SW-441): the studio's approved models, drawn with the isometric
// pieces of signwright (`@brunosouzas/signwright/iso`, ADR 0028). Each function returns the svg of one scene, built
// into the page; nothing here runs in the browser. The words of a scene come from the page that shows it.
import {
  apiChip,
  board,
  bundle,
  capacitor,
  connectorModule,
  freeSocket,
  ic,
  isoLink,
  isoScene,
  laptop,
  outsideSystem,
  pad,
  papers,
  phone,
  planeText,
  processor,
  project,
  queue,
  resistor,
  ruleCard,
  safe,
  screw,
  socket,
  stateWire,
  toolbox,
  trace,
  type BoardTone,
  type Point,
  type Product,
  type ScreenLine,
} from "@brunosouzas/signwright/iso";
import { tokens } from "@brunosouzas/signwright/tokens";

const INK = tokens.color.ink;
const COS = Math.cos(Math.PI / 6);

/** The viewBox of a board W x D whose tallest piece rises `up` above it. */
const vb = (W: number, D: number, up = 150, pad_ = 40) => {
  const x0 = -D * COS - pad_;
  const x1 = W * COS + pad_;
  const y0 = -up - pad_;
  const y1 = (W + D) / 2 + 16 + pad_;
  return `${Math.round(x0)} ${Math.round(y0)} ${Math.round(x1 - x0)} ${Math.round(y1 - y0)}`;
};

const screws = (W: number, D: number, at = 22) =>
  [[at, at], [W - at, at], [at, D - at], [W - at, D - at]].map(([x, y]) => screw({ x: x!, y: y! })).join("");

const bundles = (list: readonly [Point[], number][], tone: BoardTone = "teal", width = 3.4, gap = 10) =>
  list.map(([points, count]) => bundle(points, count, gap, { tone, width })).join("");

/** The quiet copper of a small board: two bundles and four screws. */
const quiet = (W: number, D: number, tone: BoardTone = "teal") =>
  bundles(
    [
      [[[20, D - 30], [90, D - 30], [120, D - 60], [120, D - 80]], 3],
      [[[W - 20, 40], [W - 80, 40], [W - 110, 70], [W - 110, 90]], 3],
    ],
    tone,
  ) + screws(W, D);

const label = (text: string, x: number, y: number, size = 24, z = 0, colour?: string) =>
  planeText({ text, x, y, z, size, ...(colour ? { colour } : {}) });

const NAME: Record<Product, string> = { logger: "Logger", errors: "Errors", audit: "Audit", breaker: "Breaker" };

/** One connector in its socket, small: the cards, the docs menu and the home's tabs. Free when there is no product. */
export const one = (product: Product | null) =>
  isoScene({
    viewBox: "-62 -62 168 152",
    className: "scene one",
    body:
      socket({ x: 0, y: 30, width: 112, depth: 34, height: 14 }) +
      (product ? connectorModule({ product, x: 4, y: 38, z: 7, scale: 3.25, depth: 14 }) : freeSocket({ x: 4, y: 38, z: 7, scale: 3.25 })),
  });

/** Every connector in its socket, and the sockets still free; each connector links to its page. */
export const catalogue = (pages: Record<Product, string>, aria: string) => {
  const W = 700;
  const D = 230;
  const X = [40, 170, 300, 430, 560];
  let s = board({ width: W, depth: D }) + quiet(W, D);
  (["logger", "errors", "audit", "breaker"] as const).forEach((_, i) => (s += trace([[X[i]! + 48, 80], [X[i]! + 48, 200], [X[i]! + 48, 230]], { lit: true, index: i })));
  for (const x of X) s += socket({ x, y: 60, width: 100 });
  (["logger", "errors", "audit", "breaker"] as const).forEach((product, i) => {
    const x = X[i]!;
    s += isoLink({ href: pages[product], label: NAME[product], body: connectorModule({ product, x, y: 66, z: 6, scale: 3 }) + label(NAME[product], x + 50, 132) });
  });
  s += freeSocket({ x: X[4]!, y: 66, z: 6 });
  return isoScene({ viewBox: vb(W, D, 150, 30), label: aria, role: "group", body: s, className: "scene" });
};

/** One connector, large, in its socket on a small board: the top of its page. */
export const heroModule = (product: Product) => {
  const W = 320;
  const D = 250;
  const s =
    board({ width: W, depth: D }) +
    quiet(W, D) +
    pad({ x: 60, y: 190, r: 5 }) +
    pad({ x: 76, y: 190, r: 5 }) +
    ic({ x: 24, y: 150, width: 64, depth: 36, height: 10, pins: 5 }) +
    resistor({ x: 236, y: 206 }) +
    socket({ x: 96, y: 96, width: 150, depth: 40, height: 14 }) +
    connectorModule({ product, x: 104, y: 106, z: 14, scale: 4.3, depth: 16 });
  return isoScene({ viewBox: vb(W, D, 210, 20), body: s });
};

/** The blog: three sheets on a paper board. */
export const blogBoard = () => {
  const W = 320;
  const D = 250;
  const s =
    board({ width: W, depth: D, tone: "paper" }) +
    quiet(W, D, "paper") +
    ic({ x: 30, y: 200, width: 58, depth: 32, height: 10, pins: 5 }) +
    resistor({ x: 250, y: 214 }) +
    papers({ x: 110, y: 50, width: 150, depth: 118 });
  return isoScene({ viewBox: vb(W, D, 90, 20), body: s });
};

/** The Secure Properties: a safe on the tools' board, the key stays inside. */
export const safeBoard = () => {
  const W = 330;
  const D = 250;
  const s =
    board({ width: W, depth: D, tone: "sand" }) +
    bundles(
      [
        [[[20, 210], [90, 210], [120, 180], [120, 160]], 4],
        [[[310, 40], [260, 40], [236, 64], [236, 90]], 3],
      ],
      "sand",
    ) +
    screws(W, D) +
    ic({ x: 206, y: 196, width: 58, depth: 32, height: 10, pins: 5 }) +
    safe({ x: 100, y: 60, width: 124, depth: 110, height: 112 });
  return isoScene({ viewBox: "-226 -150 520 456", body: s });
};

/** The tools: an open toolbox on the sand board. */
export const toolsBoard = () => {
  const W = 330;
  const D = 250;
  const s =
    board({ width: W, depth: D, tone: "sand" }) +
    bundles(
      [
        [[[20, 210], [90, 210], [120, 180], [120, 160]], 4],
        [[[310, 40], [260, 40], [236, 64], [236, 90]], 3],
        [[[310, 200], [270, 200], [240, 170], [240, 150]], 4],
      ],
      "sand",
    ) +
    screws(W, D) +
    toolbox({ x: 90, y: 72, width: 150, depth: 92, height: 60 }) +
    ic({ x: 206, y: 186, width: 58, depth: 32, height: 10, pins: 5 });
  return isoScene({ viewBox: "-226 -70 520 376", body: s });
};

export const miniLaptop = (lines: ScreenLine[]) =>
  isoScene({ viewBox: "-110 -120 260 230", className: "scene mini", body: laptop({ x: 0, y: 0, width: 138, depth: 84, lines }) });
export const miniToolbox = () => isoScene({ viewBox: "-90 -60 220 200", className: "scene mini", body: toolbox({ x: 0, y: 0 }) });
/** The BOMs and the parent: files stacked, each on the one it builds on. */
export const miniFiles = () =>
  isoScene({
    viewBox: "-103 -65 250 250",
    className: "scene mini",
    body: papers({ x: 0, y: 0, width: 130, depth: 100 }) + papers({ x: 14, y: 8, width: 130, depth: 100 }) + papers({ x: 28, y: 16, width: 130, depth: 100 }),
  });
export const miniSafe = () => isoScene({ viewBox: "-110 -110 250 250", className: "scene mini", body: safe({ x: 0, y: 0 }) });

/** The example application: three APIs on one board. */
export const miniBoard = () => {
  const W = 260;
  const D = 150;
  let s = board({ width: W, depth: D }) + screws(W, D, 18) + trace([[40, 75], [220, 75]], { lit: true });
  for (const x of [24, 100, 176]) s += apiChip({ x, y: 46, width: 60, depth: 58, height: 18 });
  return isoScene({ viewBox: vb(W, D, 40, 10), className: "scene mini", body: s });
};

/** A free socket and a module that drops in: something missing, on the mint board. */
export const missing = () => {
  let s = board({ width: 330, depth: 250, tone: "mint" });
  s += bundles(
    [
      [[[20, 60], [60, 60], [90, 90], [90, 130]], 3],
      [[[310, 200], [250, 200], [220, 170], [220, 150]], 4],
      [[[310, 50], [270, 50], [250, 70], [250, 100]], 3],
      [[[40, 232], [40, 180], [70, 150], [100, 150]], 3],
    ],
    "mint",
  );
  s += screws(330, 250) + socket({ x: 92, y: 120, width: 150, depth: 38, height: 15 });
  s += `<g class="drop">${freeSocket({ x: 98, y: 130, z: 64, scale: 4.4, tone: "ink" })}</g>`;
  s += resistor({ x: 60, y: 200 }) + capacitor({ x: 276, y: 120 }) + ic({ x: 180, y: 190, width: 64, depth: 34, height: 10, pins: 5 });
  return isoScene({ viewBox: "-240 -130 550 440", body: s });
};

/** Your rule, as a card that plugs in beside Claude Code. */
export const rules = (yourRule: string, aria: string, lines: ScreenLine[]) => {
  const W = 470;
  const D = 290;
  let s = board({ width: W, depth: D, tone: "lavender" });
  s += bundles(
    [
      [[[20, 250], [120, 250], [160, 210], [160, 190]], 4],
      [[[450, 40], [400, 40], [370, 70], [370, 96]], 3],
      [[[30, 30], [30, 100]], 3],
    ],
    "lavender",
  );
  s += screws(W, D) + trace([[360, 150], [230, 150]], { lit: true, tone: "lavender" });
  s += laptop({ x: 52, y: 96, width: 176, depth: 108, lines });
  s += socket({ x: 300, y: 128, width: 134, depth: 36, height: 14 }) + `<g class="drop">${ruleCard({ x: 306, y: 136, z: 16, text: "48 h" })}</g>`;
  s += label(yourRule, 366, 206, 25, 0, INK) + resistor({ x: 236, y: 252 }) + resistor({ x: 282, y: 252 });
  return isoScene({ viewBox: "-262 -92 682 488", label: aria, body: s });
};

/** The etched copper behind the home's board: flat, in page coordinates. */
export const etch = () => {
  const list: [Point[], number][] = [
    [[[-20, 120], [150, 120], [230, 200], [230, 360]], 5],
    [[[-20, 640], [90, 640], [170, 560], [170, 470]], 4],
    [[[1460, 90], [1290, 90], [1210, 170], [1210, 300]], 5],
    [[[1460, 620], [1330, 620], [1250, 540], [1250, 440]], 4],
    [[[620, -20], [620, 60], [700, 140], [840, 140]], 4],
    [[[760, 820], [760, 740], [690, 670], [560, 670]], 4],
  ];
  const body = list.map(([points, count]) => bundle(points, count, 18, { width: 5, flat: true })).join("");
  return `<svg class="etch" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
};

export interface HeroWords {
  aria: string;
  pages: Record<Product | "skills" | "tools" | "blog", string>;
  tools: string;
  lines: ScreenLine[];
}

/** The home: the processor in the middle, and traces to the connectors, the skills, the tools and the blog. */
export const hero = ({ aria, pages, tools, lines }: HeroWords) => {
  const W = 670;
  const D = 540;
  const floor = bundles(
    [
      [[[-420, 300], [-160, 300], [-90, 230], [-40, 230]], 4],
      [[[820, -200], [820, 40], [760, 100], [690, 100]], 4],
      [[[260, 900], [260, 640], [220, 600], [220, 540]], 5],
      [[[900, 420], [760, 420], [720, 380], [680, 380]], 3],
      [[[60, -420], [60, -180], [100, -140], [100, -60]], 4],
      [[[560, 860], [560, 640], [520, 600], [520, 540]], 3],
    ],
    "mint",
    5,
    16,
  );
  let s = `<g opacity=".75">${floor}</g>` + board({ width: W, depth: D });
  s += bundles([
    [[[20, 130], [130, 130], [170, 170], [170, 190]], 3],
    [[[30, 500], [170, 500], [240, 430], [240, 390]], 4],
    [[[300, 520], [300, 430], [320, 410], [320, 384]], 4],
    [[[640, 180], [470, 180], [450, 200], [430, 200]], 3],
    [[[650, 360], [480, 360], [450, 330], [430, 330]], 3],
    [[[20, 20], [20, 110]], 2],
  ]);
  for (const [x, y] of [[640, 300], [640, 318], [60, 150], [80, 150]]) s += pad({ x: x!, y: y!, r: 4.5 });
  s += screws(W, D, 24);
  const X = [48, 160, 272, 384, 496];
  const lit: Point[][] = [
    [[96, 112], [96, 120], [182, 206], [232, 206], [236, 220]],
    [[208, 112], [208, 140], [262, 194], [262, 220]],
    [[320, 112], [320, 220]],
    [[432, 112], [432, 240], [400, 240]],
    [[150, 290], [240, 290]],
    [[530, 270], [440, 270], [380, 270]],
    [[510, 440], [400, 440], [370, 410], [370, 360]],
  ];
  lit.forEach((points, i) => (s += trace(points, { lit: true, index: i })));
  for (const x of X) s += socket({ x, y: 40, width: 96 });
  (["logger", "errors", "audit", "breaker"] as const).forEach((product, i) => {
    const x = X[i]!;
    s += isoLink({ href: pages[product], label: NAME[product], body: connectorModule({ product, x, y: 46, z: 6, scale: 3 }) + label(NAME[product], x + 48, 94) });
  });
  s += freeSocket({ x: X[4]!, y: 46, z: 6 });
  s += isoLink({ href: pages.skills, label: "Skills", body: laptop({ x: 22, y: 222, width: 138, depth: 84, lines }) + label("Skills", 92, 338, 26) });
  s += processor({ x: 214, y: 206, width: 186, depth: 160, height: 36, mark: true });
  s += capacitor({ x: 440, y: 396, radius: 13, height: 30 }) + capacitor({ x: 470, y: 408, radius: 9, height: 20 });
  s += isoLink({ href: pages.tools, label: tools, body: toolbox({ x: 506, y: 226 }) + label(tools, 572, 330) });
  s += resistor({ x: 420, y: 490 }) + resistor({ x: 330, y: 480 }) + resistor({ x: 376, y: 490 });
  s += ic({ x: 52, y: 376, width: 74, depth: 44, height: 11, pins: 6 });
  s += isoLink({ href: pages.blog, label: "Blog", body: papers({ x: 506, y: 386 }) + label("Blog", 566, 510, 26) });
  return isoScene({ viewBox: "-486 -112 1084 768", label: aria, role: "group", body: s, className: "scene hero-art" });
};

export interface StoryWords {
  aria: string;
  card: string;
  queue: string;
  carrier: string;
  phone: string;
}

/** The recorded order: the payment passes, the client is told, the carrier refuses after the answer. */
export const story = (w: StoryWords) => {
  const W = 250;
  const D = 1010;
  let s = `<g opacity=".8">${bundles(
    [
      [[[-60, 1100], [-60, 700], [-120, 640], [-120, 300]], 4],
      [[[330, 900], [330, 560], [390, 500], [390, 120]], 4],
    ],
    "sand",
    5,
    16,
  )}</g>`;
  s += stateWire([[10, 178], [-250, 178]], "healthy") + outsideSystem({ x: -330, y: 120, state: "healthy" }) + label(w.card, -275, 260, 22, 0, INK);
  s += board({ width: W, depth: D });
  s += bundles(
    [
      [[[30, 40], [30, 200], [50, 220], [50, 330]], 3],
      [[[222, 150], [222, 330], [200, 352], [200, 420]], 4],
      [[[30, 420], [30, 560], [50, 580], [50, 650]], 3],
      [[[224, 600], [224, 720], [206, 738], [206, 800]], 3],
      [[[34, 990], [34, 900], [50, 884], [50, 850]], 3],
    ],
    "teal",
    3.2,
    9,
  );
  s += screws(W, D);
  s += trace([[125, 1010], [125, 20]], { lit: true }) + stateWire([[0, 178], [58, 178]], "healthy");
  s += stateWire([[125, 150], [125, -70]], "failure");
  s += outsideSystem({ x: 70, y: -170, width: 110, depth: 96, height: 74, state: "failure" });
  const api = (y: number, name: string) =>
    socket({ x: 82, y: y - 64, width: 88, depth: 24 }) +
    connectorModule({ product: "logger", x: 84, y: y - 58, z: 6, scale: 2.65, depth: 11 }) +
    apiChip({ x: 58, y, width: 134, depth: 96, height: 26, name });
  s += api(130, "System");
  s += queue({ x: 72, y: 350, cells: 4 }) + label(w.queue, 214, 414, 22);
  s += api(560, "Process") + api(840, "Experience");
  s += trace([[125, 1010], [125, 1078]]);
  s += phone({ x: 60, y: 1078, text: w.phone, state: "healthy" });
  s += label(w.carrier, 125, -196, 22, 74, INK);
  return isoScene({ viewBox: "-1080 -235 1440 1060", label: w.aria, body: s });
};

/** The point of a board coordinate in a scene, for a page that places something over it. */
export const at = project;

export interface RefusalWords {
  aria: string;
  processor: string;
  log: string;
  /** The four statuses, from the card processor's to the client's. */
  codes: readonly number[];
}

/** The refused credential: the card processor says 401, System answers 500, the other two 502, and System's log keeps why. */
export const refusal = (w: RefusalWords) => {
  const W = 250;
  const D = 800;
  let s = `<g opacity=".8">${bundles([[[[-60, 900], [-60, 560], [-120, 500], [-120, 240]], 4]], "sand", 5, 16)}</g>`;
  s += board({ width: W, depth: D });
  s += bundles(
    [
      [[[30, 40], [30, 200], [50, 220], [50, 330]], 3],
      [[[222, 240], [222, 330], [200, 352], [200, 420]], 4],
      [[[30, 500], [30, 620], [50, 640], [50, 700]], 3],
      [[[34, 790], [34, 760], [50, 744], [50, 730]], 2],
    ],
    "teal",
    3.2,
    9,
  );
  s += screws(W, D);
  s += trace([[125, 800], [125, 150]], { lit: true });
  s += stateWire([[125, 150], [125, -70]], "failure");
  s += outsideSystem({ x: 70, y: -170, width: 110, depth: 96, height: 74, state: "failure" });
  s += label(w.processor, 125, -196, 22, 74, INK);
  // System keeps the reason in its log, beside the board.
  s += stateWire([[192, 130], [300, 130]], "healthy");
  s += papers({ x: 300, y: 70, width: 120, depth: 100 }) + label(w.log, 360, 200, 22, 0, INK);
  const api = (y: number, name: string) =>
    socket({ x: 82, y: y - 64, width: 88, depth: 24 }) +
    connectorModule({ product: "errors", x: 84, y: y - 58, z: 6, scale: 2.65, depth: 11 }) +
    apiChip({ x: 58, y, width: 134, depth: 96, height: 26, name });
  s += api(130, "System") + api(420, "Process") + api(700, "Experience");
  // Each status sits beside the wire it travels on, on the free side of the board.
  const status = (text: string, y: number) => label(text, 222, y, 28, 0, INK);
  const [card, system, process, client] = w.codes.map(String);
  s += label(card!, 20, -20, 28, 0, INK) + status(system!, 300) + status(process!, 590) + label(client!, 20, 850, 28, 0, INK);
  s += trace([[125, 800], [125, 868]]);
  s += phone({ x: 60, y: 868, text: client!, state: "failure" });
  return isoScene({ viewBox: "-880 -240 1380 880", label: w.aria, body: s });
};
