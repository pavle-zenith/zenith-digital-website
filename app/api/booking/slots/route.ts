import type { NextRequest } from "next/server";

import { addDays, isDayKey, MAX_PAGES, RANGE_DAYS, WEEKS } from "@/lib/booking";
import { openSlots } from "@/lib/calcom";

/**
 * GET ?from=YYYY-MM-DD: the call's open times from that day on. Nothing about
 * the visitor is in the request, so an answer is cached for everyone for a
 * minute. A 502 tells the calendar to hand over to Cal.com's own.
 */
export async function GET(req: NextRequest) {
  const from = req.nextUrl.searchParams.get("from") ?? "";
  const today = new Date().toISOString().slice(0, 10);
  // A week and a day back covers the current week's Monday in any time zone.
  if (!isDayKey(from) || from < addDays(today, -8) || from > addDays(today, MAX_PAGES * WEEKS * 7 + RANGE_DAYS)) {
    return Response.json({ error: "from" }, { status: 400 });
  }
  try {
    return Response.json(
      { slots: await openSlots(from) },
      { headers: { "cache-control": "public, max-age=0, s-maxage=60" } },
    );
  } catch (error) {
    console.error("booking slots", error instanceof Error ? error.message : error);
    return Response.json({ error: "calendar" }, { status: 502, headers: { "cache-control": "no-store" } });
  }
}
