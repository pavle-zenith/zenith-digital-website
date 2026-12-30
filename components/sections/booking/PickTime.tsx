"use client";

import { useRef } from "react";

import { Change, type BookingStep } from "@/components/sections/booking/BookingSteps";
import { ZoneSelect } from "@/components/sections/booking/ZoneSelect";
import { MorphPanels, TabMarker } from "@/components/ui/Morph";
import { booking } from "@/content/book-a-call";
import {
  addDays,
  DAY_PARTS,
  dayName,
  dayPart,
  MAX_PAGES,
  monthName,
  timeOf,
  WEEKS,
  type Slot,
} from "@/lib/booking";
import { TAB_ON } from "@/lib/morph";
import { cn } from "@/lib/utils";

const c = booking.pick;

/** A known Monday, for the weekday names. */
const MONDAY = "2024-01-01";
const WEEKDAYS = Array.from({ length: 7 }, (_, i) => dayName(addDays(MONDAY, i)).split(" ")[0]);

export const openTimes = (n: number) => (n === 1 ? c.open.one : c.open.other).replace("{count}", String(n));

/** "4 Jan to 31 Jan", the four weeks on screen. */
export function rangeOf(days: string[]) {
  const date = (key: string) => dayName(key, true).split(" ").slice(1).join(" ");
  return days.length > 0 ? c.range.replace("{from}", date(days[0])).replace("{to}", date(days[days.length - 1])) : c.loading;
}

type WeeksProps = Pick<
  Props,
  "days" | "today" | "open" | "day" | "picked" | "phone" | "onDay" | "onPage" | "page"
>;

type Props = {
  /** On phones the day and the time are a screen each, and `step` says which. */
  phone: boolean;
  step: BookingStep;
  /** The screen's 28 days, or none until the browser has said what day it is. */
  days: string[];
  today: string;
  /** Open times by day, or null while they load. */
  open: Map<string, Slot[]> | null;
  /** The day whose times are shown: the one picked, or the first open one. */
  day: string | null;
  picked: string | null;
  slot: Slot | null;
  page: number;
  zone: string;
  detected: string;
  hour12: boolean;
  now: number;
  onDay: (day: string) => void;
  onSlot: (slot: Slot) => void;
  onBack: () => void;
  onPage: (page: number) => void;
  onZone: (zone: string) => void;
};

/**
 * Step 1: four weeks and the times of one day, both on screen at once. An open
 * day is a filled square and a closed one is only a number. Picking a time is
 * the step's one action, so there's no button to confirm it.
 *
 * On phones it's two screens: picking a day goes on to its times, with the
 * time zone they are in right above them.
 *
 * The calendar is one stop for the Tab key: arrows move between open days,
 * skipping the closed ones.
 */
