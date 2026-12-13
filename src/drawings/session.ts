import { COLORS, Message, Trace } from "@brunosouzas/signwright/motion";
import { type ReactNode, createElement as h } from "react";
import { type Point, along, on, points, scene, standing } from "./scene";
import build from "../../recordings/skills-session/build.txt?raw";
import flow from "../../recordings/skills-session/orders-api.xml?raw";
import spec from "../../recordings/skills-session/orders-api.yaml?raw";
import suite from "../../recordings/skills-session/orders-cancellation-test-suite.xml?raw";
import profile from "../../recordings/skills-profile.yaml?raw";
import report from "../../recordings/skills-report.md?raw";
import request from "../../recordings/skills-request.md?raw";
import type { Lang } from "../i18n";

// One session of Claude Code: the request, the skills it went through, and what each one left.
// A window shortens a file and never changes it: what it quotes must be in the file.
const quotes = {
  build: [build, ["Tests run: 4 - Failed: 0 - Errors: 0", "Tests run: 14 - Failed: 0 - Errors: 0", "BUILD SUCCESS"]],
  request: [
    request,
    [
      "Implement POST /orders/{orderId}/cancellation.",
      "engineering/profile.yaml",
      "the mobile app, which sends the request again when it loses the connection",
      "Out of scope: authentication",
      "./build.sh passes and every requirement has a test",
    ],
  ],
  report: [
    report,
    [
      "18 MUnit tests, 0 failures",
      "| R5 | A missing reason is a 400",
      "| R7 | An order that does not exist is a 404",
      "| R9 | No backend answer within 5 s is a 504",
      "| R11 | A repeated key must not cancel twice",
      "| R12 | A repeated request gets the first answer",
      "| R13 | A key is remembered for 48 h",
      "| R15 | done, no test",
      "retrying it could cancel twice",
      "nothing says how much traffic there is",
      "\n7. **",
    ],
  ],
  profile: [profile, ["- id: ACME-IDEM-1", "remembered for 48 hours", "MERR-3:", "Retry-After: 30"]],
  spec: [
    spec,
    [
      "- name: Idempotency-Key",
      "in: header",
      "required: true",
      '"504":',
      "Retry-After:",
      "Seconds to wait before trying again",
    ],
  ],
  flow: [
    flow,
    [
      '<flow name="acme-orders-cancel-flow"',
      'key="#[vars.idempotencyKey]"',
      'failIfPresent="true"',
      'type="OS:KEY_ALREADY_EXISTS"',
      '<http:request config-ref="orders-backend-config" method="POST"',
    ],
  ],
  suite: [
    suite,
    [
      "r11-r12-repeated-key-cancels-once",
      '<flow-ref name="send-cancellation"/>',
      '<munit-tools:verify-call processor="http:request" times="1">',
    ],
  ],
} satisfies Record<string, [string, string[]]>;
for (const [name, [text, parts]] of Object.entries(quotes))
  for (const part of parts)
    if (!text.includes(part)) throw new Error(`The ${name} of the session does not have: ${part}`);

interface Window {
  title: string;
  /** A line that starts with "# " is quiet, with "! " is done, with "* " is the one that matters. */
  wide: string[];
  tall: string[];
}

/** What the drawing says in the reader's language. The session itself was in English. */
const WORDS = {
  en: {
    ask: "You ask",
    requirements: "The requirements, numbered",
    pattern: "Which pattern does this flow need?",
    keep: "1. keeps the key",
    known: "2. if it is already there, gives the first answer",
    knownTall: ["2. already there: gives the", "   first answer"],
    fresh: "3. if it is new, calls the orders system",
    freshTall: "3. new: calls the system",
    test: "The test of R11 and R12",
    twice: "the same call, twice",
    once: "the orders system gets only one",
    tested: "R1 to R14  done and tested",
    untested: "R15        done, no test",
    why: "a flow name is checked by reading it",
    whyTall: "a name is checked by reading",
    decisions: "7 decisions for you",
  },
  pt: {
    ask: "Você pede",
    requirements: "Os requisitos, numerados",
    pattern: "Qual padrão este flow precisa?",
    keep: "1. guarda a chave",
    known: "2. se ela já existe, devolve a primeira resposta",
    knownTall: ["2. já existe: devolve a", "   primeira resposta"],
    fresh: "3. se é nova, chama o sistema de pedidos",
    freshTall: "3. é nova: chama o sistema",
    test: "O teste do R11 e do R12",
    twice: "a mesma chamada, duas vezes",
    once: "o sistema de pedidos recebe uma só",
    tested: "R1 a R14  done and tested",
    untested: "R15       done, no test",
    why: "um nome de flow se confere lendo",
    whyTall: "um nome se confere lendo",
    decisions: "7 decisões para você",
  },
} satisfies Record<Lang, object>;

