import { buildManifest } from "@/lib/documentManifest";
import { isRavenKey } from "@/lib/ravenKey";

/**
 * GET /api/documents: the private proposals and audits, for RAVEN's document
 * tracker to sync (lib/documentManifest.ts). Only RAVEN may read it: the
 * request must carry `X-Raven-Key` equal to RAVEN_SYNC_SECRET, the same value
 * as in RAVEN's own environment. Anything else gets 401.
 *
 * Never cached and never indexed: built on every request, `no-store`, and
 * `X-Robots-Tag: noindex`. It lists client names and private URLs, so it is
 * linked from nowhere and absent from the sitemap.
 */

export const dynamic = "force-dynamic";

const HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
};

export function GET(req: Request) {
  if (!isRavenKey(req.headers.get("x-raven-key"), process.env.RAVEN_SYNC_SECRET)) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: HEADERS });
  }
  return Response.json(buildManifest(), { headers: HEADERS });
}
