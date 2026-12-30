"use client";

import { Fragment, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { WhoForScene } from "@/components/sections/service/who-for-scenes";
import { MorphStack } from "@/components/ui/Morph";
import { MorphList } from "@/components/ui/MorphList";
import { cn } from "@/lib/utils";
import { useAutoCycle } from "@/lib/useAutoCycle";
import type { ServicePageContent, WhoForCard } from "@/content/service-pages";

const CYCLE_MS = 6000;

const DOT: Record<string, string> = {
  bad: "bg-negative",
  warn: "bg-warning",
  good: "bg-positive",
};

/**
 * "Who this is for" — light, the homepage free-audit split. Heading and intro
 * top-left, accordion tabs beneath them (auto-cycling on a timer, pause on
 * hover, click to jump), and a diagnostic card on the right that swaps with the
 * open tab. Named situations rather than benefits, so a reader can self-select
 * in one pass and see their own symptoms spelled out beside the description.
 */
export function ServicePageWhoFor({ data }: { data: ServicePageContent }) {
  const { active: open, select: setOpen, setPaused } = useAutoCycle(data.whoFor.items.length, CYCLE_MS);

  return (
    <Section tone="light" frameClassName="!py-14 md:!py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: heading, intro, accordion tabs */}
        <div
          className="flex flex-col"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <h2 className="max-w-lg font-display text-h2 font-medium leading-tight tracking-tight text-balance">
            {data.whoFor.heading}
          </h2>
          <p className="mt-4 max-w-md text-body-lg font-medium text-light-muted md:mt-5">
            {keepLast(data.whoFor.intro)}
          </p>

          <MorphList items={data.whoFor.items} open={open} onSelect={setOpen} className="mt-10" />
        </div>

        {/* Right: each situation's animated scene where content names one,
            else its static diagnostic card. All of them share one box, so it
            keeps its height from tab to tab; a scene plays from the start
            each time its tab opens. */}
        <div className="flex items-center justify-center rounded-[8px] bg-light-surface p-5 sm:p-8 lg:p-12">
          <MorphStack active={open} className="w-full items-center" panelClassName="flex justify-center">
            {data.whoFor.items.map((item, i) => (
              <Replay key={item.title} on={i === open}>
                {item.anim ? <WhoForScene name={item.anim} /> : item.card ? <SituationCard card={item.card} /> : null}
              </Replay>
            ))}
          </MorphStack>
        </div>
      </div>
    </Section>
  );
}

/** Mounts its content afresh each time it comes on, so a CSS animation replays. */
function Replay({ on, children }: { on: boolean; children: React.ReactNode }) {
  const [was, setWas] = useState(on);
  const [run, setRun] = useState(0);
  if (on !== was) {
    setWas(on);
    if (on) setRun(run + 1);
  }
  return <Fragment key={run}>{children}</Fragment>;
}

/**
 * Mock diagnostic card: one headline reading, then the symptoms with severity
 * dots. Same register as the homepage audit report, so the two read as the
 * same product rather than two visual systems.
 */
function SituationCard({ card }: { card: WhoForCard }) {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-[8px] border border-light-border bg-light-bg p-6">
        <p className="font-mono text-label uppercase track-label text-light-muted">
          {card.label}
        </p>
        <p className="mt-3 font-display text-h1 font-medium leading-none tracking-tight text-light-text">
          {card.value}
        </p>
        <p className="mt-2 text-body text-light-muted">{keepLast(card.valueNote)}</p>
      </div>

      <div className="type-card mt-3 rounded-[8px] border border-light-border bg-light-bg p-6">
        <p className="mb-4 font-mono text-label uppercase track-label text-light-muted">
          What that looks like
        </p>
        <ul className="flex flex-col gap-4">
          {card.rows.map((row) => (
            <li key={row.text} className="flex items-start gap-3">
              <span
                className={cn(
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                  DOT[row.state],
                )}
              />
              <span className="text-body text-light-text">{row.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
