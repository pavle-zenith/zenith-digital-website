"use client";

import { Fragment } from "react";

import { useAuditFlow } from "@/components/sections/free-audit/AuditFlowProvider";
import { SITE_FALLBACK, auditGoals, type AuditGoal } from "@/content/free-website-audit";

/**
 * Renders a content string with its `{site}` and `{verb}` tokens filled in:
 * the typed domain (or "your website") and the goal's verb. `goal` pins the
 * verb to one goal, for the stacked copies that keep a card's height fixed
 * when the goal changes; without it the current goal is used.
 *
 * A domain can be one long unbroken word, so it may break anywhere rather
 * than push a narrow column sideways.
 */
export function Filled({ text, goal }: { text: string; goal?: AuditGoal }) {
  const flow = useAuditFlow();
  const verb = auditGoals[goal ?? flow.goal].verb;

  return (
    <>
      {text.split(/(\{site\}|\{verb\})/).map((part, i) => {
        if (part === "{site}") {
          return (
            <span key={i} className="[overflow-wrap:anywhere]">
              {flow.domain ?? SITE_FALLBACK}
            </span>
          );
        }
        if (part === "{verb}") return <Fragment key={i}>{verb}</Fragment>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
