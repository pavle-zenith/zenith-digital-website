import { NextResponse, type NextRequest } from "next/server";

import { CURRENCY_COOKIE, currencyFor, isCrawler } from "@/lib/currency";

/**
 * Leaves the visitor's currency in a cookie on their first page, from the country
 * our host works out from the connection. The page itself still comes from the
 * cache. The cookie holds "EUR", "GBP" or "USD" and nothing else, and goes when the
 * browser is closed (/privacy says so). See lib/currency.ts.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country");
  if (country && !isCrawler(request.headers.get("user-agent"))) {
    response.cookies.set(CURRENCY_COOKIE, currencyFor(country), { path: "/", sameSite: "lax" });
  }
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only: no files, no API, no Studio, no private client pages.
      source: "/((?!api/|_next/|_vercel/|studio|p/|proposal/|.*\\..*).*)",
      missing: [{ type: "cookie", key: "zd-currency" }],
    },
  ],
};
