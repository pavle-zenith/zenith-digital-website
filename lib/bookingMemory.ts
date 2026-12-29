import type { Booked } from "@/lib/bookingRequest";

/**
 * The confirmed booking, kept for this browser tab so a refresh still shows
 * it. No name or email. Every call is wrapped: storage throws in some in-app
 * browsers, and the page works without it.
 */
const KEY = "zd-booking";

/** `fresh` marks one made just now, and isn't on what's stored. */
export type StoredBooking = Booked & { zone: string; hour12: boolean; fresh?: boolean };

export function readBooking(): StoredBooking | null {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredBooking) : null;
  } catch {
    return null;
  }
}

export function keepBooking(booking: StoredBooking): void {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(booking));
  } catch {
    // Then a refresh shows the calendar again. The invite is in their inbox.
  }
}

export function forgetBooking(): void {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {}
}
