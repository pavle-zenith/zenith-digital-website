"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditDemo as c, type DemoTarget } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";
import { Cursor } from "./Cursor";
import { DemoSite } from "./DemoSite";
import { Markup } from "./Markup";
import { cursorFor, indexOf, markFor, scrollFor, TARGETS } from "./movement";
import { Score } from "./Score";
import { useDemoPlayer } from "./useDemoPlayer";
import { useDemoTargets } from "./useDemoTargets";
import css from "./demo.module.css";

const DURATIONS = c.states.map((s) => s.ms);
const LAST = c.states.length - 1;

/** A step's first and last state: its problem and its fix. */
const range = (step: number) => ({
  first: c.states.findIndex((s) => s.step === step),
  last: c.states.findLastIndex((s) => s.step === step),
});

/**
 * The example audit: a made-up website, three things fixed on it in place,
 * and a score that climbs with each one. After the third comes the verdict.
 *
 * One ruled object, and one way through it: the tabs. Picking one plays its
 * problem and then its fix, and stops there. The only other control is the
 * pause, which anything that moves by itself has to have. The note and score are white
 * until the verdict, which takes the navy ground; nothing else in the hero
 * does.
 *
 * Content and timings: `auditDemo` in content/free-website-audit.ts. Timers:
 * useDemoPlayer. Measuring: useDemoTargets. Positions: movement.ts. How a
 * problem is singled out: Markup. Speeds and easings: demo.module.css.
 *
 * Screen readers get the whole audit as a list, the drawn website is hidden
 * from them, and a change is announced only when the visitor made it.
 */
