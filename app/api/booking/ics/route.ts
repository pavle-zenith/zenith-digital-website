import type { NextRequest } from "next/server";

import { booking } from "@/content/book-a-call";
import { icsFile, isMeetLink } from "@/lib/booking";

/**
 * GET ?start&end&uid&meet: the booked call as a calendar file. A real address
 * rather than a file made in the browser, because that's what makes an iPhone
 * open its calendar. The query holds no name or email.
 */
export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const start = Date.parse(q.get("start") ?? "");
  const end = Date.parse(q.get("end") ?? "");
  const uid = q.get("uid") ?? "";
  const meet = q.get("meet") ?? "";
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start || !/^[\w@.-]{8,120}$/.test(uid)) {
    return new Response("Bad request", { status: 400 });
  }
  const { event } = booking.booked;
  const link = isMeetLink(meet) ? meet : "";
  const file = icsFile({
    uid,
    now: Date.now(),
    start: new Date(start).toISOString(),
    end: new Date(end).toISOString(),
    title: event.title,
    details: link ? `${event.detailsWithLink} ${link}` : event.details,
    location: link || event.place,
  });
  return new Response(file, {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'inline; filename="website-call.ics"',
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}
