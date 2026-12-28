"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassRim } from "@/components/sections/free-audit/ShowcaseCard";
import { Button } from "@/components/ui/Button";
import { MorphStack } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import { processSection } from "@/content/home";
import type { CtaLink } from "@/lib/types";
import { cn } from "@/lib/utils";

type ProcessData = {
  name: string;
  heading: string;
  /** Optional: a page that must not route to a sales step passes none. */
  cta?: CtaLink;
  /** `of` finishes the count after a step's own name: "Step 2" + "of 5". */
  labels: { prev: string; next: string; of: string };
  /** Five, one per camp. */
  steps: { step: string; label: string; heading: string; points: string[] }[];
};

const STEP_MS = 4500;

/** How far a swipe must go, in pixels, to change the step. */
const SWIPE = 40;

/** Everything on the mountain moves together: mist, path and camera. */
const CLIMB = "duration-[1200ms] ease-morph";

/*
 * Traced off /home/sprint-ridge.webp, so a new picture needs new numbers. The
 * mountain fills the bottom 2100 x 900 of it; above that is sky, for the card.
 */
const RIDGE =
  "0,702 12,710 14,706 34,704 56,690 84,688 100,692 132,682 186,690 236,710 288,714 306,702 328,702 366,682 388,682 398,674 404,676 412,672 418,660 436,654 460,634 516,610 560,608 582,588 602,586 604,580 616,576 738,556 800,518 820,496 838,492 844,486 904,474 954,478 966,470 1000,468 1036,456 1042,440 1066,430 1068,420 1078,410 1150,376 1178,348 1234,334 1284,336 1292,342 1304,342 1316,334 1344,332 1352,322 1370,324 1388,308 1436,288 1446,278 1466,276 1490,264 1510,242 1546,232 1552,224 1564,220 1596,182 1614,176 1650,152";

/**
 * One camp per step, on that line, in % of the mountain. The last is the
 * summit. `pan` is how far the camera has moved by then, 0 to 1: enough that
 * on a phone the camps on either side keep their whole name on screen.
 */
const CAMPS = [
  { x: 9, y: 76.7, pan: 0 },
  { x: 27.5, y: 65.7, pan: 0.05 },
  { x: 41.5, y: 53.6, pan: 0.46 },
  { x: 59, y: 37.1, pan: 0.76 },
  { x: 78.6, y: 16.9, pan: 1 },
];

/**
 * The process as a climb (owner, 28 Dec 2026: "arrows that move the process
 * steps and each new step reveals a part of the mountain until the summit").
 * Mist covers the ridge ahead. Each step pushes it back as far as that step's
 * camp, the path behind turns solid, and the flag goes up on the last one.
 *
 * It climbs once by itself while on screen and stays at the summit; anyone
 * who uses an arrow, a camp or a swipe takes over for good. Every step's text
 * is in the HTML throughout, for search and answer engines.
 */
