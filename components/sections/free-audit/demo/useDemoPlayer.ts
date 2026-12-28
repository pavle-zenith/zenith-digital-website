"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Plays through a list of states, each with its own duration.
 *
 * The same rules as lib/useAutoCycle.ts: it never starts under
 * `prefers-reduced-motion`, hovering holds it, and choosing something
 * yourself shows that and then stops. A hook of its own because the demo needs three things that one
 * doesn't do for its three other users: a time per state, a pause that
 * resumes where it left off, and a play button that starts it again.
 *
 * One timeout at a time, and only while `running`: paused, held, off screen
 * or stopped, there is no timer at all.
 */
export function useDemoPlayer(durations: readonly number[]) {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  // Where a run the visitor started ends, if they started one.
  const [until, setUntil] = useState<number | null>(null);
  // Goes up each time a state starts from its beginning.
  const [run, setRun] = useState(0);
  const left = useRef({ run: -1, ms: 0 });

  const running = visible && !stopped && !held;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
  }, []);

  useEffect(() => {
    if (left.current.run !== run) left.current = { run, ms: durations[index] };
    if (!running) return;
    const started = performance.now();
    const id = setTimeout(() => {
      const next = (index + 1) % durations.length;
      setIndex(next);
      setRun((r) => r + 1);
      if (next === until) {
        setUntil(null);
        setStopped(true);
      }
    }, left.current.ms);
    return () => {
      clearTimeout(id);
      // Paused mid-state: keep what was left of it.
      if (left.current.run === run) left.current.ms = Math.max(0, left.current.ms - (performance.now() - started));
    };
  }, [running, run, index, until, durations]);

  /**
   * The visitor picked something: play from `first` to `last`, then stay
   * there. Lets go of a hover hold, or the click would seem to do nothing.
   */
  const show = useCallback((first: number, last: number) => {
    setIndex(first);
    setRun((r) => r + 1);
    setHeld(false);
    setUntil(last === first ? null : last);
    setStopped(last === first);
  }, []);

  /** Play on from here, round and round. */
  const play = useCallback(() => {
    setRun((r) => r + 1);
    setHeld(false);
    setUntil(null);
    setStopped(false);
  }, []);

  const pause = useCallback(() => setStopped(true), []);

  return { index, run, running, stopped, show, play, pause, hold: setHeld, setVisible };
}
