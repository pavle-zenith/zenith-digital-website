/**
 * Project request tests. Run with `npm test`.
 *
 * Node's own runner with type stripping, importing the .ts sources by
 * explicit path (the same setup as content/audits/score.test.mjs). The
 * `--import scripts/test-resolve.mjs` hook in the npm script resolves the
 * `@/` alias the sources use.
 *
 * Since 27 Nov 2026 the form is four questions (need, size, deadline,
 * budget) and a contact form. Package names are read from content/packages.ts,
 * never typed here, so a renamed package changes what these expect rather than
 * breaking them.
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import { packages, websitePackage } from "../content/packages.ts";
import {
  emptyAnswers,
  parseAnswers,
  prune,
  screens,
  toggle,
  validateAll,
  validateScreen,
  visibility,
} from "./projectRequestForm.ts";
import {
  buildAssumptions,
  buildFlags,
  buildPayload,
  buildQuote,
  emailLines,
  emailSubject,
  suggestScope,
} from "./projectRequest.ts";

const WEEK = websitePackage("week").name;
const ZENITH = websitePackage("zenith").name;
const TODAY = new Date(2026, 9, 2); // 2 Oct 2026

/** A complete, valid request with the given answers on top. */
function req(overrides = {}) {
  return prune({
    ...emptyAnswers,
    need: ["new-site"],
    size: "up-to-5",
    deadline: "1-3-months",
    name: "Ana Petrović",
    email: "ana@example.com",
    ...overrides,
  });
}

function quote(a) {
  const scope = suggestScope(a);
  return { scope, flags: buildFlags(a, scope, TODAY), assumptions: buildAssumptions(a) };
}

// ---------------------------------------------------------------------------
// Scope and flags
// ---------------------------------------------------------------------------

test("landing page only: size skipped, landing scope, nothing flagged", () => {
  const a = req({ need: ["landing"], size: "6-12", budget: "under-1000" });
  assert.equal(visibility(a).size, false);
  assert.equal(a.size, "", "a hidden question submits nothing");
  const q = quote(a);
  assert.equal(q.scope, "Landing page");
  assert.deepEqual(q.flags, [], "under €1,000 is not below scope for a landing page");
  assert.deepEqual(q.assumptions, []);
});

test("up to 5 pages: Website in a week, ASAP is not tight for it, and it fits under €1,000", () => {
  const q = quote(req({ deadline: "asap", budget: "under-1000" }));
  assert.equal(q.scope, WEEK);
  assert.deepEqual(q.flags, ["Deadline: ASAP"]);
});

test("6 to 12 pages: The Zenith, a month is tight, and under €1,000 is too little", () => {
  const q = quote(req({ size: "6-12", deadline: "month", budget: "under-1000" }));
  assert.equal(q.scope, ZENITH);
  assert.deepEqual(q.flags, ["Deadline: within a month, tight for this scope", "Budget below likely scope"]);
});

test("more than 12 pages is custom, and a mid budget is below it", () => {
  const q = quote(req({ size: "13+", budget: "1000-2500" }));
  assert.equal(q.scope, "Custom. Quote by hand.");
  assert.deepEqual(q.flags, ["Budget below likely scope"]);
});

test("store: custom scope, and the reply asks what the form no longer does", () => {
  const q = quote(req({ need: ["new-site", "store"], budget: "1000-2500" }));
  assert.equal(q.scope, "Custom: store. Quote by hand.");
  assert.deepEqual(q.flags, ["Store: ask the product count and where they sell now", "Budget below likely scope"]);
});

test("migration: custom scope, the current site to check", () => {
  const q = quote(req({ need: ["migrate"], currentUrl: "fizioplus.rs" }));
  assert.equal(q.scope, "Custom: migration. Quote by hand.");
  assert.deepEqual(q.flags, ["Current site: check the platform and the Google traffic worth keeping (fizioplus.rs)"]);
});

test("SEO only: size skipped, SEO scope, any budget under €1,000 flagged", () => {
  const a = req({ need: ["seo"], budget: "under-1000" });
  assert.equal(visibility(a).size, false);
  const q = quote(a);
  assert.equal(q.scope, "SEO only. Quote by hand.");
  assert.deepEqual(q.flags, ["Budget below likely scope"]);
});

test("a landing page with SEO is quoted by hand", () => {
  assert.equal(quote(req({ need: ["landing", "seo"] })).scope, "Landing page and SEO. Quote by hand.");
});

test('"Not sure" answers become assumptions, and the scope a range', () => {
  const q = quote(req({ need: ["unsure"], size: "unsure" }));
  assert.deepEqual(q.assumptions, ["Type of project not chosen: recommend one", "Size not chosen: propose a page list"]);
  assert.equal(q.scope, `${ZENITH} (range: unclear answers below)`);
});

test("a fixed date under two weeks is tight for anything; five weeks only for large scopes", () => {
  const soon = quote(req({ deadline: "fixed", deadlineDate: "2026-10-12", deadlineReason: "Opening" }));
  assert.deepEqual(soon.flags, ["Deadline: fixed 12 Oct 2026 (Opening), tight for this scope"]);
  const month = quote(req({ deadline: "fixed", deadlineDate: "2026-10-30" }));
  assert.deepEqual(month.flags, ["Deadline: fixed 30 Oct 2026"]);
  const monthLarge = quote(req({ size: "6-12", deadline: "fixed", deadlineDate: "2026-10-30" }));
  assert.deepEqual(monthLarge.flags, ["Deadline: fixed 30 Oct 2026, tight for this scope"]);
});