const windows = (lang: Lang): Window[] => {
  const w = WORDS[lang];
  return [
    {
      title: w.ask,
      wide: [
        "* Implement POST /orders/{orderId}/cancellation.",
        "",
        "Requirements: docs/order-cancellation/requirements.md",
        "Contract:     extend orders-api.yaml",
        "Our rules:    engineering/profile.yaml",
        "Who calls it: the mobile app, which sends the request",
        "              again when it loses the connection",
        "What it calls: the orders backend",
        "Out of scope: authentication",
        "Done when:    ./build.sh passes and every requirement",
        "              has a test",
      ],
      tall: [
        "* Implement POST",
        "* /orders/{orderId}/cancellation.",
        "",
        "Requirements: requirements.md",
        "Contract: extend orders-api.yaml",
        "Our rules: profile.yaml",
        "Who calls it: the mobile app,",
        "  which sends the request again",
        "  when it loses the connection",
        "What it calls: the orders backend",
        "Out of scope: authentication",
        "Done when: ./build.sh passes and",
        "  every requirement has a test",
      ],
    },
    {
      title: w.requirements,
      wide: [
        "R4   201, with the order id and the reason",
        "R5   a missing reason is a 400",
        "R7   an order that does not exist is a 404",
        "R8   already shipped: 409",
        "R9   no answer within 5 s: 504",
        "* R11  a repeated key must not cancel twice",
        "R12  a repeated request gets the first answer",
      ],
      tall: [
        "R4   201, with the order id",
        "R5   missing reason: 400",
        "R7   unknown order: 404",
        "R8   already shipped: 409",
        "R9   no answer within 5 s: 504",
        "* R11  a repeated key must not",
        "*      cancel twice",
        "R12  a repeat gets the first",
        "     answer",
      ],
    },
    {
      title: "engineering/profile.yaml",
      wide: [
        "rules:",
        "  add:",
        "    - id: ACME-IDEM-1",
        "*       text: ... is remembered for 48 hours. ...",
        "  override:",
        "    MERR-3:",
        "*       text: ... with the header Retry-After: 30.",
        "",
        "! R13  remember the key for 48 h",
        "! R14  504 and 503 with Retry-After: 30",
        "! R15  the flow is named acme-orders-cancel-flow",
      ],
      tall: [
        "rules:",
        "  add:",
        "    - id: ACME-IDEM-1",
        "*       ... remembered for 48 hours",
        "  override:",
        "    MERR-3:",
        "*       ... Retry-After: 30",
        "",
        "! R13  remember the key for 48 h",
        "! R14  Retry-After: 30",
        "! R15  acme-orders-cancel-flow",
      ],
    },
    {
      title: w.pattern,
      wide: [
        "! Idempotent Receiver: applied",
        "  the app sends again, and every call",
        "  to the backend sends an e-mail",
        "",
        "Retry: not applied",
        "# a retry could cancel twice",
        "",
        "Circuit Breaker: not applied",
        "# nothing says how much traffic there is",
      ],
      tall: [
        "! Idempotent Receiver: applied",
        "  the app sends again, and every",
        "  call sends an e-mail",
        "",
        "Retry: not applied",
        "# a retry could cancel twice",
        "",
        "Circuit Breaker: not applied",
        "# nothing says how much traffic",
        "# there is",
      ],
    },
    {
      title: "orders-api.yaml",
      wide: [
        "parameters:",
        "  - name: Idempotency-Key",
        "    in: header",
        "*     required: true",
        "# ...",
        '"504":',
        "  headers:",
        "*     Retry-After:",
        "      description: Seconds to wait before trying again",
      ],
      tall: [
        "parameters:",
        "  - name: Idempotency-Key",
        "    in: header",
        "*     required: true",
        "# ...",
        '"504":',
        "  headers:",
        "*     Retry-After:",
        "      description: Seconds to",
        "        wait before trying again",
      ],
    },
    {
      title: "orders-api.xml",
      wide: [
        '<flow name="acme-orders-cancel-flow" ...>',
        `# ${w.keep}`,
        '  <os:store key="#[vars.idempotencyKey]"',
        '*     failIfPresent="true" ...>',
        `# ${w.known}`,
        '  <on-error-continue type="OS:KEY_ALREADY_EXISTS" ...>',
        `# ${w.fresh}`,
        '  <http:request config-ref="orders-backend-config"',
        '    method="POST" ...>',
      ],
      tall: [
        `# ${w.keep}`,
        "<os:store",
        '  key="#[vars.idempotencyKey]"',
        '*   failIfPresent="true" ...>',
        ...w.knownTall.map((text) => `# ${text}`),
        "<on-error-continue",
        '  type="OS:KEY_ALREADY_EXISTS" ...>',
        `# ${w.freshTall}`,
        '<http:request ... method="POST" ...>',
      ],
    },
    {
      title: w.test,
      wide: [
        `# ${w.twice}`,
        '<flow-ref name="send-cancellation"/>',
        "# ...",
        '<flow-ref name="send-cancellation"/>',
        "",
        `# ${w.once}`,
        '<munit-tools:verify-call processor="http:request"',
        '*   times="1">',
      ],
      tall: [
        `# ${w.twice}`,
        "<flow-ref",
        '  name="send-cancellation"/>',
        "<flow-ref",
        '  name="send-cancellation"/>',
        "",
        `# ${w.once}`,
        "<munit-tools:verify-call",
        '  processor="http:request"',
        '*   times="1">',
      ],
    },
    {
      title: "./build.sh",
      wide: [
        "Tests run: 4 - Failed: 0 - Errors: 0",
        "Tests run: 14 - Failed: 0 - Errors: 0",
        "! BUILD SUCCESS",
        "",
        w.tested,
        w.untested,
        `# ${w.why}`,
        "",
        `* ${w.decisions}`,
      ],
      tall: [
        "Tests run: 4 - Failed: 0",
        "Tests run: 14 - Failed: 0",
        "! BUILD SUCCESS",
        "",
        w.tested,
        w.untested,
        `# ${w.whyTall}`,
        "",
        `* ${w.decisions}`,
      ],
    },
  ];
};

