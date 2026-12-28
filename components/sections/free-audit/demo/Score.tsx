"use client";

import { useEffect, useRef, useState } from "react";

import { auditDemo, type DemoMetric } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";
import css from "./demo.module.css";

const c = auditDemo.score;
/** The bar's --rise in demo.module.css: each number counts as its bar moves. */
const RISE_MS = 800;

/**
 * The example score: three lines that climb as the site gets fixed, each fix
 * lifting one of them most. The bars turn from the site's red through amber to
 * its results-up green as they climb; the numbers say the same without colour.
 *
 * Hidden from screen readers while it counts; the audit's text list carries
 * each score.
 */
export function Score({ values, dark }: { values: Record<DemoMetric, number>; dark: boolean }) {
  const muted = dark ? "text-text-muted" : "text-light-muted";
  return (
    <div
      aria-hidden
      className={cn(
        "type-card border-t px-5 py-5 transition-colors duration-500 sm:px-8 sm:py-6 lg:p-6 xl:p-8",
        dark ? "border-border bg-surface" : "border-light-border bg-light-surface",
      )}
    >
      <p className={cn("flex justify-between gap-4 font-mono text-label uppercase track-label", muted)}>
        <span>{c.label}</span>
        <span>{c.scale}</span>
      </p>
      <div className="mt-3.5 grid gap-3 sm:mt-4 sm:gap-4 xl:mt-5 xl:gap-5">
        {c.lines.map((line) => (
          <Line key={line.key} label={line.label} value={values[line.key]} dark={dark} />
        ))}
      </div>
    </div>
  );
}

function Line({ label, value, dark }: { label: string; value: number; dark: boolean }) {
  const shown = useCount(value);
  return (
    <div>
      <p className="flex items-baseline justify-between font-display font-medium">
        {label}
        <span className="text-body-lg tabular-nums">{shown}</span>
      </p>
      <div className={cn("mt-1.5 h-2 overflow-hidden rounded-full", dark ? "bg-white/15" : "bg-light-border")}>
        <div
          className={cn("h-full origin-left", css.rise)}
          style={{ transform: `scaleX(${value / c.outOf})`, background: colourAt(shown) }}
        />
      </div>
    </div>
  );
}

/** Red up to the first mark, amber at the second, green from the third. */
const MARKS = [35, 55, 80];

/** The bar's colour at a score. Follows the counting number, so a climb passes through amber on its way to green. */
export function colourAt(score: number): string {
  const [red, amber, green] = MARKS;
  const share = (from: number, to: number) => Math.round(Math.min(1, Math.max(0, (score - from) / (to - from))) * 100);
  return score < amber
    ? `color-mix(in oklab, var(--color-warning) ${share(red, amber)}%, var(--color-negative))`
    : `color-mix(in oklab, var(--color-positive) ${share(amber, green)}%, var(--color-warning))`;
}

/** Counts from the last value to this one; jumps under reduced motion. */
export function useCount(value: number): number {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const start = from.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = calm ? 1 : Math.min(1, Math.max(0, now - began) / RISE_MS);
      const next = Math.round(start + (value - start) * (1 - (1 - t) ** 3));
      from.current = next;
      setShown(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return shown;
}
