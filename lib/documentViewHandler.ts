import {
  countryCode,
  countryName,
  deviceType,
  isBot,
  parseBeacon,
  throttleKey,
  viewEmail,
  type Beacon,
  type ViewRow,
} from "./proposalViews";

/**
 * The view route's logic (app/api/proposal-view/route.ts), with its outside
 * world passed in, so tests can prove the order of things: filters first,
 * then the view is stored, then at most one email an hour, and a 204 at the
 * end whatever failed on the way. Storing and emailing are independent: a
 * failed insert never costs the email, and a failed email never costs the
 * stored view.
 */
export type ViewDeps = {
  /** The document a beacon names, if it exists: its client and its URL. */
  findDocument: (beacon: Beacon) => { client: string; url: string } | null;
  /** Inserts the view. Returns false on a refused insert; may also throw. */
  storeView: (row: ViewRow) => Promise<boolean>;
  /** Whether email is configured (RESEND_API_KEY). */
  canEmail: boolean;
  /** Sends the email under an idempotency key. Throws when the send fails. */
  sendEmail: (email: { subject: string; text: string }, idempotencyKey: string) => Promise<void>;
  /** Last email per document on this instance. */
  lastSent: Map<string, number>;
  now: () => number;
  log: (message: string, detail?: unknown) => void;
};

const HOUR_MS = 60 * 60 * 1000;

const done = () => new Response(null, { status: 204 });

export async function handleViewBeacon(req: Request, deps: ViewDeps): Promise<Response> {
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

  const doc = deps.findDocument(beacon);
  if (!doc) return done();

  const now = deps.now();
  const code = countryCode(req.headers.get("x-vercel-ip-country"));
  const device = deviceType(ua ?? "", beacon.touch);

  // 1. Every view is stored. A refused or failed insert is logged and the
  //    route carries on to the email.
  try {
    await deps.storeView({ kind: beacon.kind, slug: beacon.slug, country_code: code, device });
  } catch (error) {
    deps.log("document-view: store failed", error);
  }

  // 2. At most one email per document per hour.
  const sentKey = `${beacon.kind}:${beacon.slug}`;
  const last = deps.lastSent.get(sentKey);
  if (last && now - last < HOUR_MS) return done();
  if (!deps.canEmail) return done();

  const email = viewEmail({
    kind: beacon.kind,
    client: doc.client,
    slug: beacon.slug,
    url: doc.url,
    now,
    country: countryName(code),
    device,
  });
  try {
    await deps.sendEmail(email, throttleKey(beacon.slug, now, beacon.kind));
    deps.lastSent.set(sentKey, now);
  } catch (error) {
    deps.log("proposal-view: send failed", error);
  }

  return done();
}
