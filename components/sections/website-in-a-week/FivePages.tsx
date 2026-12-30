"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MorphStack, TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.fivePages;
export type PageBlock = { kind: "photo" | "button" | "rows" | "grid" | "person" | "form" | "quote" | "line"; text: string; rows?: string[]; icon?: string };

/**
 * "Is 5 pages enough?" answered by showing them: five plain page plans side by
 * side, for four kinds of business (owner, 30 Dec 2026: sections only this page
 * has). They're plans, not designs, so they're drawn in outline and say what
 * goes where. All four sets are in the HTML.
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
            <ol key={s.label} className="max-lg:swipe-row gap-3 max-lg:*:!basis-[15.5rem] lg:grid lg:grid-cols-5 lg:grid-rows-[1fr_auto_auto] lg:gap-x-4 lg:gap-y-0">
              {s.pages.map((page) => (
                <li key={page.name} className="flex flex-col lg:row-span-3 lg:grid lg:grid-rows-subgrid">
                  <div className="flex grow flex-col gap-2 rounded-card border border-light-border bg-light-bg p-2.5">
                    <span aria-hidden className="flex items-center justify-between px-1 pt-1 pb-0.5">
                      <span className="h-2 w-8 rounded-[3px] bg-accent" />
                      <span className="flex gap-1.5">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="h-1.5 w-4 rounded-[3px] bg-light-border" />
                        ))}
                      </span>
                    </span>
                    {(page.blocks as PageBlock[]).map((b) => (
                      <Block key={b.text} {...b} />
                    ))}
                  </div>
                  <h3 className="mt-4 font-display text-[1.25rem] leading-tight font-medium tracking-tight">{page.name}</h3>
                  <p className="mt-1 text-body leading-snug text-light-muted max-lg:min-h-[2.75em]">{keepLast(page.job)}</p>
                </li>
              ))}
            </ol>
          ))}
        </MorphStack>
      </div>
      <p className="frame-bleed border-t border-light-border px-[clamp(20px,4vw,64px)] py-5 text-body text-light-muted md:py-6 md:text-center">
        {c.more.text}{" "}
        <Link href={c.more.href} className="tap font-medium text-light-text underline underline-offset-4">
          {c.more.label}
        </Link>
      </p>
    </Section>
  );
}

const tile = "rounded-btn bg-light-surface";
const small = "text-[0.875rem] leading-snug";

function Block({ kind, text, rows, icon }: PageBlock) {
  switch (kind) {
    case "photo":
      return (
        <div className={cn(tile, "flex aspect-[5/3] flex-col items-center justify-center gap-2 px-3 text-center", small)}>
          <FeatureIcon name={icon ?? "image"} className="h-6 w-6 text-light-muted" />
          {text}
        </div>
      );
    case "button":
      return <p className={cn("rounded-btn bg-accent px-3 py-2.5 text-center font-medium text-accent-ink", small)}>{text}</p>;
    case "rows":
      return (
        <div className={cn("grow", small)}>
          <p className="px-1 pt-1 pb-1.5 font-medium">{text}</p>
          <ul className="grid gap-1.5">
            {rows?.map((r) => (
              <li key={r} className={cn(tile, "flex min-h-10 items-center gap-2 px-3 py-1.5")}>
                <FeatureIcon name={icon ?? "check"} className="h-4 w-4 shrink-0 text-light-muted" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      );
    case "grid":
      return (
        <div className={cn("grow", small)}>
          <p className="px-1 pt-1 pb-1.5 font-medium">{text}</p>
          <div aria-hidden className="grid grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn(tile, "grid aspect-[4/3] place-items-center")}>
                <FeatureIcon name="image" className="h-5 w-5 text-light-text/30" />
              </span>
            ))}
          </div>
        </div>
      );
    case "person":
      return (
        <div className={cn(tile, "flex grow flex-col items-center justify-center gap-2.5 p-4 text-center", small)}>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-light-border text-light-muted">
            <FeatureIcon name="user" className="h-6 w-6" />
          </span>
          <span className="font-medium">{text}</span>
        </div>
      );
    case "form":
      return (
        <div className={cn("grow", small)}>
          <p className="px-1 pt-1 pb-1.5 font-medium">{text}</p>
          <ul className="grid gap-1.5">
            {rows?.map((r) => (
              <li key={r} className="flex min-h-10 items-center rounded-btn border border-light-text/20 px-3 text-light-muted">
                {r}
              </li>
            ))}
          </ul>
        </div>
      );
    case "quote":
      return (
        <div className={cn("rounded-btn border border-light-border p-3", small)}>
          <span aria-hidden className="mb-2 flex flex-col gap-1.5">
            {[100, 88, 56].map((w) => (
              <span key={w} className="h-1.5 rounded-[3px] bg-light-border" style={{ width: `${w}%` }} />
            ))}
          </span>
          {text}
        </div>
      );
    default:
      return (
        <p className={cn(tile, "flex min-h-10 items-center gap-2 px-3 py-1.5", small)}>
          <FeatureIcon name={icon ?? "check"} className="h-4 w-4 shrink-0 text-light-muted" />
          {text}
        </p>
      );
  }
}
