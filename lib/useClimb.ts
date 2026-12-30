"use client";

import { useEffect, useRef, useState } from "react";

/** How far a swipe must go, in pixels, to change the step. */
const SWIPE = 40;

/**
 * A sequence that climbs once by itself while it's on screen and then stays at
 * the top: the Zenith Sprint (Process.tsx) and the first six months of The
 * Search Ascent (SixMonths.tsx). It holds under the pointer and while something in
 * it has focus, never starts with reduced motion, and stops for good once
 * someone uses it. Spread `panel` on the element around it; `go` is for every
 * control in it, and a sideways swipe does the same.
 */
export function useClimb(count: number, stepMs: number) {
  const [active, setActive] = useState(0);
  const [taken, setTaken] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const swipeFrom = useRef<number | null>(null);
  const last = count - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (taken || held || !onScreen || active === last) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive(active + 1), stepMs);
    return () => clearTimeout(timer);
  }, [active, held, last, onScreen, stepMs, taken]);

  const go = (i: number) => {
    setTaken(true);
    setActive((i + count) % count);
  };

  return {
    active,
    go,
    /** Someone has used it, so changes are worth reading out. */
    taken,
    panel: {
      ref,
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
      onPointerDown: (e: React.PointerEvent) => {
        if (e.pointerType !== "mouse") swipeFrom.current = e.clientX;
      },
      onPointerUp: (e: React.PointerEvent) => {
        const by = swipeFrom.current === null ? 0 : e.clientX - swipeFrom.current;
        swipeFrom.current = null;
        if (Math.abs(by) > SWIPE) go(active + (by < 0 ? 1 : -1));
      },
      onPointerCancel: () => {
        swipeFrom.current = null;
      },
    },
  };
}
