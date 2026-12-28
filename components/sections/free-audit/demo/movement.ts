import { auditDemo, type DemoState, type DemoTarget } from "@/content/free-website-audit";
import type { Box, DemoMeasure } from "./useDemoTargets";

/**
 * Where things go in the example audit. Pure: measured boxes in, positions
 * out, all in the window's own coordinates. The words and timings are in
 * content/free-website-audit.ts (`auditDemo`), the durations and easings in
 * demo.module.css.
 */

export const TARGETS: DemoTarget[] = ["headline", "menu", "reviews"];

/** The state that shows a target's problem, or its fix. */
export const indexOf = (target: DemoTarget, kind: "problem" | "fix") =>
  auditDemo.states.findIndex((s) => s.target === target && s.kind === kind);

/** Air between an element and its corner marks. */
const PAD = 12;
/** Marks and the cursor keep this far inside the window. */
const EDGE = 8;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));

/**
 * How far the drawn page has scrolled. The reviews are in the footer, so
 * their problem is shown where a visitor would have to go to find them;
 * every other state is at the top.
 */
export function scrollFor(state: DemoState, m: DemoMeasure): number {
  return state.target === "reviews" && state.kind === "problem" ? Math.max(0, m.page.h - m.stage.h) : 0;
}

/** The box the corner marks close around: the element as it is in this state. */
export function markFor(state: DemoState, m: DemoMeasure): Box | null {
  const b = state.target && m.boxes[`${state.target}-${state.kind}`];
  return b ? markAround(b, scrollFor(state, m), m) : null;
}

/** An element's box with air around it, kept inside the window. */
export function markAround(b: Box, scroll: number, m: DemoMeasure): Box {
  const top = b.y - scroll;
  const x = clamp(b.x - PAD, EDGE, m.stage.w);
  const y = clamp(top - PAD, EDGE, m.stage.h);
  return {
    x,
    y,
    w: Math.min(m.stage.w - EDGE, b.x + b.w + PAD) - x,
    h: Math.min(m.stage.h - EDGE, top + b.h + PAD) - y,
  };
}

/** The cursor's tip: at the foot of the mark, clear of the words, unless told how far along and down it. */
export function cursorFor(mark: Box, m: DemoMeasure, along = 0.8, down = 1): { x: number; y: number } {
  // Room for the name tag at the right and bottom edges.
  return {
    x: clamp(mark.x + mark.w * along, EDGE, m.stage.w - 84),
    y: clamp(mark.y + mark.h * down - 3, EDGE, m.stage.h - 44),
  };
}
