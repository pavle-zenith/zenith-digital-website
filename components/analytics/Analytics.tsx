"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";

import { CookieBanner } from "@/components/analytics/CookieBanner";
import { useBannerCue } from "@/components/analytics/useBannerCue";
import { readConsent, writeConsent, type ConsentStatus } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
// Microsoft Clarity. Env-first with the real project as the fallback, the same
// pattern sanity/env.ts uses: the id is not a secret (it ships in the client
// bundle either way), so hardcoding a fallback means a fresh checkout or a
// preview deploy still behaves like production instead of silently not
// recording. Override per environment with NEXT_PUBLIC_CLARITY_ID.
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "yfo4dte9rt";
// Nothing to consent to when no tool is configured (local dev, previews
// without the vars), so the banner stays off rather than asking about tracking
// that isn't happening.
const ANALYTICS_CONFIGURED = Boolean(GA_ID || POSTHOG_KEY || CLARITY_ID);
// The host MUST match the region the PostHog project actually lives in. A key
// from a US project sent to the EU ingest endpoint (or vice versa) is dropped
// silently: no console error, no events, and it looks exactly like the consent
// gate is working. So there is no region default. If the key is set without a
// host, PostHog does not start and says why.
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;

let posthogReady = false;
let clarityReady = false;

/**
 * Microsoft Clarity: session replay and heatmaps.
 *
 * Gated on consent exactly like PostHog, and for a stronger reason. Clarity
 * records the session itself, mouse movement, clicks, scrolls and the DOM, so
 * it is squarely `analytics_storage` and must not run for a visitor who
 * declined or has not answered yet. Nothing loads until `accept()` fires,
 * which also keeps the request off the critical path for everyone else.
 *
 * This is Microsoft's official snippet, transcribed rather than injected as
 * raw HTML so it is typed and readable: define the command queue, then append
 * the tag script.
 */
function startClarity() {
  if (clarityReady || !CLARITY_ID) return;
  clarityReady = true;

  window.clarity =
    window.clarity ||
    (Object.assign(
      function (...args: unknown[]) {
        (window.clarity!.q = window.clarity!.q || []).push(args);
      },
      { q: [] as unknown[] },
    ) as NonNullable<Window["clarity"]>);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
  const first = document.getElementsByTagName("script")[0];
  first?.parentNode?.insertBefore(tag, first);
}

/** Init PostHog once, and only after consent. Dynamic so it stays out of the
 *  initial bundle for visitors who never accept. */
async function startPostHog() {
  if (posthogReady || !POSTHOG_KEY) return;
  if (!POSTHOG_HOST) {
    console.warn(
      "[analytics] NEXT_PUBLIC_POSTHOG_KEY is set but NEXT_PUBLIC_POSTHOG_HOST is not. " +
        "PostHog will not start. Set it to the region of the project the key belongs to, " +
        "e.g. https://us.i.posthog.com or https://eu.i.posthog.com.",
    );
    return;
  }
  posthogReady = true;
  const posthog = (await import("posthog-js")).default;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    // Route changes are tracked below, alongside the GA page_view.
    capture_pageview: false,
    capture_pageleave: true,
  });
}

async function capturePostHogPageview(url: string) {
  if (!posthogReady) return;
  const posthog = (await import("posthog-js")).default;
  posthog.capture("$pageview", { $current_url: url });
}

/**
 * Analytics orchestrator. Its only output is the cookie banner, shown until the
 * visitor has answered, and not before useBannerCue says it's a good moment.
 * The GA tag itself is loaded in the root layout with Consent Mode defaulted to
 * denied, so nothing here gates the script, only what it's allowed to store.
 */
export function Analytics() {
  return (
    // useSearchParams needs a Suspense boundary or it opts the whole tree into
    // client rendering.
    <Suspense fallback={null}>
      <AnalyticsInner />
    </Suspense>
  );
}

function AnalyticsInner() {
  const [consent, setConsent] = useState<ConsentStatus>("unknown");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const cued = useBannerCue(pathname);

  // Restore the stored answer on mount. Runs client-side only, so the server
  // render never differs.
  useEffect(() => {
    const stored = readConsent();
    setConsent(stored);
    if (stored === "granted") {
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
      void startPostHog();
      startClarity();
    }
  }, []);

  // Page views on client-side navigation. The GA tag's own `config` call only
  // fires once on load, so App Router route changes need this.
  useEffect(() => {
    if (consent === "unknown") return;
    const query = searchParams.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    window.gtag?.("event", "page_view", { page_path: url });
    void capturePostHogPageview(window.location.origin + url);
  }, [consent, pathname, searchParams]);

  const accept = useCallback(() => {
    writeConsent("granted");
    setConsent("granted");
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    void startPostHog();
    startClarity();
  }, []);

  const decline = useCallback(() => {
    writeConsent("denied");
    setConsent("denied");
    // Defaults are already denied; nothing to revoke.
  }, []);

  if (consent !== "unknown" || !ANALYTICS_CONFIGURED || !cued) return null;
  return <CookieBanner onAccept={accept} onDecline={decline} />;
}