export function Process({
  data = processSection,
  id,
  className,
}: {
  /** Defaults to the homepage's process, so / and /services share it. */
  data?: ProcessData;
  id?: string;
  className?: string;
} = {}) {
  const { steps, labels } = data;
  const last = steps.length - 1;
  const [active, setActive] = useState(0);
  const [taken, setTaken] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const swipeFrom = useRef<number | null>(null);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (taken || held || !onScreen || active === last) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive(active + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, held, last, onScreen, taken]);

  const go = (i: number) => {
    setTaken(true);
    setActive((i + steps.length) % steps.length);
  };

  // A named process shows its name once: in the heading, or as a label over it.
  const showName = !data.heading.includes(data.name);
  const camp = CAMPS[active];

  // The mist image is 1.4 mountains wide and thickens from its left edge.
  const mist = active === last ? 72 : Math.max(camp.x - 3, 3) / 1.4;

  return (
    <Section id={id} tone="light" className={className} frameClassName="!pb-0 !pt-14 md:!pt-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-8">
        <div className="max-w-3xl">
          {showName ? (
            <p className="mb-4 font-mono text-label uppercase track-label text-light-muted">{data.name}</p>
          ) : null}
          <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">{data.heading}</h2>
        </div>
        {data.cta ? <Button cta={data.cta} tone="light" className="w-full shrink-0 sm:w-auto" /> : null}
      </div>

      <div
        ref={panel}
        role="group"
        aria-label={data.name}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") swipeFrom.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const by = swipeFrom.current === null ? 0 : e.clientX - swipeFrom.current;
          swipeFrom.current = null;
          if (Math.abs(by) > SWIPE) go(active + (by < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (swipeFrom.current = null)}
        className="frame-bleed @container relative isolate mt-8 touch-pan-y overflow-hidden bg-light-surface md:mt-12"
      >
        {/* The mountain. On phones it is wider than the screen and follows the climb. */}
        <div
          className={cn(
            "absolute bottom-0 left-0 -z-10 aspect-[2100/1900] w-[max(104cqw,690px)] transition-transform",
            CLIMB,
          )}
          style={{ transform: `translateX(calc(${camp.pan} * (100cqw - 100%)))` }}
        >
          <Image
            src="/home/sprint-ridge.webp"
            alt=""
            fill
            sizes="(max-width: 650px) 690px, (min-width: 1440px) 1500px, 104vw"
            draggable={false}
            className="object-cover"
          />
          {/* Two sheets of mist; the thinner one trails behind. */}
          {[
            { by: mist, look: CLIMB },
            { by: Math.min(mist + 5, 77), look: "opacity-40 duration-[1900ms] ease-morph" },
          ].map(({ by, look }, i) => (
            <div
              key={i}
              aria-hidden
              className={cn("absolute inset-y-0 left-0 w-[140%] transition-transform", look)}
              style={{ transform: `translateX(${by}%)` }}
            >
              <Image src="/home/sprint-mist.webp" alt="" fill sizes="960px" draggable={false} />
            </div>
          ))}

          <div className="absolute inset-x-0 bottom-0 aspect-[2100/900]">
            <Path className="[stroke-dasharray:0.1_8] text-light-text/50" />
            <div
              aria-hidden
              className={cn("absolute inset-0 transition-[clip-path]", CLIMB)}
              style={{ clipPath: `inset(-10px ${100 - camp.x}% -10px 0)` }}
            >
              <Path className="text-white/70" width={7} />
              <Path className="text-accent" />
            </div>

            {steps.map((s, i) => (
              <Camp
                key={s.label}
                name={s.label}
                at={CAMPS[i]}
                state={i === active ? "here" : i < active ? "done" : "ahead"}
                summit={i === last}
                far={Math.abs(i - active) > 1}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>

        {/* Below xl the card stands over the mountain, which needs the room under it; from xl it is in the sky beside it. */}
        <div className="pointer-events-none px-3 pb-[max(330px,calc(38vw+90px))] pt-3 sm:px-[clamp(20px,4vw,64px)] sm:pt-6 xl:h-[650px] xl:pb-0 xl:pt-10">
          <div className={cn("type-card pointer-events-auto w-full p-4 text-light-text sm:p-6 xl:w-[25rem]", glassRim)}>
            <div className="flex items-center justify-between gap-4">
              <MorphStack active={active} className="min-w-0">
                {steps.map((s) => (
                  <p key={s.label} className="text-[0.875rem] leading-snug text-light-text/75">
                    {s.step} {labels.of}
                    <span className="block text-body font-medium leading-snug text-light-text">{s.label}</span>
                  </p>
                ))}
              </MorphStack>
              <div className="flex shrink-0 gap-2">
                <Arrow label={labels.prev} onClick={() => go(active - 1)} back />
                <Arrow label={labels.next} onClick={() => go(active + 1)} />
              </div>
            </div>
            <MorphStack active={active} className="mt-4 border-t border-light-text/10 pt-4 sm:mt-5 sm:pt-5">
              {steps.map((s) => (
                <div key={s.label} className="sm:max-xl:grid sm:max-xl:grid-cols-2 sm:max-xl:gap-8">
                  <h3 className="font-display text-h3 font-medium leading-tight tracking-tight text-balance">{s.heading}</h3>
                  <ul className="mt-3 flex flex-col gap-1.5 sm:max-xl:mt-0 xl:mt-4">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-body leading-normal text-light-text/75">
                        <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {keepLast(p)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </MorphStack>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {taken ? `${steps[active].step} ${labels.of}: ${steps[active].label}` : ""}
        </p>
      </div>
    </Section>
  );
}

function Path({ className, width = 2.5 }: { className?: string; width?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 2100 900" className={cn("absolute inset-0 h-full w-full overflow-visible", className)}>
      <polyline
        points={RIDGE}
        fill="none"
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const CHIP = {
  here: "bg-accent text-accent-ink",
  done: "bg-white text-light-text",
  ahead: "bg-white/70 text-light-muted",
};

/** A step's name standing on the ridge. The last is a flag, raised on arrival. */
function Camp({
  name,
  at,
  state,
  summit,
  far,
  onClick,
}: {
  name: string;
  at: { x: number; y: number };
  state: keyof typeof CHIP;
  summit: boolean;
  /** Not next to the open one. On a phone these are at the edge, or past it. */
  far: boolean;
  onClick: () => void;
}) {
  const here = state === "here";
  const chip = cn(
    "relative block whitespace-nowrap px-2 py-1 text-[0.8125rem] font-medium leading-tight sm:px-2.5 sm:py-1.5 lg:text-[0.875rem]",
    "transition-[color,background-color,transform] group-hover:bg-white group-hover:text-light-text",
    here && "group-hover:!bg-accent group-hover:!text-accent-ink",
    CLIMB,
    CHIP[state],
  );
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={here ? "step" : undefined}
      style={{ left: `${at.x}%`, top: `${at.y}%` }}
      className={cn(
        "group absolute flex -translate-y-full flex-col transition-[opacity,visibility] duration-500",
        far && "max-sm:invisible max-sm:opacity-0",
        summit ? "h-[4.25rem] justify-end pl-0.5" : "-translate-x-1/2 items-center pb-4",
        here && "z-10",
      )}
    >
      {summit ? (
        <>
          <span
            aria-hidden
            className={cn(
              "absolute bottom-0 left-0 h-full w-0.5 origin-bottom bg-accent transition-transform",
              CLIMB,
              here ? "scale-y-100" : "scale-y-[0.6]",
            )}
          />
          <span className={cn(chip, "rounded-r-[6px]", here ? "-translate-y-[2.4rem]" : "-translate-y-3")}>{name}</span>
        </>
      ) : (
        <>
          <span className={cn(chip, "rounded-[6px]")}>{name}</span>
          <span aria-hidden className="absolute bottom-0 h-4 w-0.5 bg-accent/60" />
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-[5px] h-2.5 w-2.5 rounded-full border-2 transition-colors",
              CLIMB,
              state === "ahead" ? "border-accent/50 bg-white" : "border-white bg-accent",
            )}
          />
        </>
      )}
    </button>
  );
}

function Arrow({ label, onClick, back = false }: { label: string; onClick: () => void; back?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-light-text/15 bg-white text-light-text transition hover:bg-light-surface"
    >
      <svg
        viewBox="0 0 24 24"
        className={cn("h-4 w-4", back && "rotate-180")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
      </svg>
    </button>
  );
}
