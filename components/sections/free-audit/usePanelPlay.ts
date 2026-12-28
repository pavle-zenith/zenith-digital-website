"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Plays a card's panel once each time it scrolls into view.
 *
 *  - "rest": the finished picture. What the server sends, and what stays for
 *    anyone with reduced motion or no JavaScript.
 *  - "ready": the first frame, set while the panel is off screen.
 *  - "play": acting it out. It ends on the finished picture and stays there,
 *    so nothing keeps moving next to text someone is reading.
 *
 * Holding the mouse over a finished panel plays it again, and so does a new
 * `replayOn` value (the goal, for the card that depends on it). `run` goes on
 * the animated element as its `key`: a new one restarts the CSS animations,
 * which live in panels.module.css.
 */
export function usePanelPlay(lengthMs: number, replayOn?: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ phase: "rest" | "ready" | "play"; run: number }>({ phase: "rest", run: 0 });
  const startedAt = useRef(0);
  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);

  const play = useCallback(() => {
    startedAt.current = Date.now();
    setState((s) => ({ phase: "play", run: s.run + 1 }));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let playing = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          playing = false;
          setState((s) => ({ ...s, phase: "ready" }));
        } else if (entry.intersectionRatio >= 0.6 && !playing) {
          playing = true;
          play();
        }
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  // A new goal replays the panel only if it's on screen; off screen it will
  // play when it's reached anyway.
  const lastReplay = useRef(replayOn);
  useEffect(() => {
    if (lastReplay.current === replayOn) return;
    lastReplay.current = replayOn;
    if (startedAt.current && state.phase === "play") play();
  }, [replayOn, state.phase, play]);

  useEffect(() => () => clearTimeout(hover.current), []);

  return {
    run: state.run,
    panel: {
      ref,
      "data-phase": state.phase,
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== "mouse" || state.phase !== "play") return;
        hover.current = setTimeout(() => {
          if (Date.now() - startedAt.current > lengthMs) play();
        }, 250);
      },
      onPointerLeave: () => clearTimeout(hover.current),
    },
  };
}
