"use client";

import Image from "next/image";
import { useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.ways;

/** The overlay behind our column starts and ends on these same shares. */
const COLUMNS = "md:grid-cols-[22%_28%_25%_25%]";

/**
 * This package beside a website builder and a freelancer (owner, 30 Dec 2026:
 * "add the table"). A real table, so it can be read and quoted cell by cell. Our
 * column is one piece of night mountain from top to bottom. On phones it holds
 * two columns at a time, ours and the one picked above it, with each question on
 * a line of its own. The explicit roles stay because browsers drop a table's own
 * once its display changes.
 */
export function WaysToGetOne({ data: c }: { data: Data }) {
  const [other, setOther] = useState(0);
  /** Column 0 is ours; on phones only the picked one stands beside it. */
  const away = (i: number) => i > 0 && i - 1 !== other && "max-md:hidden";

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
        {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
      </h2>

      <div role="group" aria-label={c.pick} className="relative isolate mt-7 grid grid-cols-2 gap-1.5 rounded-card border border-light-border bg-light-bg p-1.5 md:hidden">
        <TabMarker active={other} />
        {c.options.slice(1).map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === other}
            data-tab-on={i === other || undefined}
            onClick={() => setOther(i)}
            className={cn("min-h-11 rounded-btn px-3 text-body leading-tight font-medium", i === other ? TAB_ON : cn(TAB_OFF, "text-light-muted"))}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="relative isolate mt-5 md:mt-14">
        <div aria-hidden className="absolute -inset-y-3 left-[22%] -z-10 w-[28%] overflow-hidden rounded-card bg-night max-md:hidden">
          <Image src={c.image} alt="" fill sizes="420px" className="object-cover opacity-55" />
        </div>
        <table role="table" className="block w-full text-left">
          <caption className="sr-only">{c.caption}</caption>
          <thead role="rowgroup" className="block">
            <tr role="row" className={cn("grid grid-cols-2", COLUMNS)}>
              <th role="columnheader" scope="col" className="max-md:sr-only">
                <span className="sr-only">{c.question}</span>
              </th>
              {c.options.map((name, i) => (
                <th
                  key={name}
                  role="columnheader"
                  scope="col"
                  className={cn(
                    "px-4 py-4 font-display text-body-lg leading-tight font-medium tracking-tight md:px-6 md:py-5 lg:text-[1.375rem]",
                    i === 0 && "text-white max-md:rounded-btn max-md:bg-accent",
                    away(i),
                  )}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block">
            {c.rows.map((row) => (
              <tr key={row.what} role="row" className={cn("grid grid-cols-2 max-md:pt-5 md:items-stretch", COLUMNS)}>
                <th
                  role="rowheader"
                  scope="row"
                  className="col-span-2 flex items-center gap-2.5 text-body leading-snug font-medium max-md:pb-2 md:col-span-1 md:border-t md:border-light-border md:py-5 md:pr-4"
                >
                  <FeatureIcon name={row.icon} className="h-5 w-5 shrink-0 text-light-muted" />
                  {row.what}
                </th>
                {row.cells.map((cell, i) => (
                  <td
                    key={c.options[i]}
                    role="cell"
                    className={cn(
                      "border-t px-4 py-3.5 text-body leading-snug md:flex md:items-center md:px-6 md:py-5",
                      i === 0
                        ? "font-medium text-white max-md:rounded-btn max-md:border-transparent max-md:bg-accent md:border-white/20"
                        : "border-light-border text-light-muted",
                      away(i),
                    )}
                  >
                    <span>{keepLast(cell)}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-center text-[0.875rem] leading-snug text-balance text-light-muted md:mt-12">
        {c.note}{" "}
        <a href={c.source.href} target="_blank" rel="noopener" className="tap underline underline-offset-4">
          {c.source.label}
        </a>
      </p>
    </Section>
  );
}
