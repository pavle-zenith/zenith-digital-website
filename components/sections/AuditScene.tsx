"use client";

import { useEffect, useRef } from "react";

import { Cursor } from "@/components/sections/free-audit/demo/Cursor";
import { DemoSite } from "@/components/sections/free-audit/demo/DemoSite";
import { Markup } from "@/components/sections/free-audit/demo/Markup";
import { cursorFor, markAround } from "@/components/sections/free-audit/demo/movement";
import { colourAt, useCount } from "@/components/sections/free-audit/demo/Score";
import { useDemoPlayer } from "@/components/sections/free-audit/demo/useDemoPlayer";
import { type Box, type DemoMeasure, useDemoTargets } from "@/components/sections/free-audit/demo/useDemoTargets";
import css from "@/components/sections/free-audit/demo/demo.module.css";
import { Glass, glassMuted, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { MorphStack } from "@/components/ui/Morph";
import { audit } from "@/content/home";
import { cn } from "@/lib/utils";

const c = audit.example;

/** Every check twice: its problem, then its fix. */
const STATES = c.checks.flatMap((_, check) => [
  { check, fixed: false },
  { check, fixed: true },
]);
const DURATIONS = STATES.map((s) => (s.fixed ? 3800 : 4600));

/** Where the cursor stops on a part whose foot has words under it: how far along and down it. */
const CURSOR: Record<string, [number, number]> = { services: [0.45, 1], button: [1, 0.25] };

const label = "font-mono text-label uppercase track-label";

/**
 * The homepage's example audit (owner, 28 Dec 2026): the audit page's made-up
 * website in a glass window, and a report under it. Both walk through the four
 * checks in the section's heading. The corner marks close on a part of the
 * site, then that part is fixed, and the report's score, count and findings
 * change with it.
 *
 * Built from the audit page's demo (free-audit/demo): same website, marks,
 * cursor, timers and measuring. Words and scores: `audit.example` in
 * content/home.ts. Plays only on screen, holds under the pointer, has a pause,
 * and doesn't start with reduced motion. Screen readers get it as a list.
 */
export function AuditScene() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const measure = useDemoTargets(stage);
  const { index, stopped, play, pause, hold, setVisible } = useDemoPlayer(DURATIONS);
  const { check, fixed } = STATES[index];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "-20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [setVisible]);

  /** A fix stays in place while the audit moves on. */
  const done = (part: string) => index > 2 * c.checks.findIndex((k) => k.part === part);

  const { part } = c.checks[check];
  const scroll = measure ? scrollTo(boxOf(part, false, measure), measure) : 0;
  const mark = measure && markAround(boxOf(part, fixed, measure), scroll, measure);

  return (
    <div
      ref={root}
      role="group"
      aria-label={c.name}
      className={cn("w-full max-w-[36rem]", css.demo)}
      onPointerEnter={(e) => e.pointerType === "mouse" && hold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hold(false)}
    >
      <ol className="sr-only">
        {c.checks.map((k) => (
          <li key={k.name}>
            {k.name}: {k.score[0]} out of {c.outOf}, {k.issues}. {k.findings.map((f) => f.text).join(", ")}. Once
            fixed, {k.score[1]}: {k.findings.map((f) => f.fix).join(", ")}.
          </li>
        ))}
      </ol>

      {/* The browser window */}
      <Glass rim className="p-1.5 pt-0">
        <div className="flex h-9 items-center justify-between">
          <span aria-hidden className="flex w-9 gap-1 pl-2.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-1.5 w-1.5 rounded-full bg-light-text/25" />
            ))}
          </span>
          <span aria-hidden className={cn(label, glassMuted)}>
            {c.window}
          </span>
          <button
            type="button"
            onClick={stopped ? play : pause}
            aria-label={stopped ? c.controls.play : c.controls.pause}
            className="relative flex h-9 w-9 items-center justify-center rounded-btn text-light-text/75 transition after:absolute after:-inset-1 hover:text-light-text"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
              {stopped ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
            </svg>
          </button>
        </div>
        {/* The website is drawn larger and scaled down, so it keeps a desktop
            layout in a small window. On phones it is its own phone layout. */}
        <div
          ref={stage}
          className="relative aspect-square overflow-hidden rounded-btn bg-white [--scale:1] sm:aspect-[8/5] sm:[--scale:.725] lg:max-xl:[--scale:.6]"
        >
          <div className="@container absolute left-0 top-0 h-full w-[calc(100%/var(--scale))] origin-top-left scale-(--scale)">
            <DemoSite
              done={{ headline: done("headline"), menu: done("button"), reviews: done("button") }}
              priced={done("services")}
              photo={part !== "photo" ? undefined : fixed ? "fast" : "slow"}
              scroll={measure ? scroll / measure.page.scale : 0}
            />
          </div>
          {measure && mark ? (
            <>
              <Markup mark={mark} measure={measure} />
              <Cursor at={cursorFor(mark, measure, ...(CURSOR[part] ?? []))} shown />
            </>
          ) : null}
        </div>
      </Glass>

      <Report index={index} />
    </div>
  );
}

