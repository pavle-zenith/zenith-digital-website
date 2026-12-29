/** The booking calendar and what it sends to Cal.com. Run with `npm test`. */
import { test, afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  addDays, dayKey, dayName, dayPart, firstMonday, googleLink, icsFile, isDayKey, isZone, mondayOf, outlookLink,
  screenDays, slotsByDay, timeOf, timeRange, zoneCity,
} from "./booking.ts";
import { eventFields, readRequest, wrongFields } from "./bookingRequest.ts";
import { bookCall } from "./calcom.ts";

const slot = (start) => ({ start, end: new Date(Date.parse(start) + 20 * 60_000).toISOString() });
// Thursday 14:40 in Belgrade
const thursday = slot("2027-01-07T13:40:00.000Z");

test("a time lands on the visitor's own day and clock", () => {
  const seen = (zone, twelve = false) => [dayKey(thursday.start, zone), timeOf(thursday.start, zone, twelve), dayPart(thursday.start, zone)];
  assert.deepEqual(seen("Europe/Belgrade"), ["2027-01-07", "14:40", "afternoon"]);
  assert.deepEqual(seen("Europe/London"), ["2027-01-07", "13:40", "afternoon"]);
  assert.deepEqual(seen("America/New_York", true), ["2027-01-07", "8:40 am", "morning"]);
  assert.deepEqual(seen("America/Los_Angeles", true), ["2027-01-07", "5:40 am", "early"]);
  // The next day in Sydney, and just past midnight
  assert.deepEqual(seen("Australia/Sydney"), ["2027-01-08", "00:40", "early"]);
  assert.equal(timeOf(thursday.start, "Australia/Sydney", true), "12:40 am");
  assert.equal(timeOf("2027-01-07T11:00:00Z", "Europe/Belgrade", true), "12:00 pm");
  assert.deepEqual(timeRange("2027-01-07T11:00:00Z", "2027-01-07T11:20:00Z", "Europe/Belgrade", true), ["12:00", "12:20 pm"]);
  assert.deepEqual(timeRange("2027-01-07T10:50:00Z", "2027-01-07T11:10:00Z", "Europe/Belgrade", true), ["11:50 am", "12:10 pm"]);
});

test("clock changes move the hour, not the day", () => {
  // Europe goes to summer time on 28 March 2027, America on the 14th
  assert.equal(timeOf("2027-03-15T13:40:00Z", "America/New_York", false), "09:40");
  assert.equal(timeOf("2027-03-29T12:40:00Z", "Europe/Belgrade", false), "14:40");
  assert.equal(addDays("2027-03-28", 1), "2027-03-29");
});

test("times are grouped by day, in order", () => {
  const late = slot("2027-01-07T14:00:00.000Z");
  const days = slotsByDay([late, thursday], "Europe/London");
  assert.deepEqual([...days], [["2027-01-07", [thursday, late]]]);
  assert.deepEqual([...slotsByDay([late, thursday], "Australia/Sydney").keys()], ["2027-01-08"]);
});

test("the calendar starts on a week with something open", () => {
  assert.equal(mondayOf("2027-01-03"), "2026-12-28"); // a Sunday
  assert.equal(mondayOf("2026-12-28"), "2026-12-28");
  assert.equal(firstMonday("2026-12-29", ["2026-12-30"]), "2026-12-28");
  assert.equal(firstMonday("2027-01-01", ["2027-01-04"]), "2027-01-04"); // Friday, nothing left
  assert.equal(firstMonday("2027-01-01", ["2026-12-31", "2027-01-04"]), "2027-01-04");
  assert.equal(firstMonday("2026-12-29", ["2027-01-19"]), "2026-12-28"); // a long break
  assert.equal(firstMonday("2026-12-29", []), "2026-12-28");
  const days = screenDays("2026-12-28");
  assert.deepEqual([days.length, days[0], days[27]], [28, "2026-12-28", "2027-01-24"]);
});

test("names", () => {
  assert.equal(dayName("2026-12-29"), "Tuesday 29 December");
  assert.equal(dayName("2026-09-01", true), "Tue 1 Sep");
  assert.equal(zoneCity("America/Argentina/Buenos_Aires"), "Buenos Aires");
  assert.equal(zoneCity("Asia/Calcutta"), "Kolkata");
  assert.ok(isZone("Europe/Belgrade"));
  for (const bad of ["", "Nowhere/Here", "x".repeat(80)]) assert.ok(!isZone(bad), bad);
  assert.ok(isDayKey("2026-12-29"));
  for (const bad of ["2026-13-01", "2026-02-30", "29-12-2026", "2026-12-29T00:00"]) assert.ok(!isDayKey(bad), bad);
});

test("calendar links and file", () => {
  const event = { ...thursday, title: "Website call", details: "Join; here, now", location: "Google Meet" };
  assert.match(googleLink(event), /dates=20270107T134000Z%2F20270107T140000Z/);
  assert.match(outlookLink(event), /startdt=2027-01-07T13%3A40%3A00\.000Z/);
  const file = icsFile({ ...event, details: `${event.details} ${"long ".repeat(30)}`, uid: "abc@Cal.com", now: 0 });
  assert.match(file, /\r\nUID:abc@Cal\.com\r\n/);
  assert.match(file, /DTSTART:20270107T134000Z\r\nDTEND:20270107T140000Z/);
  assert.match(file, /DESCRIPTION:Join\\; here\\, now/);
  for (const line of file.split("\r\n")) assert.ok(line.length <= 75, line);
  assert.ok(file.endsWith("END:VCALENDAR\r\n"));
});