// ---------------------------------------------------------------------------
// The form's rules
// ---------------------------------------------------------------------------

test("four questions and the form; a landing page or SEO skips size, a partner link skips budget", () => {
  assert.deepEqual(screens(emptyAnswers), ["need", "size", "deadline", "budget", "details"]);
  assert.deepEqual(screens({ ...emptyAnswers, need: ["landing"] }), ["need", "deadline", "budget", "details"]);
  assert.deepEqual(screens({ ...emptyAnswers, via: "partner" }), ["need", "size", "deadline", "details"]);
});

test('"Not sure yet" clears the other needs, and another need clears it', () => {
  assert.deepEqual(toggle("need", ["new-site", "seo"], "unsure"), ["unsure"]);
  assert.deepEqual(toggle("need", ["unsure"], "store"), ["store"]);
  assert.deepEqual(toggle("need", ["store"], "store"), []);
});

test("each screen names its own missing answers, in screen order", () => {
  const blank = { ...emptyAnswers };
  assert.deepEqual(validateScreen("need", blank), [["need", "Pick an option, or choose “Not sure”."]]);
  assert.deepEqual(validateScreen("size", blank), [["size", "Pick an option, or choose “Not sure”."]]);
  assert.deepEqual(validateScreen("deadline", blank), [["deadline", "Pick an option."]]);
  assert.deepEqual(validateScreen("budget", blank), [], "the budget is optional");
  assert.deepEqual(
    validateScreen("details", { ...blank, email: "ana@", phone: "12", currentUrl: "my clinic.com" }),
    [
      ["name", "Add your name."],
      ["email", "That doesn't look like an email address."],
      ["phone", "That doesn't look like a phone number."],
      ["currentUrl", "That doesn't look like a website address."],
    ],
  );
  assert.deepEqual(validateScreen("details", req()), [], "phone, website and note are optional");
  // Send goes back to the first screen with a problem.
  assert.equal(validateAll(req({ deadline: "" }))?.[0], "deadline");
  assert.equal(validateAll(req()), null);
});

test("the server keeps only listed values and drops hidden answers", () => {
  const form = new FormData();
  const set = (k, v) => form.append(k, v);
  set("need", "landing");
  set("need", "hack");
  set("size", "6-12");
  set("deadline", "soon");
  set("budget", "under-1000");
  set("name", "Ana\nPetrović");
  set("note", "line one\nline two");
  set("deadlineDate", "2026-10-12");
  set("via", "Ads Team");
  const a = parseAnswers((k) => String(form.get(k) ?? ""), (k) => form.getAll(k).map(String));
  assert.deepEqual(a.need, ["landing"], "unknown ids are dropped");
  assert.equal(a.size, "", "size is hidden for a landing page");
  assert.equal(a.deadline, "", "an unlisted choice is dropped");
  assert.equal(a.deadlineDate, "", "no date without the fixed-date answer");
  assert.equal(a.budget, "under-1000");
  assert.equal(a.name, "Ana Petrović", "one-line answers stay on one line");
  assert.equal(a.note, "line one\nline two", "the note keeps its lines");
  assert.equal(a.via, "", "a via tag must be a short slug");
});

// ---------------------------------------------------------------------------
// The email and the stored row
// ---------------------------------------------------------------------------

test("a via link hides the budget, and the email says where it came from", () => {
  const a = req({ via: "ads", budget: "under-1000" });
  assert.equal(visibility(a).budget, false);
  assert.equal(a.budget, "", "the budget is dropped, not just hidden");
  const q = buildQuote(a, TODAY);
  assert.ok(emailLines(a, q).join("\n").includes("Came via: ads"));
  assert.ok(emailSubject(a, q).endsWith("| no budget given"));
  assert.equal(buildPayload(a, q).via, "ads");
});

test("the email carries no price except a chosen budget band", () => {
  const a = req({ need: ["new-site", "store"], size: "13+" });
  const q = buildQuote(a, TODAY);
  const text = [emailSubject(a, q), ...emailLines(a, q)].join("\n");
  assert.ok(!text.includes("€"), "no euro figure without a budget answer");
  for (const { price } of packages.items) {
    const figure = price.match(/[\d,]+/)?.[0];
    if (figure) assert.ok(!text.includes(figure), `package price ${price} leaked`);
  }
});

test("subject and body", () => {
  const a = req({
    company: "Fizio Plus",
    phone: "+381 64 123 4567",
    currentUrl: "fizioplus.rs",
    note: "Two clinics, booking matters most.",
    budget: "1000-2500",
  });
  const q = buildQuote(a, TODAY);
  assert.equal(
    emailSubject(a, q),
    `Project request: Ana Petrović, Fizio Plus | ${WEEK} | up to 5 pages | 1 to 3 months | €1,000 to €2,500`,
  );
  const body = emailLines(a, q);
  assert.equal(body[0], "Ana Petrović · Fizio Plus");
  assert.equal(body[1], "Reply to: ana@example.com  +381 64 123 4567");
  assert.equal(body[2], "WhatsApp: https://wa.me/381641234567");
  assert.ok(!body.includes("FLAGS"), "an empty section is left out");
  assert.ok(body.includes("Size: Up to 5 pages"));
  assert.ok(body.includes("Current site: fizioplus.rs"));
  assert.ok(body.includes("About the project: Two clinics, booking matters most."));
  assert.deepEqual(buildPayload(a, q), {
    company: "Fizio Plus",
    need: "A new website",
    size: "Up to 5 pages",
    deadline: "In one to three months",
    budget: "€1,000 to €2,500",
    scope: WEEK,
  });
});
