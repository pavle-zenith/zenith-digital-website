/**
 * What the booking form sends, checked the same way in the browser and on the
 * server. Pure, so it is tested on its own (lib/booking.test.mjs).
 */
import { booking } from "../content/book-a-call";
import { isZone, MAX_PAGES, RANGE_DAYS, WEEKS, type Slot } from "./booking";
import { isEmail, normalizeUrl } from "./validators";

/** Only these can be wrong. */
export type BookingField = "name" | "email";

export type BookingDetails = {
  name: string;
  email: string;
  /** Their website, or what they need: one box for people with a site and without. */
  about: string;
};

export type BookingRequest = BookingDetails & {
  start: string;
  zone: string;
  /** The Monday of the screen they picked from, so fresh times can come back. */
  from: string;
  /** When the calendar opened, for the spam check's minimum fill time. */
  ts: string;
};

/** What Cal.com confirmed. */
export type Booked = Slot & {
  uid: string;
  /** The id in the invite's calendar file. */
  icsUid: string;
  /** The Google Meet link, when it came back with the booking. */
  meet: string;
};

/** The same, with the clock the visitor picked it on. Gone after a refresh: the invite is in their inbox. */
export type BookedCall = Booked & { zone: string; hour12: boolean };

export type BookingResult =
  | { status: "booked"; booking: Booked }
  /** Gone while they were typing. `slots` is what's open now. */
  | { status: "taken"; slots: Slot[] }
  | { status: "invalid"; fields: BookingField[] }
  /** Not booked, and we can't book it: Cal.com's own calendar takes over. */
  | { status: "fallback" }
  /** Sent, but no answer. It may exist, so nothing sends it again. */
  | { status: "unsure" };

export function wrongFields(d: Pick<BookingDetails, BookingField>): BookingField[] {
  const wrong: BookingField[] = [];
  if (!d.name.trim()) wrong.push("name");
  if (!isEmail(d.email.trim())) wrong.push("email");
  return wrong;
}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Anything from the network to a request with sane values, or null when it can't be one. */
export function readRequest(raw: unknown, now: number): BookingRequest | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const at = Date.parse(text(r.start, 40));
  const latest = now + (MAX_PAGES * WEEKS * 7 + RANGE_DAYS) * 86_400_000;
  // A time that has just passed still goes to Cal.com, whose no brings back fresh ones.
  if (Number.isNaN(at) || at < now - 86_400_000 || at > latest) return null;
  const zone = text(r.zone, 60);
  if (!isZone(zone)) return null;
  return {
    start: new Date(at).toISOString(),
    zone,
    from: text(r.from, 10),
    ts: text(r.ts, 20),
    name: text(r.name, 100),
    email: text(r.email, 200),
    about: text(r.about, 1000),
  };
}

const SITE = /^(https?:\/\/)?([\p{L}\d-]+\.)+\p{L}{2,}([/?#:]\S*)?$/iu;

/** The website, when that's what they started with: "acme.com, we need more leads". */
export function siteIn(about: string): string | null {
  const first = about.trim().split(/[\s,;]+/)[0].replace(/[.:]+$/, "");
  return SITE.test(first) ? normalizeUrl(first) : null;
}

/**
 * Their answers in the event's own fields, so there's nothing to set up in
 * Cal.com. The event asks for a title ("What is this meeting about?"), a
 * website and notes.
 */
export function eventFields({ about }: Pick<BookingDetails, "about">): Record<string, string> {
  const website = siteIn(about);
  const notes = about.trim();
  return {
    title: booking.title,
    ...(website && { Website: website }),
    // Only a website: it has its own field
    ...(notes && !(website && !/\s/.test(notes)) && { notes }),
  };
}
