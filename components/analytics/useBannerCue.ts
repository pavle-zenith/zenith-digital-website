"use client";

import { useEffect, useRef, useState } from "react";

/** AUDIT_PATHS.details, written out so the audit copy stays out of every page's bundle. */
const AUDIT_STEP_2 = "/free-website-audit/details";

/** Taps on these are the visitor doing something, not a moment to interrupt. */
const CONTROLS = "a, button, input, textarea, select, label, summary, [role=button], [role=tab], [role=slider]";
const FIELDS = "input, textarea, select";

/** A real scroll, not a nudge. */
const SCROLL_PX = 40;
/** The page settles back for a moment when a phone's keyboard closes. */
const KEYBOARD_MS = 600;

/**
 * When the cookie banner may show (owner, 28 Dec 2026). On a phone it used to
 * cover the first button on the page, so it waits for the first scroll, the
 * first tap that isn't on a field, button or link, or a second page. The page
 * moving under an open keyboard doesn't count.
 *
 * Never on step 2 of the free audit: that page is too short to scroll its Send
 * button out from under the banner. It shows on the next page instead.
 *
 * Waiting costs no privacy: nothing that needs consent runs before an answer.
 */
export function useBannerCue(pathname: string): boolean {
  const [cued, setCued] = useState(false);
  const landedOn = useRef(pathname);

  useEffect(() => {
    if (cued) return;
    if (pathname !== landedOn.current) {
      setCued(true);
      return;
    }

    let from = window.scrollY;
    let settledAt = 0;

    const onScroll = () => {
      if (document.activeElement?.matches(FIELDS) || performance.now() < settledAt) {
        from = window.scrollY;
      } else if (Math.abs(window.scrollY - from) > SCROLL_PX) {
        setCued(true);
      }
    };
    const onFocusOut = () => {
      settledAt = performance.now() + KEYBOARD_MS;
    };
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && !e.target.closest(CONTROLS)) setCued(true);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusout", onFocusOut);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("click", onClick);
    };
  }, [cued, pathname]);

  return cued && pathname !== AUDIT_STEP_2;
}
