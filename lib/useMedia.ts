"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Whether a media query matches, kept up to date as the window changes. False
 * on the server and until the page wakes up, so anything visible in the first
 * paint has to be right in CSS as well.
 */
export function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (changed: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", changed);
      return () => list.removeEventListener("change", changed);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Tailwind's `max-md`. */
export const PHONE = "not all and (min-width: 48rem)";
