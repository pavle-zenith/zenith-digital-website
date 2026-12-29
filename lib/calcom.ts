import { booking } from "@/content/book-a-call";
import { addDays, isBookingUid, isMeetLink, RANGE_DAYS, type Slot } from "@/lib/booking";
import {
  eventFields,
  wrongFields,
  type Booked,
  type BookingRequest,
  type BookingResult,
} from "@/lib/bookingRequest";

/**
 * Cal.com's API (v2), called from the server only. The event is public, so
 * neither reading its times nor booking one needs a key (their docs, and
 * checked against the live API on 28 Dec 2026). Without a key the limit is per
 * IP address, which is why open times are cached for a minute.
 *
 * Each endpoint has its own version header. Sent without one, Cal.com answers
 * in an older shape.
 */
const API = "https://api.cal.com/v2";
const VERSION = { slots: "2024-09-04", bookings: "2026-02-25" };
const SLOTS_TIMEOUT_MS = 8_000;
const BOOKING_TIMEOUT_MS = 20_000;

const [username, eventTypeSlug] = booking.calLink.split("/");

/** Every open time from a day on, for RANGE_DAYS. `fresh` skips the cache. */
export async function openSlots(from: string, fresh = false): Promise<Slot[]> {
  const query = new URLSearchParams({
    username,
    eventTypeSlug,
    start: from,
    end: addDays(from, RANGE_DAYS),
    timeZone: "UTC",
    format: "range",
  });
  const res = await fetch(`${API}/slots?${query}`, {
    headers: { "cal-api-version": VERSION.slots },
    signal: AbortSignal.timeout(SLOTS_TIMEOUT_MS),
    ...(fresh ? { cache: "no-store" } : { next: { revalidate: 60 } }),
  });
  if (!res.ok) throw new Error(`Cal.com slots: ${res.status}`);
  const { data } = (await res.json()) as { data?: Record<string, Slot[]> };
  if (!data) throw new Error("Cal.com slots: no data");
  return Object.values(data)
    .flat()
    .map(({ start, end }) => ({ start: new Date(start).toISOString(), end: new Date(end).toISOString() }));
}

type CalBooking = {
  uid: string;
  status: string;
  start: string;
  end: string;
  icsUid?: string | null;
  location?: string | null;
  meetingUrl?: string | null;
};

/**
 * Books one call. Only Cal.com's own "accepted" counts as booked. When it says
 * no, or nothing at all, the open times decide what that means:
 *
 *  - still open: it wasn't booked, so Cal.com's own calendar takes over
 *  - gone, after a no: somebody else has it
 *  - gone, after an error or silence: it may be theirs, so nobody tries again
 */
export async function bookCall(request: BookingRequest): Promise<BookingResult> {
  const wrong = wrongFields(request);
  if (wrong.length > 0) return { status: "invalid", fields: wrong };

  let refused = false;
  try {
    const res = await fetch(`${API}/bookings`, {
      method: "POST",
      headers: { "cal-api-version": VERSION.bookings, "content-type": "application/json" },
      signal: AbortSignal.timeout(BOOKING_TIMEOUT_MS),
      cache: "no-store",
      body: JSON.stringify({
        username,
        eventTypeSlug,
        start: request.start,
        attendee: { name: request.name, email: request.email, timeZone: request.zone, language: "en" },
        bookingFieldsResponses: eventFields(request),
      }),
    });
    if (res.ok) {
      const { data } = (await res.json()) as { data?: CalBooking };
      if (data?.status === "accepted" && isBookingUid(data.uid)) return { status: "booked", booking: confirmed(data) };
      console.error("bookCall: unexpected answer", { status: data?.status });
      return { status: "unsure" };
    }
    refused = res.status >= 400 && res.status < 500;
    // Their message only: the request itself holds the visitor's details.
    const problem = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    console.error(`bookCall: Cal.com said ${res.status}`, problem?.error?.message);
  } catch (error) {
    console.error("bookCall: no answer from Cal.com", error instanceof Error ? error.name : error);
  }

  try {
    const slots = await openSlots(request.from, true);
    if (slots.some((s) => s.start === request.start)) return { status: "fallback" };
    return refused ? { status: "taken", slots } : { status: "unsure" };
  } catch {
    return { status: refused ? "fallback" : "unsure" };
  }
}

function confirmed(b: CalBooking): Booked {
  const meet = [b.location, b.meetingUrl].find((link) => link && isMeetLink(link)) ?? "";
  return {
    uid: b.uid,
    icsUid: b.icsUid || `${b.uid}@Cal.com`,
    start: new Date(b.start).toISOString(),
    end: new Date(b.end).toISOString(),
    meet,
  };
}
