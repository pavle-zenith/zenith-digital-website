import type { BookingResult } from "@/lib/bookingRequest";
import { readRequest, siteIn } from "@/lib/bookingRequest";
import { bookCall } from "@/lib/calcom";
import { rateLimited, spamReason } from "@/lib/forms";

/**
 * POST: books the call on Cal.com with the details from the booking card.
 * Honeypot, rate limit and spam check as on the site's other forms, with one
 * difference: whoever trips them is never told they're booked when they
 * aren't. They get Cal.com's own calendar, so a real person can still book.
 *
 * Nothing is stored here and nothing is emailed from here. Cal.com holds the
 * booking and sends the invite.
 */
export async function POST(req: Request) {
  const answer = (result: BookingResult) => Response.json(result, { headers: { "cache-control": "no-store" } });

  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const request = readRequest(raw, Date.now());
  if (!request || raw?.fax) return answer({ status: "fallback" });

  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (rateLimited(`booking:${ip}`)) return answer({ status: "fallback" });

  const website = siteIn(request.about);
  const spam = spamReason({
    text: [request.about],
    names: [request.name],
    sites: website ? [website] : [],
    openedAt: request.ts,
    now: Date.now(),
  });
  if (spam) {
    console.info(`booking sent to Cal.com's own calendar (${spam})`);
    return answer({ status: "fallback" });
  }

  return answer(await bookCall(request));
}
