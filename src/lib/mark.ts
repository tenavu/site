import { symbol } from "@brunosouzas/signwright";
import { toReact } from "@brunosouzas/signwright/react";
import { renderToStaticMarkup } from "react-dom/server";

export type Sign = "errors" | "log" | "audit" | "breaker";

/** The family's mark, or the mark of one connector. One drawing for each theme; the style shows one. */
export const mark = (size: number, sign?: Sign) =>
  (["light", "dark"] as const)
    .map((surface) => {
      const part = sign ? { form: "part" as const, sign } : {};
      const drawing = symbol({ x: 0, y: 0, brand: "tenavu", surface, ...part });
      const nodes = [...drawing.body, ...drawing.text].map((node, i) => renderToStaticMarkup(toReact(node, i)));
      return `<svg class="on-${surface}" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">${nodes.join("")}</svg>`;
    })
    .join("");
