"use client";

import { Section } from "@/components/ui/Section";
import { useAuditFlow } from "@/components/sections/free-audit/AuditFlowProvider";
import { Filled } from "@/components/sections/free-audit/Filled";
import { GoalStack } from "@/components/sections/free-audit/GoalStack";
import { AskedAbout, Loading, Path, Strangers } from "@/components/sections/free-audit/LookingPanels";
import { ShowcaseCard } from "@/components/sections/free-audit/ShowcaseCard";
import { AUDIT_SECTION_PY } from "@/components/sections/free-audit/rhythm";
import { keepLast, keepLastPlain } from "@/components/sections/free-audit/keepLast";
import { GOAL_ORDER, auditGoals, lookingFor as c } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * "What we'll be looking for": the goal buttons and four cards two by two.
 * Each card is a mountain photo with a frosted panel acting out its text
 * (LookingPanels.tsx). The goal changes a question on the first card and the
 * whole second card; every goal-dependent text sits in a GoalStack, so
 * nothing changes height.
 */
export function LookingFor() {
  const { goal, setGoal } = useAuditFlow();

  return (
    <Section tone="light" frameClassName={AUDIT_SECTION_PY}>
      {/* Heading left, goal buttons right; the buttons' bottom lines up
          with the heading's last line. Phones: one row of four under it. */}
      <div className="flex flex-col gap-5 md:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2 className="max-w-[620px] font-display text-h2 font-medium tracking-tight text-balance">
          <Filled text={c.heading} />
        </h2>
        <div role="group" aria-labelledby="audit-goal-label" className="shrink-0">
          <p id="audit-goal-label" className="font-medium text-light-muted max-sm:text-[0.875rem]">
            {c.goalsLabel}
          </p>
          <div className="mt-2 grid grid-cols-4 gap-1.5 sm:flex sm:gap-2">
            {GOAL_ORDER.map((g) => {
              const on = g === goal;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGoal(g)}
                  className={cn(
                    "min-h-11 rounded-btn border px-1 py-2 text-[0.875rem] font-medium whitespace-nowrap transition sm:px-4 sm:text-body",
                    on
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-text-muted/40 bg-light-bg text-light-text hover:bg-light-surface",
                  )}
                >
                  {auditGoals[g].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-x-5 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-14">
        <ShowcaseCard
          image={c.strangers.image}
          position="object-[30%_50%]"
          title={c.strangers.title}
          body={<Filled text={keepLastPlain(c.strangers.body)} />}
        >
          <Strangers />
        </ShowcaseCard>
        <ShowcaseCard
          image={c.path.image}
          position="object-[20%_50%]"
          title={<GoalStack as="span" render={(g) => <Filled text={c.path.title} goal={g} />} />}
          body={keepLast(c.path.body)}
        >
          <Path />
        </ShowcaseCard>
        <ShowcaseCard image={c.ai.image} title={c.ai.title} body={keepLast(c.ai.body)}>
          <AskedAbout />
        </ShowcaseCard>
        <ShowcaseCard image={c.speed.image} position="object-[25%_50%]" title={c.speed.title} body={keepLast(c.speed.body)}>
          <Loading />
        </ShowcaseCard>
      </div>
    </Section>
  );
}
