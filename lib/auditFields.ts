/**
 * Field checks for the free audit form, shared by the browser and the server
 * action. Pure, so it is tested on its own (lib/auditFields.test.mjs).
 */
import { normalizeUrl } from "./validators";

/** Why a typed address can't be audited. Messages: `siteField.errors`. */
export type SiteProblem = "invalid" | "email" | "social";

/** Profiles, not websites. Most visitors come from Instagram, so this is typed often. */
const SOCIAL =
  /(?:^|\.)(?:instagram\.com|facebook\.com|fb\.com|tiktok\.com|youtube\.com|youtu\.be|linkedin\.com|threads\.net|twitter\.com|x\.com)$/i;

/** A usable website URL, or what's wrong with it. */
export function checkSite(raw: string): { url: string } | { problem: SiteProblem } {
  const typed = raw.trim();
  // `anna@gmail.com` parses as a URL for gmail.com, so it has to be caught first.
  if (/^[^\s/?#]+@[^\s/?#]+$/.test(typed.replace(/^(?:https?:\/\/|mailto:)/i, ""))) return { problem: "email" };
  const url = normalizeUrl(typed);
  if (!url) return { problem: "invalid" };
  const host = new URL(url).hostname;
  if (!/\.(?:[a-z]{2,}|xn--[a-z0-9-]+)$/i.test(host)) return { problem: "invalid" };
  if (SOCIAL.test(host)) return { problem: "social" };
  return { url };
}

const MAILBOXES = ["gmail.com", "outlook.com", "hotmail.com", "yahoo.com", "icloud.com"];
/** Real domains one letter away from the ones above. */
const NOT_TYPOS = new Set(["mail.com", "email.com", "ymail.com"]);

/** True when `a` becomes `b` with one letter added, dropped, changed or swapped with its neighbour. */
function oneSlip(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const restA = a.slice(i);
  const restB = b.slice(i);
  if (a.length === b.length) {
    if (restA.slice(1) === restB.slice(1)) return true;
    return restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2);
  }
  return a.length > b.length ? restA.slice(1) === restB : restA === restB.slice(1);
}

/** "anna@gmial.com" -> "anna@gmail.com"; null when nothing looks wrong. A suggestion, never a block. */
export function suggestEmail(value: string): string | null {
  const email = value.trim();
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const domain = email.slice(at + 1).toLowerCase();
  if (NOT_TYPOS.has(domain)) return null;
  const match = MAILBOXES.find((m) => oneSlip(domain, m));
  return match ? `${email.slice(0, at)}@${match}` : null;
}