const now = Date.parse("2026-12-29T09:00:00Z");
const typed = {
  start: "2027-01-07T13:40:00.000Z", zone: "Europe/London", from: "2026-12-27", ts: "1", name: " Test ", email: "test@example.com",
  about: "example.com, we need more enquiries",
};

test("only a sane request gets through", () => {
  const request = readRequest(typed, now);
  assert.equal(request.name, "Test");
  for (const patch of [{ start: "soon" }, { start: "2020-01-01" }, { start: "2030-01-01" }, { zone: "Mars" }, { zone: 4 }]) {
    assert.equal(readRequest({ ...typed, ...patch }, now), null, JSON.stringify(patch));
  }
  assert.equal(readRequest(null, now), null);
  assert.equal(readRequest({ ...typed, about: "x".repeat(5000) }, now).about.length, 1000);
  assert.deepEqual(wrongFields({ name: " ", email: "nope" }), ["name", "email"]);
  assert.deepEqual(wrongFields({ name: "A", email: "a@b.co" }), []);
});

test("answers go into the event's own fields", () => {
  assert.deepEqual(eventFields(readRequest(typed, now)), {
    title: "Free website call",
    Website: "https://example.com/",
    notes: "example.com, we need more enquiries",
  });
  const fields = (about) => eventFields({ about });
  assert.deepEqual(fields(""), { title: "Free website call" });
  assert.deepEqual(fields(" https://www.example.co.uk/a?b=1 "), { title: "Free website call", Website: "https://www.example.co.uk/a?b=1" });
  for (const about of ["A new website for our clinic", "me@example.com", "e.g. a shop", "We have example.com"]) {
    assert.deepEqual(fields(about), { title: "Free website call", notes: about });
  }
});

const realFetch = globalThis.fetch;
const realError = console.error;
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
});

/** Cal.com, pretending: what a booking gets back, then what's open afterwards. */
function pretend(booking, open) {
  console.error = () => {};
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), ...init });
    const answer = init.method === "POST" ? booking : open;
    if (answer instanceof Error) throw answer;
    return Response.json(answer.body, { status: answer.status ?? 200 });
  };
  return calls;
}
const times = (...starts) => ({ body: { data: { "2027-01-07": starts.map(slot) } } });
const confirmed = {
  status: 201,
  body: {
    status: "success",
    data: {
      uid: "bk_1234567890", status: "accepted", start: thursday.start, end: thursday.end,
      icsUid: "bk_1234567890@Cal.com", location: "https://meet.google.com/abc-defg-hij",
    },
  },
};

test("booked only when Cal.com says accepted", async () => {
  const calls = pretend(confirmed, times());
  const result = await bookCall(readRequest(typed, now));
  assert.deepEqual(result, {
    status: "booked",
    booking: { ...thursday, uid: "bk_1234567890", icsUid: "bk_1234567890@Cal.com", meet: "https://meet.google.com/abc-defg-hij" },
  });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].headers["cal-api-version"], "2026-02-25");
  const sent = JSON.parse(calls[0].body);
  assert.deepEqual(sent.attendee, { name: "Test", email: "test@example.com", timeZone: "Europe/London", language: "en" });
  assert.equal(sent.start, thursday.start);
  assert.equal(sent.username, "pavle-zenith");
  assert.equal(sent.eventTypeSlug, "discovery-call");

  pretend({ status: 201, body: { data: { ...confirmed.body.data, status: "pending" } } }, times());
  assert.equal((await bookCall(readRequest(typed, now))).status, "unsure");
});

test("a no, an error and silence each mean what the open times say", async () => {
  const request = readRequest(typed, now);
  const other = "2027-01-07T14:00:00.000Z";
  const no = { status: 400, body: { error: { message: "no" } } };
  const cases = [
    [no, times(other), "taken"],
    [no, times(typed.start, other), "fallback"],
    [no, new Error("down"), "fallback"],
    [{ status: 500, body: {} }, times(typed.start), "fallback"],
    [{ status: 500, body: {} }, times(other), "unsure"],
    [new Error("timeout"), times(typed.start), "fallback"],
    [new Error("timeout"), times(other), "unsure"],
    [new Error("timeout"), new Error("down"), "unsure"],
  ];
  for (const [booking, open, status] of cases) {
    const calls = pretend(booking, open);
    const result = await bookCall(request);
    assert.equal(result.status, status);
    assert.equal(calls.filter((c) => c.method === "POST").length, 1, "sent once, whatever happens");
    if (status === "taken") assert.deepEqual(result.slots, [slot(other)]);
  }
});

test("nothing wrong is ever sent", async () => {
  const calls = pretend(confirmed, times());
  assert.deepEqual(await bookCall({ ...readRequest(typed, now), email: "nope" }), { status: "invalid", fields: ["email"] });
  assert.equal(calls.length, 0);
});
