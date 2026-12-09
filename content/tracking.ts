/**
 * What RAVEN, the agency's CRM, tracks about a private document (RAVEN
 * brief, 5.4). NEVER RENDERED: no component reads this block, and nothing in
 * it may appear on a page. The agent that writes a new proposal or audit
 * fills it; GET /api/documents hands it to RAVEN, which lets the owner fill
 * any missing value by hand.
 *
 * Fill only what the document itself states. A field the page doesn't state
 * stays out rather than being guessed.
 */
export interface DocumentTracking {
  /** The client's address, to match the deal and the email the link went out in. */
  clientEmail?: string;
  package?: "minimum" | "studio" | "zenith" | "landing" | "white-label" | "custom";
  /** The offer's price in major units, e.g. 1250. */
  value?: number;
  currency?: "EUR" | "USD" | "GBP" | "AUD" | "RSD";
  /** The last day the offer is valid, as an ISO date: "2026-12-31". */
  expiresOn?: string;
}
