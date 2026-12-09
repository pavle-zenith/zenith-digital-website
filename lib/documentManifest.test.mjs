/**
 * The manifest RAVEN syncs from (GET /api/documents). Run with `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { audits } from "../content/audits/index.ts";
import { overall } from "../content/audits/score.ts";
import { proposals } from "../content/proposals/index.ts";
import { buildManifest, isoDate } from "./documentManifest.ts";
import { isRavenKey } from "./ravenKey.ts";

test("dates in English and Serbian, and no guessing", () => {
  assert.equal(isoDate("1 October 2026"), "2026-10-01");
  assert.equal(isoDate("26. oktobar 2026."), "2026-10-26");
  assert.equal(isoDate("17. maj 2027."), "2027-05-17");
  assert.equal(isoDate("December 31, 2026"), "2026-12-31");
  for (const bad of [null, "", "soon", "31 November 2026", "Pavle Maodus, Zenith Digital", "2026-10-01"]) {
    assert.equal(isoDate(bad), null, String(bad));
  }
});

test("every proposal and audit, once, with its private URL", () => {
  const { documents, generatedAt } = buildManifest(new Date("2026-12-09T12:00:00Z"));
  assert.equal(generatedAt, "2026-12-09T12:00:00.000Z");
  assert.equal(documents.length, proposals.length + audits.length);
  const keys = documents.map((d) => `${d.kind}:${d.slug}`);
  assert.equal(new Set(keys).size, keys.length, "no duplicates");
  for (const d of documents) {
    assert.equal(d.url, `https://www.thezenithdigital.com/${d.kind}/${d.slug}`);
    assert.ok(d.client.length > 0);
    assert.ok(d.date === null || /^\d{4}-\d{2}-\d{2}$/.test(d.date), `${d.slug} date`);
  }
});

test("each document's date is read, from the field or the hero's meta line", () => {
  const bySlug = Object.fromEntries(buildManifest().documents.map((d) => [d.slug, d]));
  assert.equal(bySlug["pulse"].date, "2026-10-01");
  assert.equal(bySlug["pulse"].contact, "Mike");
  assert.equal(bySlug["woodstone-024-a77hw"].date, "2026-10-26");
  assert.equal(bySlug["woodstone-024-a77hw"].lang, "sr-Latn");
  assert.equal(bySlug["aspire-usa-g8aj6"].date, "2026-11-02");
  for (const d of buildManifest().documents) assert.notEqual(d.date, null, `${d.slug} has a readable date`);
});

test("tracking passes through as written; audits carry their computed score", () => {
  const bySlug = Object.fromEntries(buildManifest().documents.map((d) => [d.slug, d]));
  assert.deepEqual(bySlug["aspire-usa-g8aj6"].tracking, { value: 1250, currency: "USD", expiresOn: "2026-12-31" });
  assert.equal(bySlug["gardner-iv8ce"].tracking, null);
  for (const audit of audits) {
    const entry = bySlug[audit.slug];
    assert.equal(entry.kind, "audit");
    assert.equal(entry.score, overall(audit).score);
  }
  for (const p of proposals) assert.equal(bySlug[p.slug].score, null);
});

test("the RAVEN key: exact match only, and an unset secret opens nothing", () => {
  const secret = "a-long-enough-shared-secret-value";
  assert.equal(isRavenKey(secret, secret), true);
  assert.equal(isRavenKey(`${secret} `, secret), false);
  assert.equal(isRavenKey("wrong", secret), false);
  assert.equal(isRavenKey(null, secret), false);
  assert.equal(isRavenKey("", ""), false);
  assert.equal(isRavenKey("anything", undefined), false);
  assert.equal(isRavenKey("short", "short"), false, "a short secret is refused");
});