export function PickTime(p: Props) {
  const { days, open, day } = p;
  const loading = !open;
  const times = (day && open?.get(day)) || [];
  const empty = open !== null && days.every((d) => !open.has(d));
  const zoneSelect = (
    <ZoneSelect zone={p.zone || "UTC"} detected={p.detected || "UTC"} hour12={p.hour12} now={p.now} onChange={p.onZone} />
  );

  return (
    <div className="grid h-full md:grid-cols-[minmax(0,1fr)_17.5rem] lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div
        className={cn(
          "flex min-w-0 flex-col gap-4 p-5 sm:gap-3 sm:p-6 lg:gap-4 lg:p-7",
          p.step === "time" && "max-md:hidden",
        )}
      >
        <div className="flex min-h-10 items-center justify-between gap-4">
          <h3 id="booking-range" className="font-display text-body-lg font-medium tracking-tight sm:text-[1.25rem]">
            {rangeOf(days)}
          </h3>
          <div className="flex shrink-0 gap-2">
            <Arrow back label={c.previous} disabled={p.page === 0} onClick={() => p.onPage(p.page - 1)} />
            <Arrow label={c.next} disabled={loading || p.page === MAX_PAGES - 1} onClick={() => p.onPage(p.page + 1)} />
          </div>
        </div>
        <MorphPanels active={p.page}>
          <Weeks {...p} />
        </MorphPanels>
        {/* Bottom of the pane, so a taller list of times doesn't leave it floating */}
        <div className={cn("mt-1 max-md:hidden lg:mt-auto", !p.zone && "invisible")}>{p.phone ? null : zoneSelect}</div>
      </div>

      <div
        className={cn(
          "border-light-border p-5 sm:p-6 md:border-l lg:p-7",
          p.step === "time" ? null : empty ? "max-md:border-t" : "max-md:hidden",
        )}
      >
        <p role="status" className="sr-only">
          {loading ? c.loading : day ? `${dayName(day)}, ${openTimes(times.length)}` : ""}
        </p>
        {loading ? (
          <TimesLoading />
        ) : empty ? (
          <Empty last={p.page === MAX_PAGES - 1} onNext={() => p.onPage(p.page + 1)} />
        ) : day ? (
          // On phones the whole step already glides in
          <MorphPanels active={p.phone ? p.zone : `${day}${p.zone}`}>
            <header>
              <div className="flex items-center justify-between gap-4 md:min-h-10">
                <h3
                  id="booking-day"
                  tabIndex={-1}
                  className="font-display text-body-lg font-medium leading-snug tracking-tight outline-none sm:text-[1.25rem]"
                >
                  {dayName(day)}
                </h3>
                <Change label={c.change} onClick={p.onBack} />
              </div>
              {p.phone ? <div className="sm:mt-3">{zoneSelect}</div> : null}
            </header>
            {DAY_PARTS.map((part) => {
              const inPart = times.filter((t) => dayPart(t.start, p.zone) === part);
              if (inPart.length === 0) return null;
              const id = `booking-${part}`;
              return (
                <div key={part} role="group" aria-labelledby={id} className="mt-5 first-of-type:mt-2 sm:mt-3 sm:first-of-type:mt-3 lg:mt-4">
                  <p id={id} className="font-mono text-label uppercase track-label text-light-muted">
                    {c.parts[part]}
                  </p>
                  <ul className="mt-2.5 grid grid-cols-3 gap-2.5 sm:mt-1.5 sm:gap-2 lg:mt-2">
                    {inPart.map((t) => {
                      const chosen = t.start === p.slot?.start;
                      return (
                        <li key={t.start}>
                          <button
                            type="button"
                            data-chosen-time={chosen || undefined}
                            onClick={() => p.onSlot(t)}
                            className={cn(
                              "min-h-11 w-full rounded-btn border font-medium whitespace-nowrap tabular-nums transition active:scale-[.98]",
                              p.hour12 && "text-[0.9375rem]",
                              chosen
                                ? "border-accent bg-accent text-accent-ink"
                                : "border-light-text/15 hover:border-accent hover:bg-accent hover:text-accent-ink",
                            )}
                          >
                            {timeOf(t.start, p.zone, p.hour12)}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </MorphPanels>
        ) : null}
      </div>
    </div>
  );
}

export function Weeks({ days, today, open, day, picked, phone, onDay, onPage, page }: WeeksProps) {
  const grid = useRef<HTMLDivElement>(null);
  // A marked day on a phone would look like one already chosen.
  const marked = phone && day !== picked ? null : day;
  const openDays = days.filter((d) => open?.has(d));

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "PageDown" || e.key === "PageUp") {
      const next = page + (e.key === "PageDown" ? 1 : -1);
      if (next < 0 || next >= MAX_PAGES) return;
      e.preventDefault();
      onPage(next);
      return;
    }
    const at = (e.target as HTMLElement).closest<HTMLElement>("[data-day]")?.dataset.day;
    if (!at) return;
    const i = openDays.indexOf(at);
    // Up and down keep the weekday, passing over the weeks where it's closed.
    const down = (step: number) => {
      for (let n = 1; n < WEEKS; n++) {
        const d = addDays(at, step * 7 * n);
        if (openDays.includes(d)) return d;
      }
    };
    const to = {
      ArrowRight: () => openDays[i + 1],
      ArrowLeft: () => openDays[i - 1],
      ArrowDown: () => down(1),
      ArrowUp: () => down(-1),
      Home: () => openDays[0],
      End: () => openDays[openDays.length - 1],
    }[e.key];
    if (!to) return;
    e.preventDefault();
    const target = to();
    if (target) grid.current?.querySelector<HTMLElement>(`[data-day="${target}"]`)?.focus();
  }

  return (
    <div role="grid" aria-labelledby="booking-range" aria-describedby="booking-keys" aria-busy={!open || undefined}>
      <p id="booking-keys" className="sr-only">
        {c.keys}
      </p>
      <div role="row" className="grid grid-cols-7 gap-1.5 pb-2.5 sm:gap-1 sm:pb-1.5 lg:gap-1.5 lg:pb-2">
        {WEEKDAYS.map((name) => (
          <span
            key={name}
            role="columnheader"
            aria-label={name}
            className="text-center font-mono text-label uppercase track-label text-light-muted max-sm:text-[0.6875rem]"
          >
            {name.slice(0, 3)}
          </span>
        ))}
      </div>
      <div ref={grid} role="rowgroup" onKeyDown={onKeyDown} className="relative isolate grid gap-2 sm:gap-1 lg:gap-1.5">
        <TabMarker active={marked} />
        {Array.from({ length: WEEKS }, (_, week) => (
          <div key={week} role="row" className="grid grid-cols-7 gap-1.5 sm:gap-1 lg:gap-1.5">
            {Array.from({ length: 7 }, (_, i) => {
              const d = days[week * 7 + i];
              const cell = "flex h-11 w-full flex-col items-center justify-center rounded-[6px] tabular-nums sm:h-13";
              // Same squares before the times are in, so nothing moves when they are.
              if (!d || !open) {
                return (
                  <span key={i} role="gridcell" className={cn(cell, "bg-light-border/55 motion-safe:animate-pulse")} />
                );
              }
              const slots = open.get(d);
              // The month, where one starts. Every other number is plain.
              const label = d === today ? c.today : d.endsWith("-01") || d === days[0] ? monthName(d) : null;
              const inside = (
                <>
                  {label ? <span className="text-[0.6875rem] font-medium leading-none">{label}</span> : null}
                  <span className={label ? "leading-tight" : undefined}>{Number(d.slice(8))}</span>
                </>
              );
              if (!slots) {
                return (
                  <span
                    key={d}
                    role="gridcell"
                    aria-disabled
                    aria-current={d === today ? "date" : undefined}
                    className={cn(cell, d < today ? "text-light-muted/45" : "text-light-muted/75")}
                  >
                    {inside}
                  </span>
                );
              }
              const on = d === marked;
              return (
                <span key={d} role="gridcell" aria-current={d === today ? "date" : undefined}>
                  <button
                    type="button"
                    data-day={d}
                    data-tab-on={on || undefined}
                    aria-pressed={on}
                    aria-label={`${dayName(d)}, ${openTimes(slots.length)}`}
                    tabIndex={d === day ? 0 : -1}
                    onClick={() => onDay(d)}
                    className={cn(
                      cell,
                      "font-medium",
                      on
                        ? TAB_ON
                        : "bg-light-border transition-colors max-sm:bg-light-surface hover:bg-[color-mix(in_srgb,var(--color-accent)_14%,var(--color-light-border))]",
                    )}
                  >
                    {inside}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Arrow({ back, label, disabled, onClick }: { back?: boolean; label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-[6px] border border-light-text/15 transition enabled:hover:bg-light-surface disabled:opacity-35 sm:h-10 sm:w-10"
    >
      <svg
        viewBox="0 0 24 24"
        className={cn("h-4 w-4", back && "rotate-180")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
      </svg>
    </button>
  );
}

function TimesLoading() {
  const bar = "rounded-btn bg-light-border/55 motion-safe:animate-pulse";
  return (
    <div aria-hidden>
      <div className="flex min-h-10 items-center">
        <span className={cn(bar, "h-5 w-40")} />
      </div>
      <span className={cn(bar, "mt-4 block h-3.5 w-20")} />
      <div className="mt-2 grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={cn(bar, "h-11")} />
        ))}
      </div>
    </div>
  );
}

export function Empty({
  last,
  onNext,
  write = "#contact",
}: {
  last: boolean;
  onNext: () => void;
  /** The form for anyone who would rather write. */
  write?: string;
}) {
  const button =
    "inline-flex min-h-11 w-full items-center justify-center rounded-btn border px-4 font-medium transition";
  return (
    <div className="flex h-full flex-col justify-center">
      <h3 className="font-display text-body-lg font-medium leading-snug tracking-tight text-balance sm:text-[1.25rem]">
        {c.empty.heading}
      </h3>
      <p className="mt-1.5 text-light-muted">{last ? c.empty.bodyLast : c.empty.body}</p>
      <div className="mt-4 grid gap-2">
        {last ? null : (
          <button type="button" onClick={onNext} className={cn(button, "border-accent bg-accent text-accent-ink")}>
            {c.empty.next}
          </button>
        )}
        <a href={write} className={cn(button, "border-light-text/15 hover:bg-light-surface")}>
          {c.empty.write}
        </a>
      </div>
    </div>
  );
}
