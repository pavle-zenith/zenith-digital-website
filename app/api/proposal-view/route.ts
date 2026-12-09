import { Resend } from "resend";

import { getAudit } from "@/content/audits";
import { getProposal } from "@/content/proposals";
import { storeView } from "@/lib/documentViews";
import {
  countryCode,
  countryName,
  deviceType,
  isBot,
  parseBeacon,
  throttleKey,
  viewEmail,
  type Beacon,
} from "@/lib/proposalViews";
import { SITE } from "@/lib/schema";

/**
 * Receives the view beacon from a proposal or an audit, stores the view and
 * emails us "Proposal opened" or "Audit opened". The client half is
 * DocumentViewBeacon; the pure logic, and the reasoning,
 * is in lib/proposalViews.ts.
 *
 * PRIVACY. Reads the body (`{ slug, kind, touch }`) and two headers: the user
 * agent, for the device type and the bot check, and Vercel's
 * `x-vercel-ip-country`, the country our host has already resolved. It never
 * reads the IP address or any cookie. It stores one row in
 * public.document_views: the document, the time, the country code and the
 * device type. No user agent string, no identifier.
 *
 * STORED EVERY TIME, EMAILED AT MOST HOURLY. Every view that passes the
 * filters is stored, so RAVEN can count them. The email is throttled in two
 * layers. Each instance remembers the last send per document for an hour,
 * which saves a Resend call. Across instances, the send carries an
 * idempotency key per document per clock hour (`throttleKey`), and Resend
 * refuses a second send under the same key, so a document produces at most
 * one email per clock hour however many servers are running.
 *
 * Always answers 204, whatever happened: the beacon ignores the response,
 * and a uniform answer doesn't tell a prober which slugs exist.
 */

const HOUR_MS = 60 * 60 * 1000;
const TO = "hello@thezenithdigital.com";
const lastSent = new Map<string, number>();

const done = () => new Response(null, { status: 204 });

/** The document a beacon names, if it exists: its client and its URL. */
function findDocument(beacon: Beacon): { client: string; url: string } | null {
  if (beacon.kind === "proposal") {
    const proposal = getProposal(beacon.slug);
    return proposal ? { client: proposal.client, url: `${SITE}/proposal/${proposal.slug}` } : null;
  }
  const audit = getAudit(beacon.slug);
  return audit ? { client: audit.client, url: `${SITE}/audit/${audit.slug}` } : null;
}

export async function POST(req: Request) {
  const ua = req.headers.get("user-agent");
  if (isBot(ua)) return done();

  // Only this site's own pages send the beacon. Browsers that predate the
  // header simply don't send it.
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return done();

  let beacon: Beacon | null;
  try {
    beacon = parseBeacon(await req.text());
  } catch {
    return done();
  }
  if (!beacon) return done();

  const doc = findDocument(beacon);
  if (!doc) return done();

  const now = Date.now();
  const code = countryCode(req.headers.get("x-vercel-ip-country"));
  const device = deviceType(ua ?? "", beacon.touch);

  await storeView({ kind: beacon.kind, slug: beacon.slug, country_code: code, device });

  const sentKey = `${beacon.kind}:${beacon.slug}`;
  const last = lastSent.get(sentKey);
  if (last && now - last < HOUR_MS) return done();

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return done();

  const { subject, text } = viewEmail({
    kind: beacon.kind,
    client: doc.client,
    slug: beacon.slug,
    url: doc.url,
    now,
    country: countryName(code),
    device,
  });

  try {
    const { error } = await new Resend(apiKey).emails.send(
      {
        from: process.env.AUDIT_FROM_EMAIL ?? "Zenith Digital <onboarding@resend.dev>",
        to: TO,
        subject,
        text,
      },
      { idempotencyKey: throttleKey(beacon.slug, now, beacon.kind) },
    );
    // A reused key means another instance already sent this hour's email.
    if (error && error.name !== "invalid_idempotent_request" && error.name !== "concurrent_idempotent_requests") {
      throw new Error(`${error.name}: ${error.message}`);
    }
    lastSent.set(sentKey, now);
  } catch (err) {
    console.error("proposal-view: send failed", err);
  }

  return done();
}
