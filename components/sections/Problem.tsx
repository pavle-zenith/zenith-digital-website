"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { MorphIcon, MorphStack, TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Glass, glassMuted, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { cn } from "@/lib/utils";
import { whyZenith } from "@/content/home";

type Tab = (typeof whyZenith.tabs)[number];

/**
 * "Why Zenith Digital": the heading in two tones, then three tabs, one per
 * stage of a project (owner's reference, 28 Dec 2026). Each has a mountain on
 * the left with a small project screen on glass, and two reasons on the right
 * as cards of equal height. The photo dissolves; the screen and the cards stay
 * put and only their contents change. All six reasons are in the HTML.
 *
 * No call to action (owner, 11 Dec 2026): the section ends on the cards.
 */
export function Problem() {
  const [active, setActive] = useState(0);
  const tabs = whyZenith.tabs;
  const row = useRef<HTMLDivElement>(null);
  const id = useId();

  // One tab stop; the arrow keys, Home and End move between tabs.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    row.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <div className="text-center">
        <Eyebrow>{whyZenith.eyebrow}</Eyebrow>
        <h2 className="mx-auto max-w-4xl font-display text-statement font-medium leading-[1.1] tracking-tight text-balance max-sm:text-h2 max-sm:leading-tight">
          {whyZenith.heading} <span className="text-light-muted">{whyZenith.headingMuted}</span>
        </h2>
      </div>

      <div
        ref={row}
        role="tablist"
        aria-label={whyZenith.tabsLabel}
        onKeyDown={onKeyDown}
        className="relative isolate mx-auto mt-8 grid max-w-3xl grid-cols-3 border-b border-light-border md:mt-12"
      >
        <TabMarker line active={active} />
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            data-tab-on={i === active || undefined}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-12 whitespace-nowrap px-1 pb-3.5 pt-3 text-center font-display text-[0.875rem] font-medium transition-colors duration-300 min-[380px]:text-[0.9375rem] sm:text-body-lg",
              i === active ? "text-light-text" : "text-light-muted hover:text-light-text",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:mt-10 lg:grid-cols-2 lg:gap-6">
        <Scene active={active} />
        {/* One panel for all three tabs: the two cards stay where they are
            and only what they say changes. */}
        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${active}`}
          className="grid gap-4 md:max-lg:grid-cols-2 lg:grid-rows-2 lg:gap-6"
        >
          {[0, 1].map((card) => (
            <div
              key={card}
              className="type-card flex flex-col justify-between rounded-card border border-light-border bg-light-surface p-5 sm:p-6 lg:p-8"
            >
              <MorphIcon
                active={active}
                names={tabs.map((tab) => tab.reasons[card].icon)}
                className="h-11 w-11 border border-light-border bg-light-bg text-light-text"
              />
              <MorphStack active={active} className="mt-6 items-end md:mt-10">
                {tabs.map((tab) => (
                  <Reason key={tab.label} reason={tab.reasons[card]} />
                ))}
              </MorphStack>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Reason({ reason }: { reason: Tab["reasons"][number] }) {
  return (
    <>
      <h3 className="font-display text-h3 font-medium leading-snug tracking-tight text-balance">{reason.title}</h3>
      <p className="mt-2 text-body leading-relaxed text-light-muted">{keepLast(reason.body)}</p>
    </>
  );
}

/** The left half: the three photos on top of each other, and one project screen in front. */
function Scene({ active }: { active: number }) {
  return (
    <div
      aria-hidden
      className="relative isolate flex min-h-[27rem] items-center justify-center overflow-hidden rounded-card bg-light-surface p-4 sm:min-h-[32rem] sm:p-8 lg:min-h-[36rem] lg:p-10"
    >
      {whyZenith.tabs.map((tab, i) => (
        <Image
          key={tab.image}
          src={tab.image}
          alt=""
          fill
          sizes="(min-width: 1440px) 650px, (min-width: 1024px) 48vw, 100vw"
          className={cn(
            "-z-10 object-cover transition-opacity duration-500 ease-morph",
            tab.imageClassName,
            i !== active && "opacity-0",
          )}
        />
      ))}

      <Glass rim className="type-card w-full max-w-md p-1.5 text-light-text backdrop-brightness-150">
        <p className={cn("px-4 py-3.5 font-display text-body-lg font-medium sm:px-5", glassSolid)}>
          {whyZenith.screenLabel}
        </p>
        <div className="px-4 pb-2 pt-5 sm:px-5 sm:pt-6">
          <div className="flex items-center gap-3">
            <MorphIcon
              active={active}
              names={whyZenith.tabs.map((tab) => tab.screen.icon)}
              className="h-10 w-10 bg-accent text-accent-ink"
              iconClassName="h-[18px] w-[18px]"
            />
            <MorphStack active={active} className="flex-1">
              {whyZenith.tabs.map((tab) => (
                <p key={tab.label} className="font-display text-h3 font-medium tracking-tight">
                  {keepLast(tab.screen.title)}
                </p>
              ))}
            </MorphStack>
          </div>
          <MorphStack active={active} className="mt-3 sm:mt-4">
            {whyZenith.tabs.map((tab) => (
              <ProjectRows key={tab.label} rows={tab.screen.rows} />
            ))}
          </MorphStack>
        </div>
      </Glass>
    </div>
  );
}

function ProjectRows({ rows }: { rows: Tab["screen"]["rows"] }) {
  return (
    <ul>
      {rows.map((row, i) => (
        <li
          key={row.name}
          className={cn("flex items-center justify-between gap-4 py-3 sm:py-3.5", i > 0 && "border-t border-light-text/10")}
        >
          <span className="min-w-0 leading-snug">
            <span className="block font-medium">{row.name}</span>
            <span className={cn("mt-0.5 block text-[0.875rem]", glassMuted)}>{keepLast(row.note)}</span>
          </span>
          <span
            className={cn(
              "shrink-0 rounded-btn bg-white px-2.5 py-1 font-mono text-label uppercase track-label",
              row.done ? "text-positive-ink" : "text-light-text",
            )}
          >
            {row.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
