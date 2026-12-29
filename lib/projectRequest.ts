import { websitePackage } from "@/content/packages";
import { has, labelOf, visibility, type Answers } from "@/lib/projectRequestForm";

/**
 * What makes a project request quotable (Docs/Project_Request_Handoff.md §10):
 * the likely scope, the flags that move price or date, and the assumptions to
 * state. Pure functions, no I/O. The server action turns their output into
 * the founder email and the stored row. Unit tests: lib/projectRequest.test.mjs
 * (`npm test`).
 *
 * Since 27 Nov 2026 the form asks four questions (need, size, deadline,
 * budget) and then the contact details, so the size band stands in for the
 * old page list, and what the form no longer asks is listed in the email as
 * things to check on the reply.
 *
 * The rule for unclear clients runs through all of it: every "Not sure"
 * becomes a stated assumption, and the quote goes out as a range.
 */

const WEEK = websitePackage("week").name;
const ZENITH = websitePackage("zenith").name;

const onlyNeed = (a: Answers, id: string) => a.need.length === 1 && a.need[0] === id;

/**
 * One line naming the likely project. Package names come from
 * content/packages.ts; no price ever appears in the email.
 */
export function suggestScope(a: Answers): string {
  const landingOrSeo = !visibility(a).size;
  let scope: string;

  if (onlyNeed(a, "landing")) scope = "Landing page";
  else if (has(a.need, "store")) scope = "Custom: store. Quote by hand.";
  else if (has(a.need, "migrate")) scope = "Custom: migration. Quote by hand.";
  else if (onlyNeed(a, "seo")) scope = "SEO only. Quote by hand.";
  else if (landingOrSeo) scope = "Landing page and SEO. Quote by hand.";
  else if (a.size === "13+") scope = "Custom. Quote by hand.";
  else if (a.size === "up-to-5") scope = WEEK;
  else scope = ZENITH;

  if (buildAssumptions(a).length) scope += " (range: unclear answers below)";
  return scope;
}

/** The Zenith or custom: the scopes a rushed deadline actually squeezes. */
function isLargeScope(scope: string): boolean {
  return scope.startsWith(ZENITH) || scope.startsWith("Custom");
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days from `today` to an ISO date, both read as UTC calendar days. */
export function daysUntil(isoDate: string, today: Date): number {
  const target = Date.parse(`${isoDate}T00:00:00Z`);
  const start = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target - start) / DAY_MS);
}

export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Short lines for anything that moves the price or the date. */
export function buildFlags(a: Answers, scope: string, today: Date = new Date()): string[] {
  const flags: string[] = [];
  const tight = ", tight for this scope";

  // What the short form no longer asks, for the reply to cover.
  if (has(a.need, "store")) flags.push("Store: ask the product count and where they sell now");
  if (has(a.need, "migrate") || has(a.need, "redesign")) {
    flags.push(`Current site: check the platform and the Google traffic worth keeping (${a.currentUrl || "address not given"})`);
  }

  const large = isLargeScope(scope);
  if (a.deadline === "asap") flags.push(`Deadline: ASAP${large ? tight : ""}`);
  if (a.deadline === "month") flags.push(`Deadline: within a month${large ? tight : ""}`);
  if (a.deadline === "fixed") {
    const reason = a.deadlineReason ? ` (${a.deadlineReason})` : "";
    if (a.deadlineDate) {
      const days = daysUntil(a.deadlineDate, today);
      const isTight = days < 14 || (large && days < 35);
      flags.push(`Deadline: fixed ${formatDate(a.deadlineDate)}${reason}${isTight ? tight : ""}`);
    } else {
      flags.push(`Deadline: fixed, date not given${reason}`);
    }
  }

  if (
    (a.budget === "under-1000" && !scope.startsWith("Landing page") && !scope.startsWith(WEEK)) ||
    (a.budget === "1000-2500" && scope.startsWith("Custom"))
  ) {
    flags.push("Budget below likely scope");
  }

  return flags;
}

/**
 * One line per "Not sure", phrased as what to state in the quote. Hidden
 * questions never count: a pruned answer is empty, not "unsure".
 */