export function AuditDemo() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const measure = useDemoTargets(stage);
  const { index, run, running, stopped, show, play, pause, hold, setVisible } = useDemoPlayer(DURATIONS);
  const [announcement, setAnnouncement] = useState("");

  const state = c.states[index];
  const verdict = state.kind === "verdict";
  const done = useMemo(
    () => Object.fromEntries(TARGETS.map((t) => [t, index >= indexOf(t, "fix")])) as Record<DemoTarget, boolean>,
    [index],
  );

  // Plays only while it's on screen, so it starts from the first problem
  // when the visitor reaches it.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "-20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [setVisible]);

  function choose(step: number) {
    const { first, last } = range(step);
    show(first, last);
    // The whole step at once: a listener doesn't wait for the fix to appear.
    setAnnouncement(describe(step));
  }

  function toggle() {
    setAnnouncement("");
    if (stopped) play();
    else pause();
  }

  const mark = measure && markFor(state, measure);
  // For the verdict the cursor stays on the last fix while it fades.
  const pointed = mark ?? (measure && markFor(c.states[LAST - 1], measure));
  const cursor = measure && pointed && cursorFor(pointed, measure);

  return (
    <div
      ref={root}
      role="group"
      aria-label={c.name}
      className={cn("text-left", css.demo)}
      onPointerEnter={(e) => e.pointerType === "mouse" && hold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hold(false)}
    >
      {/* The whole audit as text, for search and screen readers */}
      <ol className="sr-only">
        {c.steps.map((step, i) => (
          <li key={step.label}>{describe(i)}</li>
        ))}
      </ol>
      <p role="status" className="sr-only">
        {announcement}
      </p>

      {/* The homepage's soft glass rim, here around a solid window */}
      <div className="overflow-hidden rounded-card border-4 border-white/45 bg-light-bg bg-clip-padding backdrop-blur-xl">
        {/* The tabs, drawn like the before and after section's */}
        <div className="grid grid-cols-4 border-b border-light-border">
          {c.steps.map((step, i) => {
            const on = i === state.step;
            return (
              <button
                key={step.label}
                type="button"
                aria-pressed={on}
                onClick={() => choose(i)}
                className={cn(
                  "relative min-h-12 border-l border-light-border px-1 py-3.5 text-center font-display text-label font-medium tracking-normal whitespace-nowrap transition first:border-l-0 focus-visible:-outline-offset-2 sm:text-body md:py-5",
                  on
                    ? "bg-light-surface text-light-text"
                    : "bg-light-bg text-light-muted hover:bg-light-surface/60 hover:text-light-text",
                )}
              >
                <span className="md:hidden">{step.short}</span>
                <span className="hidden md:inline">{step.label}</span>
                {/* Not on the verdict: its navy box starts right under the tab */}
                {on && !verdict ? <TabLine index={index} run={run} running={running} stopped={stopped} /> : null}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_400px]">
          {/* The website. A container, so the drawn page answers to the
              window's width rather than the screen's. */}
          <div className="@container flex flex-col lg:border-r lg:border-light-border">
            {/* What the marks and the cursor are measured against */}
            <div ref={stage} className="relative aspect-[4/5] grow sm:aspect-[10/7] xl:aspect-[13/8]">
              <div className="absolute inset-0 overflow-hidden">
                <DemoSite done={done} scroll={measure ? scrollFor(state, measure) : 0} />
              </div>
              {measure ? <Markup mark={mark} measure={measure} /> : null}
              {cursor ? <Cursor at={cursor} shown={!verdict} /> : null}
            </div>
          </div>

          {/* The note, and the score under it */}
          <div
            className={cn(
              "flex flex-col border-t transition-colors duration-500 lg:border-t-0",
              verdict ? "border-bg bg-bg text-text" : "border-light-border bg-light-bg text-light-text",
            )}
          >
            {/* Every state's text in one grid cell: the note is always as
                tall as its longest state, so it never changes height. */}
            <div className="type-card relative grid grow p-5 sm:p-8 lg:p-6 xl:p-8">
              {c.states.map((s, i) => {
                const on = i === index;
                const muted = verdict ? "text-text-muted" : "text-light-muted";
                return (
                  <div
                    key={i}
                    aria-hidden={!on || undefined}
                    className={cn(
                      "col-start-1 row-start-1 transition-opacity duration-300",
                      on ? "opacity-100" : "invisible opacity-0",
                    )}
                  >
                    <p className={cn("font-mono text-label uppercase track-label", muted)}>{s.label}</p>
                    <p className="mt-2 sm:mt-3 font-display text-h3 font-medium tracking-tight">{keepLast(s.title)}</p>
                    <p className={cn("mt-1.5 text-body sm:mt-3", muted)}>{keepLast(s.text)}</p>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={toggle}
                aria-label={stopped ? c.controls.play : c.controls.pause}
                className={cn(
                  "absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-btn transition sm:right-4.5 sm:top-4.5 lg:right-2.5 lg:top-2.5 xl:right-4.5 xl:top-4.5",
                  verdict ? "text-text-muted hover:text-text" : "text-light-muted hover:text-light-text",
                )}
              >
                <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  {stopped ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
                </svg>
              </button>
            </div>
            <Score values={state.score} dark={verdict} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** One step in words: its problem, its fix and the scores it reaches. */
function describe(step: number): string {
  const states = c.states.filter((s) => s.step === step);
  const words = states.map((s) => `${s.label}: ${s.title}. ${s.text}`);
  const { score } = states[states.length - 1];
  const lines = c.score.lines.map((l) => `${l.label.toLowerCase()} ${score[l.key]}`).join(", ");
  return `${c.steps[step].label}. ${words.join(" ")} ${c.score.label}, ${c.score.scale.toLowerCase()}: ${lines}.`;
}

/** The line under the current tab, filling while its states play. */
function TabLine({ index, run, running, stopped }: { index: number; run: number; running: boolean; stopped: boolean }) {
  const line = "absolute inset-x-0 bottom-0 h-0.5 bg-accent";
  if (stopped) return <span aria-hidden className={line} />;

  // This state's share of its step, by time.
  const { step, ms } = c.states[index];
  const total = c.states.reduce((sum, s) => (s.step === step ? sum + s.ms : sum), 0);
  const before = c.states.reduce((sum, s, i) => (s.step === step && i < index ? sum + s.ms : sum), 0);
  return (
    <span
      key={run}
      aria-hidden
      className={cn(line, css.fill)}
      style={
        {
          "--from": before / total,
          "--to": (before + ms) / total,
          animationDuration: `${ms}ms`,
          animationPlayState: running ? "running" : "paused",
        } as CSSProperties
      }
    />
  );
}
