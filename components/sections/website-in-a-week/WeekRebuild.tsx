"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Section } from "@/components/ui/Section";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.days;

/**
 * The replay, one entry per moment: which day it is, how long it lasts, and
 * whether the window has scrolled down to the foot of the page.
 */
const STEPS = [
  { day: 1, ms: 1100 }, // 0 an empty page, in outline
  { day: 1, ms: 1500 }, // 1 the first words
  { day: 1, ms: 1500 }, // 2 the rest of the words
  { day: 2, ms: 1500 }, // 3 the colours, from the top
  { day: 2, ms: 1300 }, // 4 and all the way down
  { day: 3, ms: 1700 }, // 5 the big graphic
  { day: 3, ms: 1100 }, // 6 the client logos
  { day: 3, ms: 1500, down: true }, // 7 down the page
  { day: 4, ms: 1300, down: true }, // 8 the first three projects
  { day: 5, ms: 1500, down: true }, // 9 the other three
  { day: 6, ms: 2000 }, // 10 back up, and the phone
  { day: 7, ms: 0 }, // 11 live
] satisfies { day: number; ms: number; down?: boolean }[];
const LAST = STEPS.length - 1;
/** Where each of the three phases starts. */
const STARTS = [0, 5, 10];
const phaseOf = (step: number) => STARTS.findLastIndex((s) => step >= s);

/** The part of the page that's rebuilt, in the screenshot's own pixels. */
const PAGE = { w: 1440, h: 2720 };

/**
 * A real website of ours, rebuilt in front of you (owner, 30 Dec 2026: "an actual
 * zenith made website reconstructed in real time", in three phases, in a square of
 * its own as tall as the section).
 *
 * It's Techtonnik's homepage, made of its own pixels: `plain` is the real page with
 * its graphics taken out, shown first as words on paper (inverted) and then in its
 * colours, and the pieces of `page` land on top of it. Theirs is the one to use:
 * its refresh and move did take a week. Never claim more about it than that: the
 * three phases say how we build yours, not what happened there.
 *
 * It plays once when it's reached, and can be paused, replayed, or started from
 * any phase. Without motion or JavaScript the finished website stands there.
 */
