"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.why;

/** How long it stays night the first time it's seen, before the sun comes up by itself. */
const NIGHT_MS = 2600;

/**
 * "Why get a website?" (owner, 30 Dec 2026: "ads convert more, AI learns from
 * it"). Four things you already do, and where each one leads. With a mouse it's
 * two by two with one switch: without a website it's night and they lead nowhere,
 * with one the same mountain is in daylight and they pay off. Below 1024px there's
 * no switch: every card shows both ends (owner, same day).
 *
 * Everything in a card but its scene changes with the switch. The four numbers
 * don't, so they stand in one row under the picture (owner, same day).
 *
 * The four scenes are made up. The four numbers are real and name their source:
 * check them again before changing a word. The night picture is the day one,
 * darkened, so the ridges line up.
 */
export function WhyWebsite({ data: c }: { data: Data }) {
  const [on, setOn] = useState(1);
  const scene = useRef<HTMLDivElement>(null);
  const taken = useRef(false);

  useEffect(() => {
    const el = scene.current;
    // Only the switch turns it to night, and there's no switch below 1024px
    if (!el || !window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || taken.current) return;
        io.disconnect();
        setOn(0);
        timer = setTimeout(() => !taken.current && setOn(1), NIGHT_MS);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <Section tone="light" frameClassName="!pt-16 !pb-0 md:!pt-24">
      <div className="mx-auto max-w-[56rem] text-center">
        <h2 className="font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
        </h2>
        <p className="mt-3 text-body-lg text-balance text-light-muted md:mt-4">{c.line}</p>
      </div>

      <div ref={scene} className="frame-bleed relative isolate mt-8 overflow-hidden px-[clamp(20px,4vw,64px)] py-8 md:mt-12 md:py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-bg">
          <Image src={c.day} alt="" fill sizes="(max-width: 767px) 300vw, 1728px" className="object-cover object-[70%_40%]" />
          <Image
            src={c.night}
            alt=""
            fill
            sizes="1728px"
            className={cn("object-cover object-[70%_40%] transition-opacity duration-1000 ease-out max-lg:hidden", on === 1 && "opacity-0")}
          />
        </div>

        <div className="flex justify-center max-lg:hidden">
          <div role="group" aria-label={c.heading[0]} className="relative isolate inline-flex gap-1.5 rounded-card bg-white p-1.5">
            <TabMarker active={on} />
            {c.states.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={i === on}
                data-tab-on={i === on || undefined}
                onClick={() => {
                  taken.current = true;
                  setOn(i);
                }}
                className={cn(
                  "min-h-12 rounded-btn px-6 text-body-lg font-medium",
                  i === on ? TAB_ON : cn(TAB_OFF, "text-light-muted hover:text-light-text"),
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ul className="max-md:swipe-row gap-3 max-md:*:!basis-[min(20.5rem,100vw-3.5rem)] md:grid md:grid-cols-2 md:gap-4 lg:mt-6">
          {c.items.map((item) => (
            <li
              key={item.when}
              className="flex flex-col rounded-card border-3 border-white/40 bg-white bg-clip-padding text-light-text lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)]"
            >
              <Before kind={item.kind as Kind} text={item.example} photo={c.photo} />
              <div className="flex grow flex-col p-5 pt-4 max-md:pr-3 lg:justify-center lg:p-5 xl:px-6">
                <h3 className="font-display text-h3 leading-tight font-medium tracking-tight">{keepLast(item.when)}</h3>
                <ul className="mt-4 grid gap-3.5 lg:mt-3">
                  {[item.without, item.with].map((end, i) => (
                    <li
                      key={end.title}
                      className={cn(
                        "flex gap-3 leading-snug lg:[grid-area:1/1] lg:transition-[opacity,visibility]",
                        i === on ? "lg:delay-75 lg:duration-300" : "lg:invisible lg:opacity-0 lg:duration-150",
                      )}
                    >
                      <span aria-hidden className={cn("mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full text-white", i ? "bg-positive-ink" : "bg-negative-ink")}>
                        {i ? <FeatureIcon name="check" className="h-3 w-3" /> : <Cross />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.875rem] text-light-muted lg:hidden">{c.states[i]}</span>
                        <span className="block font-medium max-lg:mt-0.5 xl:text-body-lg xl:leading-snug">{keepLast(end.title)}</span>
                        <span className="mt-1 block text-light-muted max-lg:hidden">{keepLast(end.text)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Out of the cards because the tabs don't change them (owner, 30 Dec 2026) */}
      <ul className="max-md:divide-y max-md:divide-light-border max-md:py-3 md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-10 md:py-12 lg:grid-cols-4">
        {c.stats.map((stat) => (
          <li key={stat.value} className="max-md:grid max-md:grid-cols-[5.5rem_minmax(0,1fr)] max-md:gap-x-4 max-md:py-5 md:pr-6">
            <p className="font-display text-[1.75rem] leading-none font-medium tracking-tight md:text-[2.5rem]">{stat.value}</p>
            <div className="md:mt-3">
              <p className="leading-snug text-pretty">{stat.text}</p>
              <a
                href={stat.href}
                {...(stat.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="tap mt-2 inline-block text-[0.8125rem] leading-snug text-light-muted underline decoration-light-text/25 underline-offset-3 transition hover:text-light-text"
              >
                {keepLast(stat.by)}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const Cross = () => (
  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

type Kind = "ad" | "ai" | "friend" | "review";

/** What sets it off, the same with and without a website: along the top of the card, or down its left side. */
function Before({ kind, text, photo }: { kind: Kind; text: string; photo: string }) {
  const box = "relative m-1.5 mb-0 flex min-h-32 flex-col justify-center overflow-hidden rounded-[11px] bg-light-surface p-4 leading-snug xl:min-h-36 lg:mr-0 lg:mb-1.5";

  if (kind === "ad") {
    return (
      <div className={cn(box, "justify-end! p-2!")}>
        <Image src={photo} alt="" fill sizes="(min-width: 1024px) 224px, 360px" className="object-cover object-[50%_60%]" />
        <span className="relative rounded-btn bg-white px-3 py-2 text-[0.875rem] font-medium text-balance">{text}</span>
      </div>
    );
  }
  if (kind === "review") {
    return (
      <div className={cn(box, "gap-3")}>
        <span aria-hidden className="flex gap-1.5 text-accent lg:max-xl:gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 24 24" className="h-7 w-7 fill-current lg:max-xl:h-6 lg:max-xl:w-6">
              <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z" />
            </svg>
          ))}
        </span>
        <span className="font-medium xl:text-body-lg">{text}</span>
      </div>
    );
  }
  return (
    <div className={box}>
      <span
        className={cn(
          "max-w-[17rem] rounded-card px-3.5 py-2.5 text-balance",
          kind === "ai" ? "self-end rounded-br-[2px] bg-accent text-accent-ink" : "self-start rounded-bl-[2px] border border-light-border bg-white",
        )}
      >
        {text}
      </span>
    </div>
  );
}
