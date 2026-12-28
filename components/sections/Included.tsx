"use client";

import Image from "next/image";
import { Fragment, useState } from "react";

import { Section } from "@/components/ui/Section";
import { MorphIcon, MorphStack, TabMarker } from "@/components/ui/Morph";
import { Glass, glassMuted } from "@/components/sections/free-audit/ShowcaseCard";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";
import { included } from "@/content/home";

/**
 * "Everything you'd expect in a website": the title on the plain section, then a
 * mountain by day from rail to rail, running to the section's end, with one
 * frosted bar of tabs and three frosted cards for the active tab in front of it
 * (owner, 28 Dec 2026). The glass is the free audit page's.
 */
export function Included() {
  const [active, setActive] = useState(0);

  return (
    <Section tone="light" frameClassName="!pb-0 !pt-14 md:!pt-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
          {included.heading}
        </h2>
        <p className="mt-4 text-body-lg font-medium text-balance text-light-muted">{included.intro}</p>
      </div>

      <div className="frame-bleed relative isolate mt-8 overflow-hidden bg-light-surface px-[clamp(20px,4vw,64px)] py-20 md:mt-12 md:py-28">
        <Image
          src={included.image}
          alt=""
          fill
          sizes="(max-width: 767px) 400vw, (min-width: 1440px) 1440px, 100vw"
          // On phones it is taller than the block and pulled up, so the summit clears the tabs.
          className="-z-10 object-cover object-[80%_0%] max-md:!-top-[18%] max-md:!h-[118%] md:object-[50%_42%]"
        />

        {/* Tabs: one bar of three, stacked on phones */}
        <Glass rim className="relative isolate grid gap-1 p-1.5 md:grid-cols-3">
          <TabMarker active={active} className="rounded-[4px]" />
          {included.tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              data-tab-on={i === active || undefined}
              className={cn(
                "rounded-[4px] px-6 py-3 text-center font-display text-body font-medium md:px-3 md:py-3.5 lg:text-body-lg",
                i === active ? TAB_ON : cn(TAB_OFF, "hover:bg-white/70"),
              )}
            >
              {t.label}
            </button>
          ))}
        </Glass>

        {/* Three cards that stay put; only what they say changes with the tab,
            so the page never moves. */}
        <div className="mt-3 grid gap-3 md:mt-4 md:grid-cols-3 md:gap-4">
          {included.tabs[0].boxes.map((_, card) => (
            <Glass rim key={card} className="type-card p-5 lg:p-7">
              <MorphIcon
                active={active}
                names={included.tabs.map((t) => t.boxes[card].icon)}
                className="h-11 w-11 bg-accent text-accent-ink"
              />
              <MorphStack active={active} className="mt-6 md:mt-10">
                {included.tabs.map(({ label, boxes }) => (
                  <Fragment key={label}>
                    <h3 className="font-display text-body-lg font-medium leading-snug text-balance">
                      {boxes[card].title}
                    </h3>
                    <p className={cn("mt-1.5 text-body leading-snug md:mt-2", glassMuted)}>{keepLast(boxes[card].text)}</p>
                  </Fragment>
                ))}
              </MorphStack>
            </Glass>
          ))}
        </div>
      </div>
    </Section>
  );
}
