"use client";

import { Button } from "@/components/ui/Button";
import type { CtaLink } from "@/lib/types";

/** What the message form listens for (MessagePanel.tsx). */
export const PLAN_EVENT = "ascent:plan";
export const MESSAGE_ID = "message";

/**
 * A button down to the booking section that also picks a plan in its form. Where
 * the calendar and the form are stacked it goes straight to the form, or the
 * choice would be out of sight.
 */
export function PlanLink({ cta, plan, className }: { cta: CtaLink; plan: string; className?: string }) {
  return (
    <Button
      cta={cta}
      tone="dark"
      size="lg"
      className={className}
      onClick={(event) => {
        window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: plan }));
        const form = document.getElementById(MESSAGE_ID);
        if (!form || !window.matchMedia("(max-width: 1099.98px)").matches) return;
        event.preventDefault();
        window.history.pushState(null, "", `#${MESSAGE_ID}`);
        form.scrollIntoView();
      }}
    />
  );
}
