"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useBooking } from "@/components/sections/booking/BookingProvider";
import { STEPS, type BookingStep } from "@/components/sections/booking/BookingSteps";
import { booking } from "@/content/book-a-call";
import { trackLead } from "@/lib/analytics";
import { addDays, dayKey, firstMonday, mondayOf, screenDays, slotsByDay, timeOf, WEEKS, type Slot } from "@/lib/booking";
import type { BookingDetails, BookingField, BookingResult } from "@/lib/bookingRequest";
import { PHONE, useMedia } from "@/lib/useMedia";

type Step = BookingStep | "fallback";

/** The step a phone's history entry stands for. */
const entryStep = (state: unknown) => (state as { zdBooking?: BookingStep } | null)?.zdBooking;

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
 * Everything a booking calendar knows and does, for the two that look
 * different: the card on /book-a-call and the panel on /services/website-and-seo.
 *
 * Our own calendar on Cal.com's times (lib/calcom.ts). Whenever ours can't do
 * the job, because Cal.com's API is down or a booking didn't go through, the
 * step is "fallback" and Cal.com's own calendar takes its place.
 */
export function useBookingFlow({
  together = false,
  enabled = true,
}: {
  /** The day and the time stay on one screen on phones too. */
  together?: boolean;
  /** False until it's worth asking for times: far down a long page, not yet. */
  enabled?: boolean;
} = {}) {
  const { booked, setBooked } = useBooking();

  // The visitor's clock. Unknown until the browser says, so the server and the
  // first paint show empty squares.
  const [detected, setDetected] = useState("");
  const [zone, setZone] = useState("");
  const [hour12, setHour12] = useState(false);
  const [now, setNow] = useState(0);
  const [openedAt, setOpenedAt] = useState(0);

  const phone = useMedia(PHONE);
  /** The day and the time are a screen each. */
  const split = phone && !together;
  const [asStep, setStep] = useState<Step>("day");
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
    if (!enabled) return;
    const own = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    setDetected(own);
    setZone(own);
    setHour12(new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12 === true);
    setNow(Date.now());
    setOpenedAt(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 20_000);
    return () => clearInterval(tick);
  }, [enabled]);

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

  // The day's last time went while they were looking at it: back to the calendar.
  const step = split && asStep === "time" && open && day !== pickedDay ? "day" : asStep;
  const picking = step === "day" || step === "time";

  const load = useCallback(async (key: string, quietly = false) => {
    try {
      const fresh = await fetchSlots(key);
      loadedAt.current = Date.now();
      setLoaded((all) => ({ ...all, [key]: fresh }));
    } catch {
      if (!quietly) setStep((s) => (s === "details" ? s : "fallback"));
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
    const find = (selector: string) => el.querySelector<HTMLElement>(selector);
    const target =
      step === "details"
        ? find("#booking-details")
        : step === "time"
          ? (find("[data-chosen-time]") ?? find(split ? "#booking-day" : "[data-tab-on]"))
          : step === "day"
            ? find("[data-tab-on]")
            : null;
    target?.focus({ preventScroll: true });
    // On a phone a new step gets the whole screen. Anywhere else, only when
    // the card's top is under the nav or off the screen.
    const own = phone && ((split && step === "time") || step === "details");
    if (own || el.getBoundingClientRect().top < 72) el.scrollIntoView();
  }, [step, phone, split]);

  /** On to the next step. */
  function go(to: BookingStep) {
    setProblem(null);
    setSent(false);
    setStep(to);
    if (!phone) return;
    const { state } = window.history;
    if (entryStep(state) === to) return;
    if (!entryStep(state)) window.history.replaceState({ ...state, zdBooking: step }, "");
    window.history.pushState({ ...window.history.state, zdBooking: to }, "");
  }

  /** Back to an earlier one, and the phone's history with it. */
  function back(to: BookingStep) {
    setStep(to);
    if (entryStep(window.history.state) !== step) return;
    window.history.go(STEPS.indexOf(to) - STEPS.indexOf(step as BookingStep));
  }

  function change(to: BookingStep) {
    setProblem(null);
    setSent(false);
    back(to);
  }

  // The phone's back and forward, never to a step with nothing picked for it.
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const to = entryStep(event.state);
      if (!to) return;
      setStep(to === "details" && !slot ? "time" : to);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [slot]);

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
      setBooked({ ...result.booking, zone, hour12 });
    } else if (result.status === "taken") {
      const { slots: left } = result;
      setProblem(booking.problems.taken.replace("{time}", timeOf(slot.start, zone, hour12)));
      setPickedDay(dayKey(slot.start, zone));
      setLoaded((all) => ({ ...all, [from]: left }));
      setSlot(null);
      back("time");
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

  return {
    card,
    booked,
    phone,
    step,
    picking,
    today,
    days,
    slots,
    open,
    day,
    pickedDay,
    slot,
    page,
    zone,
    detected,
    hour12,
    now,
    details,
    wrong,
    pending,
    problem,
    sent,
    setPickedDay,
    setSlot,
    setPage,
    setZone,
    setDetails,
    setWrong,
    go,
    change,
    book,
  };
}