/** Each skill, with the first and the last window it works in. */
const SKILLS: [string, number, number][] = [
  ["api-first", 2, 2],
  ["engineering-profile", 3, 3],
  ["integration-patterns", 4, 4],
  ["resilience-patterns", 4, 4],
  ["api-contracts", 5, 5],
  ["mule-engineering", 6, 8],
];
const LAST = 8;
const until = (step: number) => (step === LAST ? undefined : step);

const text = (x: number, y: number, words: string, size: number, fill: string = COLORS.text, weight = 400) =>
  h(
    "text",
    { x, y, fill, fontSize: size, fontWeight: weight, xmlSpace: "preserve", style: { whiteSpace: "pre" } },
    words,
  );

const TONE: Record<string, string> = { "#": COLORS.muted, "!": COLORS.ok };
const panel = (
  [x, y, width, height]: [number, number, number, number],
  title: string,
  lines: string[],
  size: number,
  lead: number,
): ReactNode[] => {
  const rise = size * lead;
  if (lines.length * rise + 78 > height) throw new Error(`${title}: ${lines.length} lines do not fit`);
  return [
    h("rect", { x, y, width, height, rx: 12, fill: COLORS.body, stroke: COLORS.line, strokeWidth: 4 }),
    h("path", { d: `M ${x} ${y + 52} h ${width}`, stroke: COLORS.line, strokeWidth: 3 }),
    text(x + 26, y + 34, title, Math.min(size, 20), COLORS.muted),
    ...lines.flatMap((one, i) => {
      const kind = /^[#!*] /.test(one) ? one[0]! : "";
      const words = kind ? one.slice(2) : one;
      const at = y + 88 + i * rise;
      if (words.length * size * 0.6 > width - 40) throw new Error(`${title}: too long: ${words}`);
      return [
        kind === "*"
          ? h("rect", { x: x + 12, y: at - size, width: 6, height: size * 1.25, rx: 3, fill: COLORS.text })
          : null,
        text(x + 26, at, words, size, TONE[kind] ?? COLORS.text, kind === "*" || kind === "!" ? 700 : 400),
      ];
    }),
  ];
};

const chip = (x: number, y: number, width: number, name: string, active: boolean, size: number) => [
  h("rect", {
    x,
    y: y - 27,
    width,
    height: 54,
    rx: 8,
    fill: active ? COLORS.text : COLORS.board,
    stroke: active ? COLORS.text : COLORS.soft,
    strokeWidth: 4,
  }),
  text(x + 16, y + size * 0.36, name, size, active ? COLORS.board : COLORS.muted, active ? 700 : 400),
];
/** The skills: quiet first, lit while they work. */
const skills = (place: (i: number) => Point, width: number, size: number) =>
  SKILLS.flatMap(([name, first, last], i) => {
    const [x, y] = place(i);
    return [...chip(x, y, width, name, false, size), on(first, until(last), ...chip(x, y, width, name, true, size))];
  });

const wide = (list: Window[]) => {
  const at = (i: number): Point => [44, 150 + i * 80];
  const way = (i: number, end: number): Point[] => [
    [314, at(i)[1]],
    [end, at(i)[1]],
  ];
  return scene(
    [0, 0, 1200, 675],
    text(44, 84, "Claude Code", 24, COLORS.text, 700),
    ...skills(at, 270, 19),
    ...SKILLS.map((_, i) => h(Trace, { points: points(way(i, 392)), role: "flow", progress: 0 })),
    ...SKILLS.map(([, first], i) => along(first, way(i, 362), h(Message, { x: 0, y: 0 }))),
    ...list.map(({ title, wide: lines }, i) =>
      on(i + 1, until(i + 1), ...panel([392, 44, 768, 590], title, lines, 21, 1.95)),
    ),
  );
};

const tall = (list: Window[]) =>
  scene(
    standing(450, 740),
    ...skills((i) => [12 + (i % 2) * 217, 40 + Math.floor(i / 2) * 66], 209, 15),
    ...list.map(({ title, tall: lines }, i) =>
      on(i + 1, until(i + 1), ...panel([12, 222, 426, 500], title, lines, 17, 1.55)),
    ),
  );

export const session = (lang: Lang) => {
  const list = windows(lang);
  if (list.length !== LAST) throw new Error(`The session has ${list.length} windows`);
  return { wide: wide(list), tall: tall(list) };
};