export function buildAssumptions(a: Answers): string[] {
  const lines: string[] = [];
  if (has(a.need, "unsure")) lines.push("Type of project not chosen: recommend one");
  if (a.size === "unsure") lines.push("Size not chosen: propose a page list");
  return lines;
}

const DEADLINE_SHORT: Record<string, string> = {
  asap: "ASAP",
  month: "within a month",
  "1-3-months": "1 to 3 months",
  "no-rush": "no rush",
};

function deadlineShort(a: Answers): string {
  if (a.deadline === "fixed") return a.deadlineDate ? `by ${formatDate(a.deadlineDate)}` : "fixed date";
  return DEADLINE_SHORT[a.deadline] ?? "no deadline given";
}

/** The size band for the subject line, when it says something. */
function sizeShort(a: Answers): string | null {
  return a.size && a.size !== "unsure" ? labelOf("size", a.size).toLowerCase() : null;
}

export type Quote = { scope: string; flags: string[]; assumptions: string[] };

export function buildQuote(a: Answers, today: Date = new Date()): Quote {
  const scope = suggestScope(a);
  return { scope, flags: buildFlags(a, scope, today), assumptions: buildAssumptions(a) };
}

export function emailSubject(a: Answers, q: Quote): string {
  const who = a.company ? `${a.name}, ${a.company}` : a.name;
  return [
    `Project request: ${who}`,
    q.scope,
    sizeShort(a),
    deadlineShort(a),
    labelOf("budget", a.budget) || "no budget given",
  ]
    .filter(Boolean)
    .join(" | ");
}

/** The email body, plain text, as `notify` lines. Empty sections are left out. */
export function emailLines(a: Answers, q: Quote): string[] {
  const lines: string[] = [];
  const section = (heading: string, items: string[]) => {
    if (!items.length) return;
    lines.push("", heading, ...items);
  };

  const digits = a.phone.replace(/\D/g, "");
  lines.push(a.company ? `${a.name} · ${a.company}` : a.name);
  lines.push(`Reply to: ${a.email}${a.phone ? `  ${a.phone}` : ""}`);
  if (digits.length >= 7) lines.push(`WhatsApp: https://wa.me/${digits}`);
  if (a.via) lines.push(`Came via: ${a.via}`);

  section("SUGGESTED SCOPE", [q.scope]);
  section("FLAGS", q.flags.map((f) => `- ${f}`));
  section("STATE THESE AS ASSUMPTIONS", q.assumptions.map((s) => `- ${s}`));

  // "There's a fixed date" reads as a tile, not as an answer line.
  const deadline =
    a.deadline === "fixed"
      ? [`fixed, ${a.deadlineDate ? formatDate(a.deadlineDate) : "date not given"}`, a.deadlineReason && `(${a.deadlineReason})`]
          .filter(Boolean)
          .join(" ")
      : labelOf("deadline", a.deadline);

  section(
    "ANSWERS",
    [
      `Needs: ${a.need.map((v) => labelOf("need", v)).join(", ")}`,
      a.size && `Size: ${labelOf("size", a.size)}`,
      `Deadline: ${deadline}`,
      `Budget: ${a.via ? "not asked (partner link)" : labelOf("budget", a.budget) || "not given"}`,
      `Current site: ${a.currentUrl || "not given"}`,
      a.note && `About the project: ${a.note}`,
    ].filter((line): line is string => Boolean(line)),
  );

  return lines;
}

/**
 * Everything without a column of its own, as label strings for the row's
 * `payload` (the needs joined with " | "), plus via and the scope.
 */
export function buildPayload(a: Answers, q: Quote): Record<string, string> {
  const entries: [string, string][] = [
    ["company", a.company],
    ["need", a.need.map((v) => labelOf("need", v)).join(" | ")],
    ["size", labelOf("size", a.size)],
    ["deadline", labelOf("deadline", a.deadline)],
    ["deadlineDate", a.deadlineDate],
    ["deadlineReason", a.deadlineReason],
    ["budget", labelOf("budget", a.budget)],
    ["via", a.via],
    ["scope", q.scope],
  ];
  return Object.fromEntries(entries.filter(([, value]) => value));
}
