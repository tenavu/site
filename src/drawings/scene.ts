import { COLORS } from "@brunosouzas/signwright/motion";
import { tokens } from "@brunosouzas/signwright/tokens";
import { type ReactNode, createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// What the drawings that follow the scroll share. `data-from` and `data-to` say in which steps a part is there
// (the guide of signwright: docs/scroll-stories.md).
export type Point = [x: number, y: number];

const line = (points: Point[]) => `M ${points.map((point) => point.join(" ")).join(" L ")}`;
export const points = (list: Point[]) => list.map(([x, y]) => ({ x, y }));

/** Parts that are there from one step to another, or until the end. */
export const on = (from: number, to: number | undefined, ...parts: ReactNode[]) =>
  h("g", { "data-from": from, "data-to": to }, ...parts);

/** A part that travels along a line during one step. */
export const along = (step: number, way: Point[], part: ReactNode) =>
  h("g", { "data-from": step, "data-to": step, "data-along": line(way) }, part);

/** The whole drawing, on the ground of the board. */
export const scene = ([x, y, width, height]: [number, number, number, number], ...parts: ReactNode[]) =>
  renderToStaticMarkup(
    h(
      "svg",
      {
        viewBox: `${x} ${y} ${width} ${height}`,
        width: "100%",
        height: "100%",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        style: { display: "block", fontFamily: tokens.font.mono },
      },
      h("rect", { x, y, width, height, fill: COLORS.board }),
      ...parts,
    ),
  );

/** The phone's camera shows 7/12 of the width: a standing drawing is in the middle of a wider box, so it never moves. */
export const standing = (width: number, height: number): [number, number, number, number] => {
  const full = (width * 12) / 7;
  return [(width - full) / 2, 0, full, height];
};
