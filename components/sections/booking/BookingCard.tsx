"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Booked, Person } from "@/components/sections/booking/Booked";
import { useBooking } from "@/components/sections/booking/BookingProvider";
import { CallDetails } from "@/components/sections/booking/CallDetails";
import { PickTime } from "@/components/sections/booking/PickTime";
import { BookingCalendar } from "@/components/ui/BookingCalendar";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MorphPanels } from "@/components/ui/Morph";
import { booking } from "@/content/book-a-call";
import { trackLead } from "@/lib/analytics";
import {
  addDays,
  dayKey,
  dayName,
  firstMonday,
  mondayOf,
  screenDays,
  slotsByDay,
  timeOf,
  timeRange,
  WEEKS,
  zoneCity,
  type Slot,
} from "@/lib/booking";
import { keepBooking } from "@/lib/bookingMemory";
import { eventFields, type BookingDetails, type BookingField, type BookingResult } from "@/lib/bookingRequest";
import { cn } from "@/lib/utils";

type Step = "pick" | "details" | "fallback";

/** Times older than this are asked for again when the visitor comes back to the tab. */
const STALE_MS = 3 * 60_000;

const noDetails: BookingDetails = { name: "", email: "", about: "" };

async function fetchSlots(from: string): Promise<Slot[]> {
  const ask = async () => {
    const res = await fetch(`/api/booking/slots?from=${from}`);
    if (!res.ok) throw new Error(String(res.status));
    return ((await res.json()) as { slots: Slot[] }).slots;
  };
  try {
    return await ask();
  } catch {
    await new Promise((done) => setTimeout(done, 1200));
    return ask();
  }
}

/**
 * The booking card: pick a time, leave your details, booked. Our own calendar
 * on Cal.com's times (lib/calcom.ts). Whenever ours can't do the job, because
 * Cal.com's API is down or a booking didn't go through, Cal.com's own calendar
 * takes its place with whatever was typed already in it.
 */
