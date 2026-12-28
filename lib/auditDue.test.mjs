/**
 * Free audit delivery date tests. Run with `npm test`.
 *
 * Two working days in Belgrade time, skipping weekends and listed days off.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { auditDueDate, belgradeDate, dueLabel } from "./auditDue.ts";

test("Monday request is due Wednesday", () => {
  assert.deepEqual(auditDueDate(new Date("2026-12-28T10:00:00Z")), {
    iso: "2026-12-30",
    label: "Wednesday 30 December",
  });
});

test("Thursday request skips the weekend", () => {
  assert.equal(auditDueDate(new Date("2026-12-31T10:00:00Z")).iso, "2027-01-04");
});

test("Friday, Saturday and Sunday requests are all due by Tuesday at the latest", () => {
  assert.equal(auditDueDate(new Date("2027-01-01T10:00:00Z")).iso, "2027-01-05");
  assert.equal(auditDueDate(new Date("2027-01-02T10:00:00Z")).iso, "2027-01-05");
  assert.equal(auditDueDate(new Date("2027-01-03T10:00:00Z")).iso, "2027-01-05");
});

test("days off are skipped", () => {
  const off = ["2027-01-01", "2027-01-02", "2027-01-07"];
  // Thu 31 Dec: Fri 1 Jan is off, then the weekend, then Mon 4 and Tue 5.
  assert.equal(auditDueDate(new Date("2026-12-31T10:00:00Z"), off).iso, "2027-01-05");
  assert.equal(auditDueDate(new Date("2027-01-05T10:00:00Z"), off).iso, "2027-01-08");
});

test("the day is counted in Belgrade, not UTC", () => {
  // 23:30 UTC on Monday 28 Dec is already Tuesday 29 Dec in Belgrade.
  const late = new Date("2026-12-28T23:30:00Z");
  assert.equal(belgradeDate(late), "2026-12-29");
  assert.equal(auditDueDate(late).iso, "2026-12-31");
  // Summer time: 22:30 UTC on 30 June is 00:30 on 1 July in Belgrade.
  assert.equal(belgradeDate(new Date("2027-06-30T22:30:00Z")), "2027-07-01");
});

test("label reads weekday, day, month", () => {
  assert.equal(dueLabel("2027-01-04"), "Monday 4 January");
});
