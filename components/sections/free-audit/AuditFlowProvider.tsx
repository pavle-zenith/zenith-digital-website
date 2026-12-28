"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { isGoal, parseSource, readFlow, siteDomain, writeFlow } from "@/lib/auditFlow";
import { DEFAULT_GOAL, type AuditGoal, type AuditSource } from "@/content/free-website-audit";

type AuditFlowContext = {
  /** What is in the website field right now (both fields share it). */
  raw: string;
  setRaw: (value: string) => void;
  /** The typed address as a bare domain once it is valid, else null. */
  domain: string | null;
  /** The goal the cards show. Starts on DEFAULT_GOAL, which nobody has chosen yet. */
  goal: AuditGoal;
  /** A click on a goal button. Only this saves the goal for step 2. */
  setGoal: (goal: AuditGoal) => void;
  from?: AuditSource;
};

const Ctx = createContext<AuditFlowContext | null>(null);

/**
 * The landing page's shared state: the typed website (so its domain can
 * replace "your website" in the headings, cards and example email), the goal
 * the cards are showing, and the traffic source.
 *
 * Server-rendered with the defaults, so the page stays static and indexable.
 * The URL is read in the browser after hydration, as the old AuditForm did
 * with `?site=`: `useSearchParams` would opt the route out of static
 * rendering.
 */
export function AuditFlowProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRawState] = useState("");
  const [goal, setGoalState] = useState<AuditGoal>(DEFAULT_GOAL);
  const [from, setFrom] = useState<AuditSource>();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stored = readFlow();

    // `?site=` (the blog's audit panel) wins over a site kept from earlier.
    const site = params.get("site") ?? (stored.site ? siteDomain(stored.site) : null);
    if (site) setRawState(site);
    if (isGoal(stored.goal)) setGoalState(stored.goal);

    const source = parseSource(params.get("from")) ?? stored.from;
    if (source) setFrom(source);

    // Step 1's opening time, for the spam check's minimum fill time. Kept
    // from the first visit this session: an older time only makes it safer.
    writeFlow({
      from: source,
      openedAt: stored.openedAt ?? Date.now(),
    });
  }, []);

  const setRaw = useCallback((value: string) => setRawState(value), []);
  const setGoal = useCallback((next: AuditGoal) => {
    setGoalState(next);
    writeFlow({ goal: next });
  }, []);

  const value = useMemo(
    () => ({ raw, setRaw, domain: siteDomain(raw), goal, setGoal, from }),
    [raw, setRaw, goal, setGoal, from],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuditFlow(): AuditFlowContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuditFlow must be used inside <AuditFlowProvider>");
  return ctx;
}
