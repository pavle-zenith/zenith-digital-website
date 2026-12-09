import { audits } from "@/content/audits/index";
import { overall } from "@/content/audits/score";
import { proposals, type AnyProposal } from "@/content/proposals/index";
import type { DocumentTracking } from "@/content/tracking";
import { SITE } from "@/lib/schema";

/**
 * The document manifest RAVEN syncs from (GET /api/documents, RAVEN brief
 * 5.5): every private proposal and audit, with what RAVEN needs to track it.
 * Built from the content files, so a new document appears here by being in
 * content/proposals/index.ts or content/audits/index.ts.
 */

export type ManifestEntry = {
  kind: "proposal" | "audit";
  slug: string;
  url: string;
  client: string;
  /** The contact's name where the document has one (build proposals). */
  contact: string | null;
  /** The document's date as an ISO date, when it can be read. */
  date: string | null;
  /** The date as the page prints it, e.g. "26. oktobar 2026.". */
  dateLabel: string | null;
  /** BCP 47, e.g. "en", "sr-Latn". */
  lang: string;
  tracking: DocumentTracking | null;
  /** Audits only: the overall score, computed by content/audits/score.ts. */
  score: number | null;
};

export type Manifest = { generatedAt: string; documents: ManifestEntry[] };

/** Month names in English and Serbian (Latin), by their first three letters. */
const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, maj: 5, jun: 6, jul: 7,
  aug: 8, avg: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12,
};

/**
 * "1 October 2026", "26. oktobar 2026.", "December 31, 2026" to "2026-10-01".
 * Null for anything else, rather than a guess.
 */
export function isoDate(label: string | null | undefined): string | null {
  if (!label) return null;
  const text = label.trim().toLowerCase();
  const dayFirst = /^(\d{1,2})\.?\s+([a-zčćžšđ]+)\s+(\d{4})\.?$/u.exec(text);
  const monthFirst = /^([a-z]+)\s+(\d{1,2}),\s+(\d{4})$/.exec(text);
  const [day, name, year] = dayFirst
    ? [dayFirst[1], dayFirst[2], dayFirst[3]]
    : monthFirst
      ? [monthFirst[2], monthFirst[1], monthFirst[3]]
      : [];
  if (!day || !name || !year) return null;
  const month = MONTHS[name.slice(0, 3)];
  const d = Number(day);
  if (!month || d < 1) return null;
  const check = new Date(Date.UTC(Number(year), month - 1, d));
  if (check.getUTCMonth() !== month - 1) return null; // 31 November
  return `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function proposalEntry(p: AnyProposal): ManifestEntry {
  const base = {
    kind: "proposal" as const,
    slug: p.slug,
    url: `${SITE}/proposal/${p.slug}`,
    client: p.client,
    tracking: p.tracking ?? null,
    score: null,
  };
  if (p.kind === "audit") {
    // Audit-style proposals print their date in the hero's meta lines, in the
    // page's language ("Date", "Datum"): the first line that reads as a date.
    const dated = p.hero.meta.find((line) => isoDate(line.value));
    return { ...base, contact: null, date: isoDate(dated?.value), dateLabel: dated?.value ?? null, lang: p.lang };
  }
  return { ...base, contact: p.contact, date: isoDate(p.date), dateLabel: p.date, lang: "en" };
}

export function buildManifest(now: Date = new Date()): Manifest {
  return {
    generatedAt: now.toISOString(),
    documents: [
      ...proposals.map(proposalEntry),
      ...audits.map(
        (a): ManifestEntry => ({
          kind: "audit",
          slug: a.slug,
          url: `${SITE}/audit/${a.slug}`,
          client: a.client,
          contact: null,
          date: isoDate(a.date),
          dateLabel: a.date,
          lang: "en",
          tracking: a.tracking ?? null,
          score: overall(a).score,
        }),
      ),
    ],
  };
}
