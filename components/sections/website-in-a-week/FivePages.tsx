"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { MorphStack, TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import { money } from "@/components/ui/money";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.fivePages;

/**
 * "Is 5 pages enough?" answered with the five pages themselves, for four kinds of
 * business: a name and one short line on what goes there (owner, 30 Dec 2026:
 * "simpler, less cluttered, just cards with short text"). No drawings of a page.
 * Below 1024px they're the rows of one card, so all five are seen at once. All
 * four sets are in the HTML.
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
            <ol
              key={s.label}
              className="max-lg:divide-y max-lg:divide-light-border max-lg:rounded-card max-lg:border max-lg:border-light-border max-lg:bg-light-bg lg:grid lg:grid-cols-5 lg:gap-3 xl:gap-4"
            >
              {s.pages.map((page) => (
                <li
                  key={page.name}
                  className="p-4 md:max-lg:grid md:max-lg:grid-cols-[9rem_minmax(0,1fr)] md:max-lg:items-baseline md:max-lg:px-6 lg:rounded-card lg:border lg:border-light-border lg:bg-light-bg xl:p-6"
                >
                  <h3 className="font-display text-[1.25rem] leading-tight font-medium tracking-tight xl:text-h3 xl:leading-tight">{page.name}</h3>
                  <p className="mt-1.5 leading-snug text-pretty text-light-muted md:max-lg:mt-0 lg:mt-2.5 lg:max-[89.9rem]:text-balance">{page.text}</p>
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
