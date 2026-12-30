"use client";

import { useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { TabMarker } from "@/components/ui/Morph";
import { Section } from "@/components/ui/Section";
import { money } from "@/components/ui/money";
import type { websiteInAWeek } from "@/content/website-in-a-week";
import { TAB_OFF, TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

type Data = typeof websiteInAWeek.ways;

/** Our colour behind the second column starts and ends on these same shares. */
const COLUMNS = "grid grid-cols-2 md:grid-cols-[17%_29%_27%_27%]";
const cellPad = "px-4 md:px-6 lg:px-7";

/**
 * This package beside a website builder and a freelancer (owner, 30 Dec 2026:
 * "add the table", then "tidy up this table"). The price is the big line, then
 * four short rows. Ours is one flat block of the brand colour from top to bottom,
 * with nothing behind the words; the others are plain text on white.
 *
 * A real table, so it can be read and quoted cell by cell. On phones it holds two
 * columns at a time, ours and the one picked above it, and each cell carries its
 * own small label. The explicit roles stay because browsers drop a table's own
 * once its display changes.
 */
export function WaysToGetOne({ data: c }: { data: Data }) {
  const [other, setOther] = useState(0);
  /** Column 0 is ours; on phones only the picked one stands beside it. */
  const away = (i: number) => i > 0 && i - 1 !== other && "max-md:hidden";
  const label = (text: string, i: number) => (
    <span aria-hidden className={cn("mb-0.5 block text-[0.875rem] leading-snug font-normal md:hidden", i === 0 ? "text-white/75" : "text-light-muted")}>
      {text}
    </span>
  );
  const rowHead = "max-md:sr-only text-body leading-snug font-medium";

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
        {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
      </h2>

      <div role="group" aria-label={c.pick} className="relative isolate mt-8 grid grid-cols-2 gap-1.5 rounded-card border border-light-border bg-light-bg p-1.5 md:hidden">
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

      <div className="relative isolate mx-auto mt-4 max-w-[72rem] md:mt-12">
        <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-1/2 rounded-card bg-accent md:left-[17%] md:w-[29%]" />
        <table role="table" className="block w-full text-left">
          <caption className="sr-only">{c.caption}</caption>
          <thead role="rowgroup" className="block">
            <tr role="row" className={COLUMNS}>
              <th role="columnheader" scope="col" className="max-md:sr-only">
                <span className="sr-only">{c.question}</span>
              </th>
              {c.options.map((name, i) => (
                <th
                  key={name}
                  role="columnheader"
                  scope="col"
                  className={cn(
                    "pt-5 pb-3 font-display text-body leading-tight font-medium tracking-tight md:pt-8 md:text-body-lg",
                    cellPad,
                    i === 0 && "text-accent-ink",
                    away(i),
                  )}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block">
            <tr role="row" className={COLUMNS}>
              <th role="rowheader" scope="row" className={cn(rowHead, "md:pt-1.5")}>
                {c.cost.label}
              </th>
              {c.cost.cells.map((cell, i) => (
                <td key={c.options[i]} role="cell" className={cn("pb-5 md:pb-7", cellPad, i === 0 && "text-accent-ink", away(i))}>
                  <span className="block font-display text-[1.375rem] leading-[1.15] font-medium tracking-tight text-balance md:text-[1.5rem] lg:text-[1.75rem]">
                    {money(cell.big)}
                  </span>
                  <span className={cn("mt-1 block text-body leading-snug", i === 0 ? "text-white/80" : "text-light-muted")}>{cell.small}</span>
                </td>
              ))}
            </tr>
            {c.rows.map((row, r) => (
              <tr key={row.what} role="row" className={COLUMNS}>
                <th role="rowheader" scope="row" className={cn(rowHead, "md:flex md:items-center md:border-t md:border-light-border md:py-4.5 md:pr-4", r === c.rows.length - 1 && "md:pb-7")}>
                  {row.what}
                </th>
                {row.cells.map((cell, i) => (
                  <td
                    key={c.options[i]}
                    role="cell"
                    className={cn(
                      "border-t py-3.5 text-body leading-snug md:flex md:items-center md:py-4.5",
                      cellPad,
                      i === 0 ? "border-white/15 font-medium text-accent-ink" : "border-light-border text-light-text",
                      r === c.rows.length - 1 && "max-md:pb-5 md:pb-7",
                      away(i),
                    )}
                  >
                    <span>
                      {label(row.what, i)}
                      {keepLast(cell)}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mx-auto mt-6 max-w-[72rem] text-[0.875rem] leading-snug text-balance text-light-muted md:mt-8 md:text-center">
        {money(c.note)}{" "}
        <a href={c.source.href} target="_blank" rel="noopener" className="tap underline underline-offset-4">
          {c.source.label}
        </a>
      </p>
    </Section>
  );
}
