"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { CtaChecks } from "@/components/sections/CtaChecks";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassRimNight } from "@/components/sections/free-audit/ShowcaseCard";
import { Section } from "@/components/ui/Section";
import { industries } from "@/content/home";
import { MORPH } from "@/lib/morph";
import { useAutoCycle } from "@/lib/useAutoCycle";
import { cn } from "@/lib/utils";

const COUNT = industries.items.length;

/** How far a swipe must go, in pixels, to change the card. */
const SWIPE = 40;

/** A card's place around the open one: 0 in focus, -1 and 1 beside it, the rest out of sight. */
function placeOf(i: number, active: number) {
  const ahead = (i - active + COUNT) % COUNT;
  return ahead > COUNT / 2 ? ahead - COUNT : ahead;
}

/**
 * "Industries we work with" (owner, 28 Dec 2026, after his reference): the
 * title on the plain section, then a mountain from rail to rail to the
 * section's end. In front of it, one glass-framed picture in focus with its
 * text at the bottom left, and the ones before and after it smaller and faded
 * at the section's edges. It goes round and never ends. It turns by itself
 * while on screen and stops for good once someone picks a card.
 *
 * Every card is in the HTML. The one in focus links to its industry; one at
 * the side comes into focus when clicked. `hrefs` are resolved on the server
 * (app/(site)/page.tsx), one per item in order. `allLink` is passed only once
 * the /industries hub has a route.
 */
export function Industries({
  hrefs,
  allLink,
}: {
  hrefs: string[];
  allLink?: { label: string; href: string };
}) {
  const { active, select, setPaused, stopped } = useAutoCycle(COUNT, 6000);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [seen, setSeen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ from: number; by: number } | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setPaused(held || !onScreen), [held, onScreen, setPaused]);

  const step = (by: 1 | -1) => select((active + by + COUNT) % COUNT);

  // The cards follow a finger, then settle on the nearest. A mouse has the arrows.
  const endSwipe = (settle: boolean) => {
    const by = swipe.current?.by ?? 0;
    swipe.current = null;
    stage.current?.style.removeProperty("--swipe");
    stage.current?.removeAttribute("data-swiping");
    if (settle && Math.abs(by) > SWIPE) step(by < 0 ? 1 : -1);
  };

  return (
    <Section tone="light" frameClassName="!pb-0 !pt-16 md:!pt-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
          {industries.heading}
        </h2>
        <p className="mt-4 text-body-lg font-medium text-balance text-light-muted">{industries.intro}</p>
        {allLink ? (
          <Link
            href={allLink.href}
            className="group tap mt-4 inline-flex items-center gap-1.5 font-display text-body font-medium transition hover:text-accent"
          >
            {allLink.label}{" "}
            <span aria-hidden className="btn-arrow">
              &rarr;
            </span>
          </Link>
        ) : null}
      </div>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={industries.labels.slider}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className="frame-bleed relative isolate mt-8 overflow-hidden bg-night pb-6 pt-12 md:mt-12 md:pb-10 md:pt-20"
      >
        <Image
          src={industries.image}
          alt=""
          fill
          sizes="(max-width: 767px) 260vw, (min-width: 1440px) 1440px, 100vw"
          // Below lg it is taller than the block and pulled up, so the ridges clear the card.
          className="-z-10 object-cover object-[50%_60%] max-lg:!-top-[22%] max-lg:!h-[122%]"
        />
        {/* Calms the rocks behind the progress line */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-night/70 to-transparent" />

        <div
          ref={stage}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") swipe.current = { from: e.clientX, by: 0 };
          }}
          onPointerMove={(e) => {
            if (!swipe.current) return;
            swipe.current.by = e.clientX - swipe.current.from;
            stage.current?.style.setProperty("--swipe", `${swipe.current.by}px`);
            stage.current?.setAttribute("data-swiping", "");
          }}
          onPointerUp={() => endSwipe(true)}
          onPointerCancel={() => endSwipe(false)}
          className="group/stage grid touch-pan-y justify-center [--gap:12px] sm:[--gap:24px] lg:[--gap:40px]"
        >
          {industries.items.map((it, i) => {
            const place = placeOf(i, active);
            const on = place === 0;
            const near = Math.abs(place) <= 1;
            return (
              <div
                key={it.name}
                aria-hidden={!on}
                className={cn(
                  "col-start-1 row-start-1 w-[min(80vw,46rem)] p-1.5 sm:p-2",
                  glassRimNight,
                  "transition-[transform,opacity,visibility] group-data-swiping/stage:transition-none",
                  MORPH,
                  on ? "z-10" : near ? "opacity-55" : "invisible opacity-0",
                )}
                // 95% of a card plus the gap: half of the one in focus, and half of one at nine tenths.
                style={{
                  transform: `translateX(calc(${place} * (95% + var(--gap)) + var(--swipe, 0px))) scale(${on ? 1 : 0.9})`,
                }}
              >
                <Link
                  href={hrefs[i]}
                  draggable={false}
                  tabIndex={on ? undefined : -1}
                  // Off the page transition, which would open the page before our click runs.
                  data-no-transition={on ? undefined : ""}
                  onClick={(e) => {
                    if (on) return;
                    e.preventDefault();
                    select(i);
                  }}
                  className="group tone-dark relative block aspect-[3/4] overflow-hidden rounded-btn bg-night text-white focus-visible:outline-white focus-visible:-outline-offset-4 sm:aspect-[3/2]"
                >
                  <Image
                    src={it.image}
                    alt=""
                    fill
                    sizes="(max-width: 919px) 80vw, 736px"
                    // The next ones in, fetched before they're needed.
                    loading={seen && Math.abs(place) === 2 ? "eager" : undefined}
                    draggable={false}
                    className={cn("object-cover", it.imageClassName)}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-night via-night/80 via-60% to-night/10 lg:bg-linear-to-tr lg:via-night/85 lg:via-45% lg:to-80%"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                    <h3 className="font-display text-h3 font-medium leading-tight tracking-tight sm:text-[1.75rem]">
                      {it.name}{" "}
                      <span aria-hidden className={cn("btn-arrow transition-opacity duration-300", !on && "opacity-0")}>
                        &rarr;
                      </span>
                    </h3>
                    {/* Folds away at the sides, where the edge would cut the lines. */}
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity]",
                        MORPH,
                        on ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-md pt-2 text-body font-medium leading-snug">{keepLast(it.blurb)}</p>
                        <CtaChecks dark checks={it.usps} className="flex-col !items-start !gap-2 pt-4 sm:pt-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Where you are, and the two arrows */}
        <div className="mt-6 flex items-center gap-6 px-[clamp(20px,4vw,64px)] md:mt-10 md:gap-10">
          <div aria-hidden className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
            <div
              className={cn("h-full rounded-full bg-white transition-transform", MORPH)}
              style={{ width: `${100 / COUNT}%`, transform: `translateX(${active * 100}%)` }}
            />
          </div>
          <div className="flex gap-2">
            <SlideButton label={industries.labels.prev} onClick={() => step(-1)} path="M19 12H5m0 0l6-6m-6 6l6 6" />
            <SlideButton label={industries.labels.next} onClick={() => step(1)} path="M5 12h14m0 0l-6-6m6 6l-6 6" />
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {stopped ? `${industries.items[active].name}, ${active + 1} / ${COUNT}` : ""}
        </p>
      </div>
    </Section>
  );
}

function SlideButton({ label, onClick, path }: { label: string; onClick: () => void; path: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-white text-light-text transition hover:bg-white/90"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d={path} />
      </svg>
    </button>
  );
}
