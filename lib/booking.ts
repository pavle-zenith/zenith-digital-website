/**
 * The booking calendar's date arithmetic, shared by the browser and the
 * server. Pure, so it is tested on its own (lib/booking.test.mjs).
 *
 * Times travel as UTC ISO strings and are only turned into a day and an hour
 * in the visitor's time zone, so a 14:40 slot in Belgrade lands on the right
 * day in Sydney. Days are "YYYY-MM-DD" keys; arithmetic on them runs in UTC,
 * where every day has 24 hours.
 */

export type Slot = { start: string; end: string };

/** Weeks on screen at once. */
export const WEEKS = 4;
/** How far ahead the arrows go, in screens of WEEKS. */
export const MAX_PAGES = 3;
/**
 * Days asked for at once. A screen, plus the week it may skip (see
 * `firstMonday`), plus a day either side for time zones.
 */
export const RANGE_DAYS = WEEKS * 7 + 9;

const DAY_MS = 86_400_000;

export const isDayKey = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().startsWith(value);

export function addDays(key: string, days: number): string {
  return new Date(Date.parse(key) + days * DAY_MS).toISOString().slice(0, 10);
}

/** The Monday on or before a day. */
export function mondayOf(key: string): string {
  return addDays(key, -((new Date(key).getUTCDay() + 6) % 7));
}

const formats = new Map<string, Intl.DateTimeFormat>();
function format(zone: string, name: string, options: Intl.DateTimeFormatOptions) {
  const id = `${zone}|${name}`;
  let f = formats.get(id);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { ...options, timeZone: zone });
    formats.set(id, f);
  }
  return f;
}

export function isZone(zone: string): boolean {
  if (!zone || zone.length > 60) return false;
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

/** The calendar day an instant falls on in a time zone. */
export function dayKey(when: string | number | Date, zone: string): string {
  const parts = format(zone, "day", { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(when));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function clock(when: string | number | Date, zone: string): { hour: number; minute: string } {
  const parts = format(zone, "clock", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(when));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return { hour: Number(get("hour")), minute: get("minute") };
}

/** "14:40", or "2:40 pm" for a visitor whose own clock runs on twelve hours. */
export function timeOf(when: string | number | Date, zone: string, hour12: boolean): string {
  const { hour, minute } = clock(when, zone);
  if (!hour12) return `${String(hour).padStart(2, "0")}:${minute}`;
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "am" : "pm"}`;
}

/** Start and end, with one "pm" when both are: "12:00" and "12:20 pm". */
export function timeRange(start: string, end: string, zone: string, hour12: boolean): [string, string] {
  const from = timeOf(start, zone, hour12);
  const to = timeOf(end, zone, hour12);
  return [hour12 && from.slice(-2) === to.slice(-2) ? from.slice(0, -3) : from, to];
}

export type DayPart = "early" | "morning" | "afternoon" | "evening";
export const DAY_PARTS: DayPart[] = ["early", "morning", "afternoon", "evening"];

/** Before 7:00 has its own name: three in the morning isn't "Morning". */
export function dayPart(when: string, zone: string): DayPart {
  const { hour } = clock(when, zone);
  if (hour < 7) return "early";
  if (hour < 12) return "morning";
  return hour < 17 ? "afternoon" : "evening";
}

/** Open times by the day they fall on in the visitor's time zone, in order. */
export function slotsByDay(slots: Slot[], zone: string): Map<string, Slot[]> {
  const days = new Map<string, Slot[]>();
  for (const slot of [...slots].sort((a, b) => Date.parse(a.start) - Date.parse(b.start))) {
    const key = dayKey(slot.start, zone);
    const day = days.get(key);
    if (day) day.push(slot);
    else days.set(key, [slot]);
  }
  return days;
}

/**
 * The Monday the calendar starts on: this week's, unless nothing is left in
 * it. On a Friday with no weekend times that would be a whole row of closed
 * days, so it starts on the next week that has an open one, if that's next week.
 */
export function firstMonday(today: string, days: Iterable<string>): string {
  const monday = mondayOf(today);
  const open = [...days].filter((d) => d >= today).sort()[0];
  return open && mondayOf(open) === addDays(monday, 7) ? addDays(monday, 7) : monday;
}

/** The 28 days of one screen, from its Monday. */
export const screenDays = (monday: string) => Array.from({ length: WEEKS * 7 }, (_, i) => addDays(monday, i));

/** A day key to words: "Tuesday 29 December", or "Tue 29 Dec" when short. */
export function dayName(key: string, short = false): string {
  const parts = format("UTC", short ? "short" : "long", {
    weekday: short ? "short" : "long",
    day: "numeric",
    month: short ? "short" : "long",
  }).formatToParts(new Date(key));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday")} ${get("day")} ${get("month").replace("Sept", "Sep")}`;
}

/** "Dec" for a day key. */
export const monthName = (key: string) =>
  format("UTC", "month", { month: "short" }).format(new Date(key)).replace("Sept", "Sep");

/** Browsers still report some cities under names they gave up. */
const RENAMED: Record<string, string> = {
  Calcutta: "Kolkata",
  Katmandu: "Kathmandu",
  Kiev: "Kyiv",
  Rangoon: "Yangon",
  Saigon: "Ho Chi Minh City",
};

/** "America/Argentina/Buenos_Aires" to "Buenos Aires". */
export function zoneCity(zone: string): string {
  const city = (zone.split("/").pop() ?? zone).replaceAll("_", " ");
  return RENAMED[city] ?? city;
}

/** "GMT+1". Empty where the browser can't say. */
export function zoneOffset(zone: string, when: number | Date): string {
  try {
    return (
      new Intl.DateTimeFormat("en-GB", { timeZone: zone, timeZoneName: "shortOffset" })
        .formatToParts(new Date(when))
        .find((p) => p.type === "timeZoneName")?.value ?? ""
    );
  } catch {
    return "";
  }
}

/* -------------------------------------------------------------------- *
 * Add to calendar. No name or email in any of it.
 * -------------------------------------------------------------------- */

export type CalendarEvent = Slot & { title: string; details: string; location: string };

const compact = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function googleLink(e: CalendarEvent): string {
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${compact(e.start)}/${compact(e.end)}`,
    details: e.details,
    location: e.location,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function outlookLink(e: CalendarEvent): string {
  const q = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: e.title,
    startdt: new Date(e.start).toISOString(),
    enddt: new Date(e.end).toISOString(),
    body: e.details,
    location: e.location,
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${q}`;
}

const escapeText = (text: string) => text.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");

/** Lines over 75 bytes have to be folded. Everything here is plain ASCII. */
const fold = (line: string) => line.match(/^.{1,74}|.{1,73}/g)?.join("\r\n ") ?? line;

/**
 * The file Apple Calendar opens. `uid` is the one in Cal.com's own invite, so
 * a calendar that already took the invite updates it rather than add a second.
 */
export function icsFile(e: CalendarEvent & { uid: string; now: number }): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Zenith Digital//Book a call//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.uid}`,
    `DTSTAMP:${compact(new Date(e.now).toISOString())}`,
    `DTSTART:${compact(e.start)}`,
    `DTEND:${compact(e.end)}`,
    `SUMMARY:${escapeText(e.title)}`,
    `DESCRIPTION:${escapeText(e.details)}`,
    `LOCATION:${escapeText(e.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
}

/** Cal.com's own ids. Anything else never reaches a link or a file. */
export const isBookingUid = (value: string) => /^[A-Za-z0-9_-]{8,64}$/.test(value);

export const isMeetLink = (value: string) => /^https:\/\/meet\.google\.com\/[a-z0-9-]{6,20}$/.test(value);
