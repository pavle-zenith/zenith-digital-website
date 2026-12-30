"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassMuted, glassRim, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { MorphStack } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import { useClimb } from "@/lib/useClimb";
import { useMedia } from "@/lib/useMedia";
import { cn } from "@/lib/utils";

const STEP_MS = 4200;

/** The route, the number and the line under the tabs move on one clock. */
const CLIMB_MS = 1100;
const CLIMB = "duration-[1100ms] ease-morph";

/*
 * Traced off /search-ascent/route-ranges.webp in a 2100 x 900 box, so a new
 * picture needs new numbers, here and in CAMPS.
 */
type Point = readonly [number, number];
type Camp = { x: number; y: number; reached: number };
/** A picture's own route and camps, traced in the same 2100 x 900 box. `centre` is what stands in the middle of a narrow screen, as a share of the width. */
export type RouteMap = { route: readonly Point[]; camps: Camp[]; sky: string; centre: number };

const ROUTE: readonly Point[] = [
  [800, 898], [850, 878], [895, 845], [940, 818], [1000, 805], [1100, 797], [1200, 780], [1290, 762], [1345, 748],
  [1368, 735], [1362, 715], [1335, 702], [1270, 690], [1190, 675], [1110, 660], [1068, 655], [1120, 645], [1180, 628],
  [1240, 600], [1300, 560], [1350, 520], [1395, 480], [1440, 440], [1480, 395], [1500, 350], [1505, 320], [1500, 295],
  [1478, 262], [1475, 240], [1505, 205], [1535, 182],
];

/** A smooth line through every point (Catmull-Rom), so the bends look walked and not ruled. */
const pathOf = (route: readonly Point[]) => route.slice(1).reduce((d, p2, i) => {
  const p1 = route[i];
  const p0 = route[i - 1] ?? p1;
  const p3 = route[i + 2] ?? p2;
  const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
  const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
  return `${d}C${[...c1, ...c2, ...p2].map((n) => Math.round(n * 10) / 10).join(" ")}`;
}, `M${route[0].join(" ")}`);

/** One camp per step, in % of the picture. `reached` is how far along the route it stands. */
const CAMPS = [
  { x: 47.62, y: 89.44, reached: 0.134 },
  { x: 64.05, y: 83.11, reached: 0.343 },
  { x: 56.67, y: 75.0, reached: 0.478 },
  { x: 61.9, y: 62.22, reached: 0.704 },
  { x: 70.48, y: 43.89, reached: 0.85 },
  { x: 73.1, y: 20.22, reached: 1 },
];

const SIX_MONTHS: RouteMap = { route: ROUTE, camps: CAMPS, sky: "route-ranges-sky", centre: 0.6 };

type Step = { when: string; title: string; body: string; expect: string; published?: number };

/**
 * The first six months, one step at a time (owner, 30 Dec 2026: "too clunky and
 * crowded"): six tabs along the top, one mountain from side line to side line,
 * and a single glass card with the step you're on. The route draws up to that
 * step, and the card's last row counts what we have published by then. It never
 * counts a result, and says when it starts while there is nothing to count. The
 * picture itself stays clear: a big number on the sky was turned down.
 *
 * It climbs once by itself while it's on screen, and stops for good when someone
 * picks a step or swipes (useClimb). Without motion it stands at the top.
 */
