import { createHash, timingSafeEqual } from "node:crypto";

/**
 * True when the X-Raven-Key header matches RAVEN_SYNC_SECRET. Both sides are
 * hashed first, so the comparison takes the same time whatever the header's
 * length. An unset or short secret refuses everyone: the manifest is never
 * open by accident.
 */
export function isRavenKey(given: string | null | undefined, secret: string | undefined): boolean {
  if (!secret || secret.length < 16 || !given) return false;
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(secret).digest();
  return timingSafeEqual(a, b);
}
