"use client";

import { useEffect, useRef, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Booked } from "@/components/sections/booking/Booked";
import { Fallback } from "@/components/sections/booking/BookingCard";
import { CallDetails } from "@/components/sections/booking/CallDetails";
import { Arrow, Empty, openTimes, rangeOf, Weeks } from "@/components/sections/booking/PickTime";
import { useBookingFlow } from "@/components/sections/booking/useBookingFlow";
import { ZoneSelect } from "@/components/sections/booking/ZoneSelect";
import { MESSAGE_ID } from "@/components/sections/search-ascent/PlanLink";
import { ArrowSwap } from "@/components/ui/ArrowSwap";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MorphPanels } from "@/components/ui/Morph";
import { booking } from "@/content/book-a-call";
import type { searchAscent } from "@/content/search-ascent";
import { addDays, dayKey, dayName, dayPart, MAX_PAGES, timeOf, timeRange, zoneCity, type Slot } from "@/lib/booking";
import { cn } from "@/lib/utils";

/**
 * The calendar of /book-a-call in half its width: the same times, details and
 * booking (useBookingFlow), laid out so the day, the time and the button that
 * repeats them are on one screen, phones included. The first open time is
 * already picked, so the button always says what it does.
 */
export function BookingPanel({ copy: c }: { copy: typeof searchAscent.booking.call }) {
  const box = useRef<HTMLDivElement>(null);
  const near = useNear(box);
  const flow = useBookingFlow({ together: true, enabled: near });
  const { booked, step, slot, zone, hour12, open, day, today, pending, problem } = flow;

  const times = (day && open?.get(day)) || [];
  const choice =
    times.find((t) => t.start === slot?.start) ?? times.find((t) => dayPart(t.start, zone) !== "early") ?? times[0] ?? null;
  const empty = open !== null && flow.days.every((d) => !open.has(d));

  // A booking swaps the whole panel: say so, and to its top.
  const done = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!booked) return;
    box.current?.scrollIntoView();
    done.current?.focus({ preventScroll: true });
  }, [booked]);

  const pad = "p-5 sm:p-7";
  const title = "font-display text-h3 font-medium leading-tight tracking-tight outline-none";

  return (
    <div
      ref={box}
      className="tone-light min-w-0 scroll-mt-[calc(5rem+var(--announce-h))] overflow-clip rounded-card bg-light-bg text-left text-light-text"
    >
      {booked ? (
        <>
          <div className={cn(pad, "border-b border-light-border")}>
            <h3 ref={done} tabIndex={-1} className={cn(title, "flex items-center gap-3")}>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-btn bg-accent text-accent-ink">
                <FeatureIcon name="check" className="h-5 w-5" />
              </span>
              {booking.booked.heading}
            </h3>
            <p className="mt-2 text-light-muted">{booking.booked.subhead}</p>
          </div>
          <Booked call={booked} narrow />
        </>
      ) : step === "fallback" ? (
        <Fallback details={flow.details} slot={slot} />
      ) : (
        <section ref={flow.card} aria-label={booking.regionLabel} className="h-full scroll-mt-[calc(5rem+var(--announce-h))]">
          <MorphPanels active={flow.picking ? "pick" : step} className="h-full *:h-full">
            {flow.picking ? (
              <div className={cn("flex h-full flex-col", pad)}>
                <h3 className={title}>{c.title}</h3>
                <p className="mt-1 text-light-muted">{keepLast(c.line)}</p>
                {problem ? (
                  <p role="alert" className="mt-4 rounded-btn bg-light-surface px-4 py-3 font-medium">
                    {problem}
                  </p>
                ) : null}

                <div className="mt-5 grid flex-1 gap-x-5 gap-y-5 sm:grid-cols-[minmax(0,1fr)_7.5rem] md:max-[1099.98px]:grid-cols-[minmax(0,1fr)_13rem] xl:grid-cols-[minmax(0,1fr)_9.5rem]">
                  <div className="min-w-0">
                    <div className="mb-2 flex min-h-11 items-center justify-between gap-3">
                      <h4 id="booking-range" className="text-body-lg font-medium">
                        {rangeOf(flow.days)}
                      </h4>
                      <div className="flex shrink-0 gap-2">
                        <Arrow back label={booking.pick.previous} disabled={flow.page === 0} onClick={() => turn(flow.page - 1)} />
                        <Arrow
                          label={booking.pick.next}
                          disabled={!open || flow.page === MAX_PAGES - 1}
                          onClick={() => turn(flow.page + 1)}
                        />
                      </div>
                    </div>
                    <MorphPanels active={flow.page}>
                      <Weeks
                        phone={false}
                        days={flow.days}
                        today={today}
                        open={open}
                        day={day}
                        picked={flow.pickedDay}
                        page={flow.page}
                        onDay={flow.setPickedDay}
                        onPage={turn}
                      />
                    </MorphPanels>
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <p role="status" className="sr-only">
                      {!open ? booking.pick.loading : day ? `${dayName(day)}, ${openTimes(times.length)}` : ""}
                    </p>
                    {empty ? (
                      <Empty last={flow.page === MAX_PAGES - 1} onNext={() => turn(flow.page + 1)} write={`#${MESSAGE_ID}`} />
                    ) : (
                      <>
                        <h4 className="mb-2 flex min-h-11 items-center text-body-lg font-medium whitespace-nowrap">
                          {day ? dayName(day, true) : <span className="sr-only">{booking.pick.loading}</span>}
                        </h4>
                        <Times
                          key={`${day}${zone}`}
                          times={times}
                          choice={choice}
                          zone={zone}
                          hour12={hour12}
                          onPick={flow.setSlot}
                          label={c.times}
                        />
                      </>
                    )}
                  </div>
                </div>

                <div className={cn("mt-5", !zone && "invisible")}>
                  <ZoneSelect
                    zone={zone || "UTC"}
                    detected={flow.detected || "UTC"}
                    hour12={hour12}
                    now={flow.now}
                    onChange={(next) => {
                      flow.setPickedDay(null);
                      flow.setZone(next);
                    }}
                  />
                </div>
                <button
                  type="button"
                  disabled={!choice}
                  onClick={() => {
                    flow.setSlot(choice);
                    flow.go("details");
                  }}
                  className="group btn btn-lg btn-animated mt-5 w-full whitespace-nowrap tabular-nums active:scale-[.99] disabled:opacity-60 max-sm:!px-3 max-sm:text-body!"
                >
                  {choice
                    ? c.confirm.replace("{day}", soon(dayKey(choice.start, zone), today)).replace("{time}", timeOf(choice.start, zone, hour12))
                    : empty
                      ? booking.pick.empty.heading
                      : booking.pick.loading}
                  {choice ? <ArrowSwap /> : null}
                </button>
              </div>
            ) : slot ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-light-border px-5 py-4 sm:px-7 sm:py-5">
                  <div>
                    <h3 className="font-display text-[1.25rem] leading-snug font-medium tracking-tight">
                      {dayName(dayKey(slot.start, zone))}
                    </h3>
                    <p className="tabular-nums">
                      <When slot={slot} zone={zone} hour12={hour12} />{" "}
                      <span className="text-light-muted">{booking.details.zone.replace("{city}", zoneCity(zone))}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => flow.change("time")}
                    className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition hover:text-accent disabled:opacity-50"
                  >
                    {booking.details.change}
                  </button>
                </div>
                <CallDetails
                  narrow
                  details={flow.details}
                  wrong={flow.wrong}
                  pending={pending}
                  problem={problem}
                  sent={flow.sent}
                  onChange={(patch) => flow.setDetails((d) => ({ ...d, ...patch }))}
                  onWrong={flow.setWrong}
                  onSubmit={flow.book}
                />
              </>
            ) : null}
          </MorphPanels>
        </section>
      )}
      <noscript>
        <a href={`https://cal.com/${booking.calLink}`} className="block p-6 text-center font-medium underline">
          {booking.pick.noScript}
        </a>
      </noscript>
    </div>
  );

  function turn(next: number) {
    flow.setPickedDay(null);
    flow.setPage(next);
  }
}