export function WeekRebuild({ data: c }: { data: Data }) {
  const [step, setStep] = useState(LAST);
  const [playing, setPlaying] = useState(false);
  /** While jumping back, nothing may animate: the page would un-build itself. */
  const [cut, setCut] = useState(false);
  const [near, setNear] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const seen = useRef(false);

  const playFrom = useCallback((start: number) => {
    seen.current = true;
    setCut(true);
    setStep(start);
    requestAnimationFrame(() => requestAnimationFrame(() => setCut(false)));
    setPlaying(true);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const close = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        close.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    close.observe(el);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = new IntersectionObserver(
      ([entry]) => {
        if (still || seen.current || !entry.isIntersecting) return;
        start.disconnect();
        playFrom(0);
      },
      { threshold: 0.4 },
    );
    start.observe(el);
    return () => {
      close.disconnect();
      start.disconnect();
    };
  }, [playFrom]);

  useEffect(() => {
    if (!playing) return;
    if (step === LAST) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep(step + 1), STEPS[step].ms);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const pick = (phase: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep((STARTS[phase + 1] ?? STEPS.length) - 1);
      return;
    }
    playFrom(STARTS[phase]);
  };

  const phase = phaseOf(step);
  const done = step === LAST;

  return (
    <Section tone="light" className="overflow-clip" frameClassName="!py-0">
      <div className="grid lg:min-h-[54rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col justify-between gap-8 pt-16 pb-8 max-lg:contents md:pt-24 lg:gap-12 lg:py-20 lg:pr-10 xl:pr-14">
          <div className="max-lg:pt-16 md:max-lg:pt-24">
            <h2 className="font-display text-statement font-medium tracking-tight">
              {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
            </h2>
            <p className="mt-3 text-body-lg text-light-muted md:mt-4">{keepLast(c.line)}</p>
          </div>

          <ol className="flex flex-col max-lg:order-3 max-lg:pt-6">
            {c.phases.map((p, i) => {
              const here = i === phase;
              return (
                <li key={p.title}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={here ? "step" : undefined}
                    className={cn("group block w-full py-5 text-left transition-opacity duration-500 focus-visible:-outline-offset-2 lg:py-6", !here && !done && "opacity-70 hover:opacity-100")}
                  >
                    <span aria-hidden className="block h-1 overflow-hidden rounded-[2px] bg-light-border">
                      <Bar phase={i} step={step} cut={cut} playing={playing} />
                    </span>
                    <span className="mt-4 block text-[0.875rem] text-light-muted">{p.days}</span>
                    <span className="mt-1 block font-display text-h3 leading-tight font-medium tracking-tight">{p.title}</span>
                    <span className="mt-2 block text-body leading-snug text-light-muted">{keepLast(p.body)}</span>
                    <span className="mt-2.5 block text-body leading-snug">
                      <span className="text-light-muted">{c.you} </span>
                      <span className="font-medium">{p.you}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="max-lg:order-4 max-lg:pb-12">
            <Button cta={c.cta} tone="light" />
            <p className="mt-4 text-[0.875rem] leading-snug text-light-muted">{keepLast(c.note)}</p>
          </div>
        </div>

        {/* The square: from the section's top edge to its foot, and out to the side line */}
        <div
          ref={stage}
          className={cn(
            "relative isolate -mx-[clamp(20px,4vw,64px)] mt-8 aspect-[1/1.14] overflow-hidden bg-bg md:max-lg:aspect-[1/.95] max-lg:order-2 lg:mt-0 lg:ml-0 lg:aspect-auto",
            cut && "**:transition-none!",
          )}
        >
          <Image src={c.site.wallpaper} alt="" fill sizes="(min-width: 1440px) 800px, (min-width: 1024px) 56vw, 100vw" className="-z-10 object-cover" />
          <div role="img" aria-label={c.alt}>
            <Browser c={c} step={step} near={near} />
            <Phone c={c} show={step >= 10} />
          </div>

          <div className="absolute inset-x-[6%] bottom-[2.6%] flex items-center justify-between gap-4 text-white lg:bottom-6">
            <p className="text-[0.8125rem] leading-snug md:text-[0.875rem]">
              <Link href={c.site.href} className="tap font-medium underline decoration-white/50 underline-offset-3">
                {c.site.credit}
              </Link>{" "}
              {c.site.fact}
            </p>
            <button
              type="button"
              onClick={() => (done ? playFrom(0) : setPlaying(!playing))}
              aria-label={done ? c.controls.replay : playing ? c.controls.pause : c.controls.play}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-btn bg-white/90 text-light-text transition hover:bg-white"
            >
              {done ? <FeatureIcon name="refresh-cw" className="h-4 w-4" /> : <PlayPause playing={playing} />}
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Fills along with the phase, on the replay's own clock. */
function Bar({ phase, step, cut, playing }: { phase: number; step: number; cut: boolean; playing: boolean }) {
  const from = STARTS[phase];
  const to = STARTS[phase + 1] ?? LAST;
  const total = STEPS.slice(from, to).reduce((sum, s) => sum + s.ms, 0);
  const upTo = Math.min(Math.max(step + (playing ? 1 : 0), from), to);
  const passed = step === LAST ? total : step < from ? 0 : STEPS.slice(from, upTo).reduce((sum, s) => sum + s.ms, 0);
  return (
    <span
      className="block h-full origin-left bg-accent"
      style={{ transform: `scaleX(${passed / total})`, transition: cut || !playing ? "none" : `transform ${STEPS[step].ms}ms linear` }}
    />
  );
}

const pct = (part: number, whole: number) => `${(part / whole) * 100}%`;

type Box = { x: number; y: number; w: number; h: number };
const at = ({ x, y, w, h }: Box): React.CSSProperties => ({
  left: pct(x, PAGE.w),
  top: pct(y, PAGE.h),
  width: pct(w, PAGE.w),
  height: pct(h, PAGE.h),
});

/** One rectangle of a page picture, standing exactly where it stands on the page. */
function Piece({ src, box, className, style }: { src?: string; box: Box; className?: string; style?: React.CSSProperties }) {
  const { x, y, w, h } = box;
  return (
    <span
      className={cn("absolute block", className)}
      style={{
        ...at(box),
        backgroundImage: src ? `url(${src})` : undefined,
        backgroundSize: `${(PAGE.w / w) * 100}% ${(PAGE.h / h) * 100}%`,
        backgroundPosition: `${w === PAGE.w ? 0 : (x / (PAGE.w - w)) * 100}% ${h === PAGE.h ? 0 : (y / (PAGE.h - h)) * 100}%`,
        ...style,
      }}
    />
  );
}

const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });

/** The words, in the order they're written. `at` is the step that writes them, `after` a short wait within it. */
const WORDS: { box: Box; at: number; after: number }[] = [
  { box: box(60, 10, 220, 66), at: 1, after: 0 },
  { box: box(700, 10, 690, 66), at: 1, after: 150 },
  { box: box(60, 320, 770, 78), at: 1, after: 350 },
  { box: box(60, 398, 770, 78), at: 1, after: 600 },
  { box: box(60, 486, 720, 104), at: 1, after: 850 },
  { box: box(60, 604, 420, 66), at: 1, after: 1100 },
  { box: box(390, 1095, 660, 190), at: 2, after: 0 },
  ...[62, 392, 720, 1048].map((x, i) => ({ box: box(x, 1310, 330, 320), at: 2, after: 250 + i * 180 })),
  { box: box(60, 1710, 700, 130), at: 2, after: 900 },
  { box: box(1200, 1740, 190, 80), at: 2, after: 1000 },
  ...[1874, 2294].flatMap((y, row) => [66, 506, 946].map((x, i) => ({ box: box(x, y, 428, 408), at: 2, after: 900 + row * 100 + i * 80 }))),
];

/** Outlines of what goes where, before there are any words. */
const OUTLINES: Box[] = [
  box(72, 22, 190, 40), box(712, 26, 404, 34), box(1148, 20, 220, 44), box(72, 330, 736, 60), box(72, 406, 586, 60), box(72, 496, 676, 88),
  box(72, 614, 176, 46), box(850, 150, 518, 560), box(0, 920, 1440, 80), box(428, 1108, 584, 100), box(410, 1230, 620, 48),
  box(72, 1320, 312, 298), box(400, 1320, 312, 298), box(728, 1320, 312, 298), box(1056, 1320, 312, 298),
];

const TILES = [1880, 2300].flatMap((y) => [72, 512, 952].map((x) => box(x, y, 417, 274)));

function Browser({ c, step, near }: { c: Data; step: number; near: boolean }) {
  const { site } = c;
  const plain = near ? site.plain : undefined;
  const page = near ? site.page : undefined;
  const { day, down }: { day: number; down?: boolean } = STEPS[step];
  const live = step === LAST;

  return (
    <div className="absolute inset-x-[6%] top-[5%] bottom-[17%] flex md:bottom-[13%] flex-col overflow-hidden rounded-[10px] bg-white text-light-text lg:top-[6%] lg:bottom-[11%]">
      <div className="relative z-10 flex h-9 shrink-0 items-center justify-between gap-3 bg-light-surface px-3 text-[0.8125rem] md:h-11 md:px-4 md:text-[0.875rem]">
        <span className="flex min-w-0 items-center gap-2">
          <FeatureIcon name="lock" className="h-3.5 w-3.5 shrink-0 text-light-muted" />
          <span className="truncate">{live ? site.address : c.preview}</span>
        </span>
        <span className={cn("flex shrink-0 items-center gap-1.5 font-medium tabular-nums", live && "text-positive-ink")}>
          {live ? <span className="h-2 w-2 rounded-full bg-current" /> : null}
          {live ? c.live : c.day.replace("{n}", String(day))}
        </span>
      </div>

      <div className="relative min-h-0 grow overflow-hidden [container-type:size]">
        <div
          className="absolute inset-x-0 top-0 transition-transform duration-1000 ease-morph"
          style={{ aspectRatio: `${PAGE.w} / ${PAGE.h}`, transform: down ? "translateY(calc(100cqh - 100%))" : "translateY(0)" }}
        >
          {/* Day 1: outlines, then the words on paper */}
          {OUTLINES.map((o, i) => (
            <span
              key={i}
              className={cn("absolute rounded-[3px] border border-dashed border-light-text/35 bg-light-surface transition-opacity duration-500", step >= 3 && "opacity-0")}
              style={{ ...at(o), animation: step === 0 ? `wf-pop .4s var(--ease-morph) ${i * 45}ms both` : undefined }}
            />
          ))}
          {WORDS.map((w, i) => (
            <Piece
              key={i}
              src={plain}
              box={w.box}
              className="bg-white grayscale invert transition-[clip-path] duration-500 ease-linear"
              style={{ clipPath: step >= w.at ? "inset(0 0 0 0)" : "inset(0 100% 0 0)", transitionDelay: step === w.at ? `${w.after}ms` : "0ms", backgroundColor: "#000" }}
            />
          ))}

          {/* Day 2: its colours run down the page */}
          <Piece
            src={plain}
            box={box(0, 0, PAGE.w, PAGE.h)}
            className="transition-[clip-path] duration-1300 ease-in-out"
            style={{ clipPath: `inset(0 0 ${step >= 4 ? 0 : step === 3 ? 66 : 100}% 0)` }}
          />
          <span
            aria-hidden
            className={cn("absolute inset-x-0 h-[2px] bg-[#00a8f3] transition-[top,opacity] duration-1300 ease-in-out", step === 3 || step === 4 ? "opacity-100" : "opacity-0")}
            style={{ top: step >= 4 ? "100%" : step === 3 ? "34%" : "0%" }}
          />

          {/* Days 3 to 5: the graphic, the logos, the projects */}
          <Piece
            src={page}
            box={box(0, 0, PAGE.w, 919)}
            className="transition-[opacity,clip-path] duration-1300 ease-out"
            style={{ opacity: step >= 5 ? 1 : 0, clipPath: step >= 5 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" }}
          />
          <Piece src={page} box={box(0, 919, PAGE.w, 82)} className="transition-[clip-path] duration-900 ease-morph" style={{ clipPath: step >= 6 ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }} />
          {TILES.map((t, i) => {
            const shown = step >= (i < 3 ? 8 : 9);
            return (
              <Piece
                key={i}
                src={page}
                box={t}
                className="rounded-t-[4px] transition-[opacity,transform] duration-700 ease-morph"
                style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(9%) scale(.94)", transitionDelay: shown ? `${(i % 3) * 220}ms` : "0ms" }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Day 6: the same page on a phone, a real screenshot too. */
function Phone({ c, show }: { c: Data; show: boolean }) {
  return (
    <div
      className={cn(
        "absolute right-[3%] bottom-[15.5%] w-[25%] md:bottom-[9.5%] overflow-hidden rounded-[1.1rem] border-4 border-[#1a2540] bg-bg transition-[opacity,transform] delay-500 duration-1000 ease-morph md:rounded-[1.6rem] md:border-[6px] lg:bottom-[8%]",
        show ? "opacity-100" : "translate-y-1/4 opacity-0",
      )}
      style={{ aspectRatio: "520 / 1080" }}
    >
      <Image src={c.site.phone} alt="" fill sizes="(min-width: 1024px) 200px, 25vw" className="object-cover object-top" />
    </div>
  );
}

const PlayPause = ({ playing }: { playing: boolean }) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
    {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4v16l13-8z" />}
  </svg>
);