export function SixMonths({
  data,
  map = SIX_MONTHS,
}: {
  data: {
    heading: string[];
    line: string;
    note: string;
    image: string;
    /** What the last row counts. Without it there is no such row. */
    counter?: { label: string; none: string };
    expect: string;
    steps: Step[];
  };
  map?: RouteMap;
}) {
  const { steps, counter } = data;
  const { camps } = map;
  const path = pathOf(map.route);
  const published = steps.map((s) => s.published ?? 0);
  const { active, go, taken, panel } = useClimb(steps.length, STEP_MS);
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const at = still && !taken ? steps.length - 1 : active;
  const tabs = useRef<HTMLOListElement>(null);

  // Phones: the row of tabs follows along. Only the row moves, never the page.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[at] as HTMLElement | undefined;
    if (!row || !tab) return;
    row.parentElement?.scrollTo({ left: tab.offsetLeft - (row.parentElement.clientWidth - tab.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  }, [at, still]);

  return (
    <Section tone="light" frameClassName="!pb-0">
      <div className="grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
        <h2 className="font-display text-statement font-medium tracking-tight">
          {data.heading[0]} <span className="block text-light-muted">{data.heading[1]}</span>
        </h2>
        <p className="text-body-lg text-light-muted lg:pb-1.5">{keepLast(data.line)}</p>
      </div>

      <div className="frame-bleed mt-8 border-t border-light-border md:mt-12" {...panel}>
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ol ref={tabs} className="relative grid w-max min-w-full auto-cols-[minmax(max-content,1fr)] grid-flow-col">
            {steps.map((s, i) => {
              const here = i === at;
              return (
                <li key={s.when} className="border-l border-light-border first:border-l-0">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={here ? "step" : undefined}
                    className={cn(
                      "w-full px-5 py-4 text-center font-display md:px-3 lg:px-5 text-body leading-snug font-medium whitespace-nowrap transition-colors duration-300 focus-visible:-outline-offset-2 md:py-5",
                      here ? "bg-light-surface text-light-text" : "text-light-muted hover:bg-light-surface/60 hover:text-light-text",
                    )}
                  >
                    {s.when}
                  </button>
                </li>
              );
            })}
            {/* How far we've got, on the same clock as the route */}
            <li aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-light-border">
              <span
                className={cn("block h-full origin-left bg-accent transition-transform", CLIMB)}
                style={{ transform: `scaleX(${(at + 1) / steps.length})` }}
              />
            </li>
          </ol>
        </div>

        <div className="relative isolate lg:h-[40rem]">
          <div aria-hidden className={cn(map.sky, "@container relative -z-10 h-[22rem] overflow-hidden md:max-lg:h-[30rem] lg:absolute lg:inset-0 lg:h-auto")}>
            <div className="absolute bottom-0 left-[calc(50cqw-var(--centre)*var(--w))] aspect-[21/9] w-(--w) [--w:max(54rem,140cqw)] lg:left-[max(-4rem,100cqw-var(--w))] lg:[--w:max(100cqw,79rem)]" style={{ "--centre": map.centre } as React.CSSProperties}>
              <Image
                src={data.image}
                alt=""
                fill
                sizes="(min-width: 1440px) 1440px, (min-width: 1024px) 1264px, (min-width: 640px) 140vw, 864px"
                className="object-cover [mask-image:linear-gradient(transparent,#000_24%)]"
              />
              <svg viewBox="0 0 2100 900" className="absolute inset-0 h-full w-full">
                <Route d={path} className="text-accent/60" width={6} dash="0.1 19" />
                <Route
                  d={path}
                  className={cn("text-accent transition-[stroke-dashoffset]", CLIMB)}
                  width={8}
                  dash="1 1"
                  whole
                  offset={1 - camps[at].reached}
                />
              </svg>
              {camps.map((camp, i) => (
                <span
                  key={camp.y}
                  style={{ left: `${camp.x}%`, top: `${camp.y}%` }}
                  className={cn(
                    "absolute h-5 w-5 -translate-1/2 rounded-full border-4 transition-[background-color,border-color,scale] duration-500 ease-morph lg:h-6 lg:w-6",
                    i === at ? "scale-125 border-white bg-accent" : i < at ? "border-accent bg-accent" : "border-accent bg-white",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="px-[clamp(20px,4vw,64px)] max-lg:-mt-6 max-lg:pb-10 lg:absolute lg:bottom-10 lg:left-0">
            <div className={cn("p-1.5 lg:w-[25rem]", glassRim, "max-lg:border-light-border")}>
              <MorphStack active={at}>
                {steps.map((s) => (
                  <div key={s.when} className="flex h-full flex-col">
                    <div className="px-4 pt-3.5 pb-5 lg:px-5 lg:pt-4">
                      <p className={cn("text-[0.875rem] leading-snug", glassMuted)}>{s.when}</p>
                      <h3 className="mt-1 font-display text-h3 leading-tight font-medium tracking-tight">{s.title}</h3>
                      <p className={cn("mt-2 text-body leading-normal", glassMuted)}>{keepLast(s.body)}</p>
                    </div>
                    <div className={cn("mt-auto px-4 py-3.5 max-lg:bg-light-surface lg:px-5", glassSolid)}>
                      <p className={cn("text-[0.875rem] leading-snug", glassMuted)}>{data.expect}</p>
                      <p className="mt-0.5 leading-snug font-medium">{keepLast(s.expect)}</p>
                    </div>
                  </div>
                ))}
              </MorphStack>
              {counter ? <Published {...counter} value={published[at]} total={published[steps.length - 1]} /> : null}
            </div>
          </div>
        </div>

        <p className="border-t border-light-border px-[clamp(20px,4vw,64px)] py-5 text-body text-light-muted md:py-6 md:text-center">{keepLast(data.note)}</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {taken ? `${steps[at].when}: ${steps[at].title}. ${counter ? `${counter.label}: ${published[at] || counter.none}.` : `${data.expect}: ${steps[at].expect}.`}` : ""}
      </p>
    </Section>
  );
}

function Route({
  d,
  className,
  width,
  dash,
  whole = false,
  offset,
}: {
  d: string;
  className: string;
  width: number;
  dash: string;
  /** Measures dashes in lengths of the whole route instead of the picture's units. */
  whole?: boolean;
  offset?: number;
}) {
  return (
    <path
      d={d}
      pathLength={whole ? 1 : undefined}
      strokeDasharray={dash}
      style={offset === undefined ? undefined : { strokeDashoffset: offset }}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    />
  );
}

/** The pages out so far: a number, and one mark for each of them that fills with the route. */
function Published({ label, none, value, total }: { label: string; none: string; value: number; total: number }) {
  return (
    <div className={cn("mt-1.5 px-4 pt-3 pb-4 max-lg:bg-light-surface lg:px-5", glassSolid)}>
      <p className="flex min-h-8 items-center justify-between gap-3">
        <span className={cn("text-[0.875rem] leading-snug", glassMuted)}>{label}</span>
        {value ? <Counter value={value} /> : <span className="leading-snug font-medium whitespace-nowrap">{none}</span>}
      </p>
      <div aria-hidden className="mt-2 flex gap-[3px]">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn("h-2 grow rounded-[2px] transition-colors duration-300", i < value ? "bg-accent" : "bg-light-text/12")}
            style={{ transitionDelay: i < value ? `${(i % 8) * 90}ms` : undefined }}
          />
        ))}
      </div>
    </div>
  );
}

/** Runs from the last number to the new one in the time the line takes to get there. */
function Counter({ value }: { value: number }) {
  const [shown, setShown] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    const start = from.current;
    if (start === value) return;
    let raf = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    const tick = (now: number) => {
      const t = calm ? 1 : Math.min(1, Math.max(0, now - began) / CLIMB_MS);
      const n = Math.round(start + (value - start) * (1 - (1 - t) ** 3));
      from.current = n;
      setShown(n);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="font-display text-[1.75rem] leading-none font-medium tracking-tight">{shown}</span>
  );
}
