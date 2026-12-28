"use client";

import { useAuditFlow } from "@/components/sections/free-audit/AuditFlowProvider";
import { GOAL_ORDER, type AuditGoal } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * Renders one copy of `render` per goal, stacked in a single grid cell, and
 * shows only the current one. The cell is as tall as the tallest copy, so
 * switching goals never changes a card's height or moves the page. Hidden
 * copies are `invisible`, which also takes them out of the accessibility
 * tree.
 */
export function GoalStack({
  render,
  className,
  as: Tag = "div",
}: {
  render: (goal: AuditGoal) => React.ReactNode;
  className?: string;
  as?: "div" | "span";
}) {
  const { goal } = useAuditFlow();
  return (
    <Tag className={cn("grid", className)}>
      {GOAL_ORDER.map((g) => (
        <Tag
          key={g}
          className={cn("col-start-1 row-start-1", g !== goal && "invisible")}
          aria-hidden={g !== goal || undefined}
        >
          {render(g)}
        </Tag>
      ))}
    </Tag>
  );
}