/** A part's box, before or after its fix. Parts that keep their size have one box. */
function boxOf(part: string, fixed: boolean, m: DemoMeasure): Box {
  return m.boxes[`${part}-${fixed ? "fix" : "problem"}`] ?? m.boxes[part];
}

/** Only as far as it takes to bring the part to the middle of the window. */
function scrollTo(box: Box, m: DemoMeasure): number {
  if (box.y + box.h < m.stage.h - 24) return 0;
  return Math.min(Math.max(0, box.y + box.h / 2 - m.stage.h / 2), m.page.h - m.stage.h);
}

/** The report: the score is the solid part, the findings sit on the glass. */
function Report({ index }: { index: number }) {
  const { check, fixed } = STATES[index];
  const value = c.checks[check].score[fixed ? 1 : 0];
  const shown = useCount(value);

  return (
    <div aria-hidden className="@container mt-3">
      <Glass
        rim
        className="type-card grid p-1.5 text-light-text @md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @md:items-stretch"
      >
        <div className={cn("flex flex-col justify-between p-4", glassSolid)}>
          <p className={cn(label, "text-light-muted")}>{c.label}</p>
          {/* Beside the number on a narrow card, under it on a wide one */}
          <div className="mt-2 flex items-end gap-5 @md:block">
            <p className="font-display text-[3.5rem] font-medium leading-none tracking-tight">
              {shown}
              <span className="text-h3 text-light-muted">/{c.outOf}</span>
            </p>
            <div className="flex min-w-0 flex-1 flex-col gap-2.5 pb-1 @md:mt-3 @md:flex-col-reverse @md:pb-0">
              <MorphStack active={check}>
                {c.checks.map((k) => (
                  <p key={k.name} className="whitespace-nowrap text-light-muted">
                    {k.name}
                  </p>
                ))}
              </MorphStack>
              <div className="h-2 overflow-hidden rounded-full bg-light-border">
                <div
                  className={cn("h-full origin-left", css.rise)}
                  style={{ transform: `scaleX(${value / c.outOf})`, background: colourAt(shown) }}
                />
              </div>
            </div>
          </div>
        </div>

        <MorphStack active={index} className="px-4 pb-1 pt-4 @md:pt-3">
          {STATES.map((s, i) => {
            const k = c.checks[s.check];
            return (
              <div key={i}>
                <p
                  className={cn(
                    label,
                    "inline-block whitespace-nowrap rounded-btn bg-white px-2.5 py-1",
                    s.fixed ? "text-positive-ink" : "text-negative-ink",
                  )}
                >
                  {s.fixed ? c.fixed : k.issues}
                </p>
                <ul className="mt-1">
                  {k.findings.map((f, row) => (
                    <li
                      key={f.text}
                      className={cn("flex items-center gap-3 py-2.5 leading-snug", row > 0 && "border-t border-light-text/10")}
                    >
                      <span className="flex w-3.5 shrink-0 justify-center">
                        {s.fixed ? (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-positive-ink" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        ) : (
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
                              f.severity === "high" ? "bg-negative-ink" : "bg-warning-ink",
                            )}
                          />
                        )}
                      </span>
                      {s.fixed ? f.fix : f.text}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </MorphStack>
      </Glass>
    </div>
  );
}
