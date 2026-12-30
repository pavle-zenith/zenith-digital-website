"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MorphStack, TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import { money } from "@/components/ui/money";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.fivePages;
/** A plan is four slots tall: a `picture` takes two, a `pair` three, a row or a form field one, and the button the last. */
type PagePlan = { name: string; job: string; picture?: { icon: string; text: string }; pair?: string[]; rows?: string[]; fields?: string[]; button: string };

/**
 * "Is 5 pages enough?" answered by showing them: five plain page plans side by
 * side, for four kinds of business (owner, 30 Dec 2026: sections only this page
 * has). They're plans, not designs, so they're drawn in outline and say what
 * goes where. All of them stand on the same four slots and end in a button, so
 * they line up across and none has a hole in it (owner, same day: "this needs
 * tidying up"). All four sets are in the HTML.
 */
export function FivePages({ data: c }: { data: Data }) {
  const [active, setActive] = useState(0);

  return (
    <Section tone="light" className="overflow-clip" frameClassName="!pt-16 !pb-0 md:!pt-24">
      <div className="mx-auto max-w-[52rem] text-center">
        <h2 className="font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
        </h2>
        <p className="mt-3 text-body-lg text-balance text-light-muted md:mt-4">{c.line}</p>
      </div>

      <div className="mt-7 md:mt-9 md:flex md:justify-center">
        <div
          role="group"
          aria-label={c.pick}
          className="relative isolate grid grid-cols-2 gap-1.5 rounded-card border border-light-border bg-light-bg p-1.5 md:inline-flex"
        >
          <TabMarker active={active} />
          {c.sets.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-pressed={i === active}
              data-tab-on={i === active || undefined}
              onClick={() => setActive(i)}
              className={cn(
                "min-h-11 rounded-btn px-3 text-body leading-tight font-medium md:px-5",
                i === active ? TAB_ON : cn(TAB_OFF, "text-light-muted hover:text-light-text"),
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="frame-bleed relative isolate mt-8 overflow-hidden border-t border-light-border bg-light-surface px-[clamp(20px,4vw,64px)] py-8 md:mt-10 md:py-12">
        <Image src="/home/contour-dark-lines.svg" alt="" fill unoptimized className="-z-10 object-cover opacity-60" />
        <MorphStack active={active}>
          {c.sets.map((s) => (
            <ol key={s.label} className="max-lg:swipe-row gap-3 max-lg:*:!basis-[16.5rem] lg:grid lg:grid-cols-5 lg:grid-rows-[auto_auto_1fr] lg:gap-y-0 xl:gap-x-4">
              {(s.pages as PagePlan[]).map((page) => (
                <li
                  key={page.name}
                  className="flex flex-col rounded-card border border-light-border bg-light-bg p-4 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:p-3.5 xl:p-5"
                >
                  <h3 className="font-display text-[1.25rem] leading-tight font-medium tracking-tight">{page.name}</h3>
                  <p className="mt-1.5 text-body leading-snug text-light-muted">{keepLast(page.job)}</p>
                  <Plan {...page} />
                </li>
              ))}
            </ol>
          ))}
        </MorphStack>
      </div>
      <p className="frame-bleed border-t border-light-border px-[clamp(20px,4vw,64px)] py-5 text-body text-light-muted md:py-6 md:text-center">
        {money(c.more.text)}{" "}
        <Link href={c.more.href} className="tap font-medium text-light-text underline underline-offset-4">
          {c.more.label}
        </Link>
      </p>
    </Section>
  );
}

const tile = "rounded-btn bg-light-surface";

function Plan({ picture, pair, rows, fields, button }: PagePlan) {
  return (
    <div className="mt-auto grid auto-rows-[2.75rem] gap-1.5 pt-5 text-[0.875rem] leading-tight">
      {picture ? <Picture {...picture} className="row-span-2" /> : null}
      {pair ? (
        <div className="row-span-3 grid grid-cols-2 gap-1.5">
          {pair.map((text) => (
            <Picture key={text} icon="image" text={text} />
          ))}
        </div>
      ) : null}
      {rows?.map((text) => (
        <p key={text} className={cn(tile, "flex items-center px-3")}>
          {text}
        </p>
      ))}
      {fields?.map((text) => (
        <p key={text} className="flex items-center rounded-btn border border-light-text/20 px-3 text-light-muted">
          {text}
        </p>
      ))}
      <p className="grid place-items-center rounded-btn bg-accent px-2 text-center font-medium text-accent-ink">{button}</p>
    </div>
  );
}

const Picture = ({ icon, text, className }: { icon: string; text: string; className?: string }) => (
  <div className={cn(tile, "flex flex-col items-center justify-center gap-2 px-2 text-center", className)}>
    <FeatureIcon name={icon} className="h-5 w-5 text-light-muted" />
    {text}
  </div>
);