/** "Monday" while that can only be one day, "Mon 25 Jan" after that. */
const soon = (key: string, today: string) => (key < addDays(today, 7) ? dayName(key).split(" ")[0] : dayName(key, true));

function When({ slot, zone, hour12 }: { slot: Slot; zone: string; hour12: boolean }) {
  const [from, to] = timeRange(slot.start, slot.end, zone, hour12);
  return booking.details.time.replace("{start}", from).replace("{end}", to);
}

/** True for good once the calendar is less than a screen or so away. */
function useNear(ref: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const seen = new IntersectionObserver(([entry]) => entry?.isIntersecting && setNear(true), { rootMargin: "1200px 0px" });
    seen.observe(el);
    return () => seen.disconnect();
  }, [ref, near]);
  return near;
}

/**
 * One day's times. Beside the calendar they scroll in a column as tall as it;
 * on phones they are one row to swipe, out to the panel's edges. An edge with
 * more behind it fades.
 */
function Times({
  times,
  choice,
  zone,
  hour12,
  onPick,
  label,
}: {
  times: Slot[];
  choice: Slot | null;
  zone: string;
  hour12: boolean;
  onPick: (slot: Slot) => void;
  label: string;
}) {
  const loading = times.length === 0;
  const list = useRef<HTMLUListElement>(null);

  // The time picked for them may not be the first: 6:00 is open, 7:00 is what most would take.
  useEffect(() => {
    const row = list.current;
    const on = row?.querySelector<HTMLElement>("[data-chosen-time]")?.parentElement;
    const first = row?.firstElementChild as HTMLElement | null;
    if (row && on && first) row.scrollTo({ left: on.offsetLeft - first.offsetLeft, top: on.offsetTop - first.offsetTop, behavior: "instant" });
  }, []);

  return (
    <div className="relative min-h-11 flex-1 max-sm:-mx-5">
      <ul
        ref={list}
        aria-label={label}
        className="scroll-smooth max-sm:flex max-sm:gap-2 max-sm:overflow-x-auto max-sm:px-5 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:absolute sm:inset-0 sm:grid sm:content-start sm:gap-2 sm:overflow-y-auto sm:overscroll-contain sm:pr-2 sm:pb-6 sm:[scrollbar-width:thin] md:max-[1099.98px]:grid-cols-2"
      >
        {loading
          ? Array.from({ length: 8 }, (_, i) => (
              <li key={i} aria-hidden className="h-11 shrink-0 rounded-btn bg-light-border/55 max-sm:w-21 motion-safe:animate-pulse" />
            ))
          : times.map((t) => {
              const on = t.start === choice?.start;
              return (
                <li key={t.start} className="shrink-0">
                  <button
                    type="button"
                    data-chosen-time={on || undefined}
                    aria-pressed={on}
                    onClick={() => onPick(t)}
                    className={cn(
                      "min-h-11 w-full rounded-btn border font-medium whitespace-nowrap tabular-nums transition active:scale-[.98] max-sm:w-21",
                      hour12 && "text-[0.9375rem]",
                      on ? "border-accent bg-accent text-accent-ink" : "border-light-text/15 hover:border-accent",
                    )}
                  >
                    {timeOf(t.start, zone, hour12)}
                  </button>
                </li>
              );
            })}
      </ul>
      <span aria-hidden className="pointer-events-none absolute max-sm:inset-y-0 max-sm:right-0 max-sm:w-10 max-sm:bg-linear-to-l sm:inset-x-0 sm:bottom-0 sm:h-10 sm:bg-linear-to-t from-light-bg to-light-bg/0" />
    </div>
  );
}
