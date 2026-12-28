"use server";

import { headers } from "next/headers";

import {
  isEmail,
  normalizeUrl,
  notify,
  quarantine,
  rateLimited,
  spamReason,
  storeSubmission,
  type Submission,
} from "@/lib/forms";
import { auditDueDate } from "@/lib/auditDue";
import { checkSite } from "@/lib/auditFields";
import {
  auditDaysOff,
  auditGoals,
  auditThanks,
  siteField,
  type AuditChannel,
  type AuditGoal,
} from "@/content/free-website-audit";

export type AuditFormState =
  | { status: "idle" }
  | { status: "success"; site: string; due: string }
  | { status: "error"; message: string; field?: "website" | "email" };

/**
 * Per IP, per hour. Higher than the other forms' limit: phone networks put
 * many people behind one address, and most visitors here are on one.
 */
const MAX_REQUESTS = 20;

const SOURCES = { instagram: "Instagram", youtube: "YouTube" } as const;

async function clientIp(): Promise<string> {
  return ((await headers()).get("x-forwarded-for") ?? "local").split(",")[0].trim();
}

/**
 * Step 2 of the free audit (/free-website-audit/details). Stores the row in
 * Supabase and sends the notification; delivered if either leg succeeds.
 * See lib/forms.ts for the shared path.
 *
 * The goal and the traffic source (`?from=` on step 1) go in `payload`, which
 * needs no new column, and in the email. `ts` is when STEP 1 opened, carried
 * over in sessionStorage: timed from step 2, autofill can beat the spam
 * check's 3 seconds and a real lead would be quarantined with no email.
 *
 * The delivery date is worked out here, once, and returned: the thank-you
 * page shows that date, so a refresh never moves it.
 */
export async function submitAudit(
  _prev: AuditFormState,
  formData: FormData,
): Promise<AuditFormState> {
  const due = auditDueDate(new Date(), auditDaysOff);

  if (rateLimited(await clientIp(), MAX_REQUESTS)) {
    return {
      status: "error",
      message: "Too many requests. Try again in a bit.",
    };
  }

  const checked = checkSite(String(formData.get("website") ?? ""));
  const email = String(formData.get("email") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const goalRaw = String(formData.get("goal") ?? "");
  const goal = (goalRaw in auditGoals ? goalRaw : null) as AuditGoal | null;
  const fromRaw = String(formData.get("from") ?? "");
  const from = fromRaw === "instagram" || fromRaw === "youtube" ? fromRaw : null;

  if ("problem" in checked) {
    return { status: "error", field: "website", message: siteField.errors[checked.problem] };
  }
  const site = checked.url;
  if (!isEmail(email)) {
    return {
      status: "error",
      field: "email",
      message: "That doesn't look like an email address. We need one to send the audit to.",
    };
  }

  const domain = new URL(site).hostname.replace(/^www\./, "");
  const payload: Record<string, string> = { due: due.iso };
  if (goal) payload.goal = goal;
  if (from) payload.from = from;

  // No name field on this form, so the row carries none.
  const submission: Submission = {
    source: "free-website-audit",
    email,
    website: site,
    message: note || null,
    payload,
  };

  // Looks like spam: kept for review, not emailed, answered as a success.
  // The honeypot is quarantined too, never dropped: browser autofill can fill
  // a hidden field for a real person.
  const spam = formData.get("audit-ref") ? "honeypot" : spamReason({
    text: [note],
    names: [],
    sites: [site],
    openedAt: formData.get("ts"),
    now: Date.now(),
  });
  if (spam) {
    await quarantine({ ...submission, spam });
    return { status: "success", site: domain, due: due.label };
  }

  const stored = await storeSubmission(submission);

  const emailed = await notify({
    subject: `Audit request: ${domain}`,
    replyTo: email,
    to: process.env.AUDIT_TO_EMAIL,
    lines: [
      `Website: ${site}`,
      `Email: ${email}`,
      `Wants more: ${goal ? auditGoals[goal].label : "not chosen"}`,
      `Came from: ${from ? SOURCES[from] : "no tag"}`,
      `Promised by: ${due.label}`,
      note && `Note: ${note}`,
    ],
  });

  if (!stored && !emailed) {
    console.error("submitAudit: submission not delivered", { site, email });
    return {
      status: "error",
      message: "Something went wrong sending your request.",
    };
  }

  return { status: "success", site: domain, due: due.label };
}

/**
 * The thank-you page's "How do most of your customers find you today?". One
 * short email with the website, email and answer. Not a new lead: no row, no
 * second generate_lead. A failure is logged and the visitor still sees the
 * reply, so it returns nothing they need.
 */
export async function sendAuditFollowUp(input: {
  site: string;
  email: string;
  channel: string;
}): Promise<void> {
  const site = normalizeUrl(input.site);
  const email = input.email.trim();
  const channel = input.channel as AuditChannel;
  if (!site || !isEmail(email) || !(channel in auditThanks.question.replies)) return;
  if (rateLimited(await clientIp(), MAX_REQUESTS)) return;

  const sent = await notify({
    subject: `Audit follow-up: ${new URL(site).hostname.replace(/^www\./, "")}`,
    replyTo: email,
    to: process.env.AUDIT_TO_EMAIL,
    lines: [`Website: ${site}`, `Email: ${email}`, `Most customers find them through: ${channel}`],
  });
  if (!sent) console.error("sendAuditFollowUp: email not sent", { site, email, channel });
}
