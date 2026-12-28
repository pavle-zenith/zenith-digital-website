/**
 * Client-side event tracking. Safe to call whether or not analytics loaded:
 * every call is a no-op when the tag isn't there, so nothing needs guarding at
 * the call site.
 */

import { readConsent } from "@/lib/consent";

declare global {
  interface Window {
    // gtag is defined by the Consent Mode bootstrap in app/layout.tsx.
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    // Microsoft Clarity's command queue, defined by its own snippet in
    // components/analytics/Analytics.tsx once consent is granted.
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

export type LeadForm =
  | "contact"
  | "free-website-audit"
  | "partner-application"
  /** /project-request, the private intake form sent to warm leads. */
  | "project-request"
  /**
   * A completed Cal.com booking. Deliberately the same `generate_lead` event
   * as the three forms rather than an event of its own: it is the same thing
   * happening (a stranger became a lead), the key event is already marked, and
   * the `Form` custom dimension separates them in reporting. One event, four
   * sources, no extra GA4 configuration.
   */
  | "book-a-call";

/**
 * A form was submitted successfully. `generate_lead` is a GA4 recommended
 * event, so it shows up in reports without custom setup, and can be marked as
 * a key event (conversion) in the GA UI.
 */
export function trackLead(form: LeadForm) {
  window.gtag?.("event", "generate_lead", { form });

  // PostHog is only on the page after consent; import lazily so declining
  // visitors never pull the bundle.
  if (typeof window !== "undefined") {
    void import("posthog-js")
      .then(({ default: posthog }) => {
        if (posthog.__loaded) posthog.capture("lead_submitted", { form });
      })
      .catch(() => {
        // Analytics must never break a form submission.
      });
  }
}

/**
 * /project-request: one event per step reached, so drop-off shows per step.
 * Gated exactly as `trackLead` is: GA through Consent Mode, PostHog only once
 * it has loaded, which only happens after consent.
 */
export function trackStep(step: number) {
  window.gtag?.("event", "project_request_step", { step });

  if (typeof window !== "undefined") {
    void import("posthog-js")
      .then(({ default: posthog }) => {
        if (posthog.__loaded) posthog.capture("project_request_step", { step });
      })
      .catch(() => {
        // Analytics must never break the form.
      });
  }
}

/**
 * The free audit's step 2 opened (/free-website-audit/details). With
 * `generate_lead` (form "free-website-audit") this shows the drop-off
 * between typing a website and leaving an email. Carries the step number
 * only, never the website or the email. Without consent, GA gets its
 * cookieless signal and PostHog's file isn't even downloaded.
 */
export function trackAuditStep(step: 2) {
  window.gtag?.("event", "free_audit_step", { step });

  if (readConsent() === "granted") {
    void import("posthog-js")
      .then(({ default: posthog }) => {
        if (posthog.__loaded) posthog.capture("free_audit_step", { step });
      })
      .catch(() => {
        // Analytics must never break the form.
      });
  }
}
