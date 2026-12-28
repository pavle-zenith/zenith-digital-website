/**
 * State carried between the three free-audit pages (landing, details, thank
 * you) in sessionStorage. Client-safe: no server imports.
 *
 * Never in the URL: an email or a typed website in a query string ends up in
 * analytics. Every read and write is wrapped, because storage throws in some
 * in-app browsers and private modes; the flow still works without it, step 2
 * just shows an empty website field.
 */

import { checkSite } from "@/lib/auditFields";
import { GOAL_ORDER, type AuditGoal, type AuditSource } from "@/content/free-website-audit";

const KEY = "zd-audit-flow";

export type AuditFlow = {
  /** Normalized URL from step 1, e.g. "https://example.com/". */
  site?: string;
  goal?: AuditGoal;
  from?: AuditSource;
  /** When step 1 opened (ms). Sent as `ts` so the spam timer starts there. */
  openedAt?: number;
  /** Set once the lead went through, so a refresh never fires it again. */
  submitted?: {
    domain: string;
    /** "Wednesday 30 December", fixed at submission. */
    due: string;
    verb: string;
    email: string;
    site: string;
    /** The "How do most of your customers find you?" answer, once given. */
    channel?: string;
  };
};

export function readFlow(): AuditFlow {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AuditFlow) : {};
  } catch {
    return {};
  }
}

export function writeFlow(patch: Partial<AuditFlow>): void {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify({ ...readFlow(), ...patch }));
  } catch {
    // Storage unavailable: the next step falls back to its empty field.
  }
}

/** "https://www.Example.com/about" -> "example.com"; null if not an address. */
export function siteDomain(raw: string | undefined | null): string | null {
  const site = checkSite(raw ?? "");
  if ("problem" in site) return null;
  return new URL(site.url).hostname.replace(/^www\./, "").toLowerCase();
}

export function isGoal(value: unknown): value is AuditGoal {
  return typeof value === "string" && (GOAL_ORDER as string[]).includes(value);
}

/** Only `instagram` and `youtube` count; anything else is ignored. */
export function parseSource(value: string | null | undefined): AuditSource | undefined {
  return value === "instagram" || value === "youtube" ? value : undefined;
}