export function BookingCard() {
  const { booked, setBooked } = useBooking();

  // The visitor's clock. Unknown until the browser says, so the server and the
  // first paint show empty squares.
  const [detected, setDetected] = useState("");
  const [zone, setZone] = useState("");
  const [hour12, setHour12] = useState(false);
  const [now, setNow] = useState(0);
  const [openedAt, setOpenedAt] = useState(0);

  const [step, setStep] = useState<Step>("pick");
  const [page, setPage] = useState(0);
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  /** Open times by the day they were asked from. */
  const [loaded, setLoaded] = useState<Record<string, Slot[]>>({});

  const [details, setDetails] = useState(noDetails);
  const [wrong, setWrong] = useState<BookingField[]>([]);
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const card = useRef<HTMLDivElement>(null);
  const loadedAt = useRef(0);

  useEffect(() => {
    const own = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    setDetected(own);
    setZone(own);
    setHour12(new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12 === true);
    setNow(Date.now());
    setOpenedAt(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 20_000);
    return () => clearInterval(tick);
  }, []);

  const today = zone ? dayKey(now, zone) : "";
  // The first screen can start this week or next, and both are in the first answer.
  const firstFrom = today && addDays(mondayOf(today), -1);
  const first = loaded[firstFrom];
  const monday = useMemo(
    () => today && addDays(firstMonday(today, first ? slotsByDay(first, zone).keys() : []), page * WEEKS * 7),
    [today, first, zone, page],
  );
  const from = page === 0 ? firstFrom : monday && addDays(monday, -1);
  const days = useMemo(() => (monday ? screenDays(monday) : []), [monday]);
  const slots = loaded[from];
  const open = useMemo(
    () => (slots ? slotsByDay(slots.filter((s) => Date.parse(s.start) > now), zone) : null),
    [slots, now, zone],
  );
  const day = pickedDay && open?.has(pickedDay) ? pickedDay : (open && days.find((d) => open.has(d))) || null;

  const load = useCallback(async (key: string, quietly = false) => {
    try {
      const fresh = await fetchSlots(key);
      loadedAt.current = Date.now();
      setLoaded((all) => ({ ...all, [key]: fresh }));
    } catch {
      if (!quietly) setStep((s) => (s === "pick" ? "fallback" : s));
    }
  }, []);

  const asked = useRef(new Set<string>());
  useEffect(() => {
    if (!from || slots || asked.current.has(from)) return;
    asked.current.add(from);
    void load(from);
  }, [from, slots, load]);

  // Someone who left the tab open sees what's open now, not when they left.
  useEffect(() => {
    const onReturn = () => {
      if (document.visibilityState !== "visible" || !slots || Date.now() - loadedAt.current < STALE_MS) return;
      setNow(Date.now());
      void load(from, true);
    };
    document.addEventListener("visibilitychange", onReturn);
    return () => document.removeEventListener("visibilitychange", onReturn);
  }, [from, slots, load]);

  // The keyboard follows the step, and on a phone so does the screen.
  const shown = useRef<Step>(step);
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    const el = card.current;
    if (!el) return;
    const target =
      step === "details"
        ? el.querySelector<HTMLElement>("#booking-details")
        : step === "pick"
          ? (el.querySelector<HTMLElement>("[data-chosen-time]") ?? el.querySelector<HTMLElement>("[data-tab-on]"))
          : null;
    target?.focus({ preventScroll: true });
    // Its top is under the nav, or off the screen
    if (el.getBoundingClientRect().top < 72) el.scrollIntoView();
  }, [step]);

  function pick(next: Slot) {
    setSlot(next);
    setProblem(null);
    setSent(false);
    setStep("details");
  }

  async function book(fax: string) {
    if (!slot) return;
    // Nothing left the browser, so trying again is safe.
    if (!navigator.onLine) {
      setProblem(booking.problems.offline);
      return;
    }
    setPending(true);
    setProblem(null);
    let result: BookingResult;
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...details, start: slot.start, zone, from, ts: String(openedAt), fax }),
      });
      if (!res.ok) throw new Error(String(res.status));
      result = (await res.json()) as BookingResult;
    } catch {
      result = { status: "unsure" };
    }
    setPending(false);

    if (result.status === "booked") {
      trackLead("book-a-call");
      const call = { ...result.booking, zone, hour12 };
      keepBooking(call);
      setBooked({ ...call, fresh: true });
    } else if (result.status === "taken") {
      const { slots: left } = result;
      setProblem(booking.problems.taken.replace("{time}", timeOf(slot.start, zone, hour12)));
      setPickedDay(dayKey(slot.start, zone));
      setLoaded((all) => ({ ...all, [from]: left }));
      setSlot(null);
      setStep("pick");
    } else if (result.status === "invalid") {
      setWrong(result.fields);
      card.current?.querySelector<HTMLElement>(`[name="${result.fields[0]}"]`)?.focus();
    } else if (result.status === "unsure") {
      setSent(true);
      setProblem(booking.problems.unsure);
    } else {
      setStep("fallback");
    }
  }

  const shell = cn(
    "tone-light scroll-mt-[calc(5rem+var(--announce-h))] overflow-clip rounded-card border-3 border-white/35 bg-light-bg bg-clip-padding text-left text-light-text",
  );

  if (booked) {
    return (
      <section id="calendar" aria-label={booking.regionLabel} className={shell}>
        <Booked call={booked} />
      </section>
    );
  }

  const [starts, ends] = slot ? timeRange(slot.start, slot.end, zone, hour12) : ["", ""];
  const minutes = slots?.[0] ? Math.round((Date.parse(slots[0].end) - Date.parse(slots[0].start)) / 60_000) : null;
  const facts = [
    // Room for it while the times load, gone if there turn out to be none
    ...(minutes || !slots
      ? [{ icon: "clock", label: booking.length.replace("{minutes}", String(minutes ?? "")), ready: minutes !== null }]
      : []),
    { icon: "video", label: booking.place, ready: true },
  ];

  return (
    <section
      ref={card}
      // Anchor target for every "Book a call" link that points at this page.
      id="calendar"
      aria-label={booking.regionLabel}
      className={shell}
    >
      {step === "fallback" ? (
        <Fallback details={details} slot={slot} />
      ) : (
        <div className="flex flex-col lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div
            className={cn(
              "border-light-border p-4 sm:p-6 lg:border-r lg:p-7",
              step === "pick" ? "max-lg:order-last max-lg:border-t" : "max-lg:border-b",
            )}
          >
            <div className={cn("lg:mb-7", step === "details" && "max-lg:hidden")}>
              <Person />
            </div>
            <MorphPanels active={step}>
              {step === "details" && slot ? (
                <div>
                  <h2 className="font-display text-[1.25rem] font-medium leading-snug tracking-tight">
                    {dayName(dayKey(slot.start, zone))}
                  </h2>
                  <p className="mt-0.5 tabular-nums">
                    {booking.details.time.replace("{start}", starts).replace("{end}", ends)}{" "}
                    <span className="text-light-muted lg:block">
                      {booking.details.zone.replace("{city}", zoneCity(zone))}
                    </span>
                  </p>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => {
                      setProblem(null);
                      setSent(false);
                      setStep("pick");
                    }}
                    className="-mb-2 inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition hover:text-accent disabled:opacity-50 lg:mb-0"
                  >
                    {booking.details.change}
                  </button>
                </div>
              ) : (
                <h2 className="font-display text-[1.25rem] font-medium leading-snug tracking-tight max-lg:sr-only">
                  {booking.title}
                </h2>
              )}
              {step === "pick" ? (
                <>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem] mt-3.5 lg:flex-col lg:gap-y-2.5">
                    {facts.map((f) => (
                      <li key={f.icon} className={cn("flex items-center gap-2.5", !f.ready && "invisible")}>
                        <FeatureIcon name={f.icon} className="h-[18px] w-[18px] shrink-0 text-light-muted" />
                        {f.label}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-col gap-y-2.5 border-t border-light-border pt-6 text-[0.9375rem] max-lg:hidden">
                    {booking.promises.map((promise) => (
                      <li key={promise} className="flex items-center gap-2.5">
                        <FeatureIcon name="check" className="h-[18px] w-[18px] shrink-0 text-light-muted" />
                        {promise}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </MorphPanels>
          </div>

          <div className="flex min-w-0 flex-col">
            {step === "pick" && problem ? (
              <p role="alert" className="border-b border-light-border bg-light-surface px-4 py-3 font-medium sm:px-6">
                {problem}
              </p>
            ) : null}
            {/* As tall as the card, so the rule between the panes reaches its foot */}
            <MorphPanels active={step} className="flex-1 *:h-full">
              {step === "pick" ? (
                <PickTime
                  days={days}
                  today={today}
                  open={open}
                  day={day}
                  slot={slot}
                  page={page}
                  zone={zone}
                  detected={detected}
                  hour12={hour12}
                  now={now}
                  onDay={setPickedDay}
                  onSlot={pick}
                  onPage={(next) => {
                    setPickedDay(null);
                    setPage(next);
                  }}
                  onZone={(next) => {
                    setPickedDay(null);
                    setZone(next);
                  }}
                />
              ) : (
                <CallDetails
                  details={details}
                  wrong={wrong}
                  pending={pending}
                  problem={problem}
                  sent={sent}
                  onChange={(patch) => setDetails((d) => ({ ...d, ...patch }))}
                  onWrong={setWrong}
                  onSubmit={book}
                />
              )}
            </MorphPanels>
          </div>
        </div>
      )}
      <noscript>
        <a href={`https://cal.com/${booking.calLink}`} className="block p-6 text-center font-medium underline">
          {booking.pick.noScript}
        </a>
      </noscript>
    </section>
  );
}

/** Cal.com's own calendar, filled in with whatever they'd typed. */
function Fallback({ details, slot }: { details: BookingDetails; slot: Slot | null }) {
  const c = booking.fallback;
  const prefill = {
    ...(details.name && { name: details.name }),
    ...(details.email && { email: details.email }),
    ...(details.email && eventFields(details)),
    ...(slot && { month: slot.start.slice(0, 7), date: slot.start.slice(0, 10) }),
  };
  return (
    <>
      <p
        role="status"
        className="flex flex-wrap items-center justify-between gap-x-6 border-b border-light-border bg-light-surface px-4 py-1.5 font-medium sm:px-6"
      >
        <span className="py-1.5">{c.body}</span>
        <a
          href={`https://cal.com/${booking.calLink}`}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center underline underline-offset-4 transition hover:text-accent"
        >
          {c.link}
        </a>
      </p>
      <div className="min-h-[480px] p-2 md:min-h-[560px]">
        <BookingCalendar calLink={booking.calLink} prefill={prefill} />
      </div>
    </>
  );
}
