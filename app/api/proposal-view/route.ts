import { Resend } from "resend";

import { getAudit } from "@/content/audits";
import { getProposal } from "@/content/proposals";
import { handleViewBeacon } from "@/lib/documentViewHandler";
import { storeView } from "@/lib/documentViews";
import type { Beacon } from "@/lib/proposalViews";
import { SITE } from "@/lib/schema";

/**
 * Receives the view beacon from a proposal or an audit, stores the view and
 * emails us "Proposal opened" or "Audit opened". The client half is
 * DocumentViewBeacon; the logic, in order, is lib/documentViewHandler.ts;
 * the pure parts and the reasoning are in lib/proposalViews.ts.
 *
 * PRIVACY. Reads the body (`{ slug, kind, touch }`) and two headers: the user
 * agent, for the device type and the bot check, and Vercel's
 * `x-vercel-ip-country`, the country our host has already resolved. It never
 * reads the IP address or any cookie. It stores one row in
 * public.document_views: the document, the time, the country code and the
 * device type. No user agent string, no identifier.
 *
 * STORED EVERY TIME, EMAILED AT MOST HOURLY. Every view that passes the
 * filters is stored, so RAVEN can count them; a failed insert is logged and
 * never stops the email. The email is throttled in two layers. Each instance
 * remembers the last send per document for an hour, which saves a Resend
 * call. Across instances, the send carries an idempotency key per document
 * per clock hour (`throttleKey`), and Resend refuses a second send under the
 * same key, so a document produces at most one email per clock hour however
 * many servers are running.
 *
 * Always answers 204, whatever happened: the beacon ignores the response,
 * and a uniform answer doesn't tell a prober which slugs exist.
 */

const TO = "hello@thezenithdigital.com";
const lastSent = new Map<string, number>();

function findDocument(beacon: Beacon): { client: string; url: string } | null {
  if (beacon.kind === "proposal") {
    const proposal = getProposal(beacon.slug);
    return proposal ? { client: proposal.client, url: `${SITE}/proposal/${proposal.slug}` } : null;
  }
  const audit = getAudit(beacon.slug);
  return audit ? { client: audit.client, url: `${SITE}/audit/${audit.slug}` } : null;
}

export function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  return handleViewBeacon(req, {
    findDocument,
    storeView,
    canEmail: Boolean(apiKey),
    sendEmail: async ({ subject, text }, idempotencyKey) => {
      const { error } = await new Resend(apiKey).emails.send(
        {
          from: process.env.AUDIT_FROM_EMAIL ?? "Zenith Digital <onboarding@resend.dev>",
          to: TO,
          subject,
          text,
        },
        { idempotencyKey },
      );
      // A reused key means another instance already sent this hour's email.
      if (error && error.name !== "invalid_idempotent_request" && error.name !== "concurrent_idempotent_requests") {
        throw new Error(`${error.name}: ${error.message}`);
      }
    },
    lastSent,
    now: Date.now,
    log: (message, detail) => console.error(message, detail),
  });
}
