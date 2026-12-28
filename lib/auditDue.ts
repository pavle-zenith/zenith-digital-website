/**
 * The free audit's delivery date: two working days after submission, counted
 * in Belgrade, skipping weekends and the days off listed in
 * content/free-website-audit.ts. Pure, so it is tested on its own
 * (lib/auditDue.test.mjs). Worked out once, in the server action, and kept
 * with the submission, so refreshing the thank-you page never moves it.
 */

const TZ = "Europe/Belgrade";

/** The calendar date in Belgrade at `now`, as YYYY-MM-DD. */
export function belgradeDate(now: Date): string {
  // en-CA formats as 2026-12-28.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** "2026-12-30" -> "Wednesday 30 December". */
export function dueLabel(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).formatToParts(new Date(`${iso}T12:00:00Z`));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday")} ${get("day")} ${get("month")}`;
}

/**
 * The delivery date for a request made at `now`. `daysOff` are YYYY-MM-DD
 * dates that don't count as working days.
 */
export function auditDueDate(
  now: Date,
  daysOff: readonly string[] = [],
  workingDays = 2,
): { iso: string; label: string } {
  const off = new Set(daysOff);
  // Walk calendar days at noon UTC, which never crosses a date boundary.
  const day = new Date(`${belgradeDate(now)}T12:00:00Z`);
  let left = workingDays;
  while (left > 0) {
    day.setUTCDate(day.getUTCDate() + 1);
    const iso = day.toISOString().slice(0, 10);
    const weekday = day.getUTCDay();
    if (weekday !== 0 && weekday !== 6 && !off.has(iso)) left--;
  }
  const iso = day.toISOString().slice(0, 10);
  return { iso, label: dueLabel(iso) };
}
