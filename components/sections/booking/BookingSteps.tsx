import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { booking } from "@/content/book-a-call";
import { MORPH } from "@/lib/morph";
import { cn } from "@/lib/utils";

export const STEPS = ["day", "time", "details"] as const;
export type BookingStep = (typeof STEPS)[number];

/**
 * Where you are in the booking, along the top of the card on phones. Its rule
 * fills as the steps go by, as on /project-request. A finished step is a way
 * back to it.
 */
export function BookingSteps({
  step,
  disabled,
  onBack,
}: {
  step: BookingStep;
  disabled: boolean;
  onBack: (to: BookingStep) => void;
}) {
  const at = STEPS.indexOf(step);
  return (
    <div className="relative border-b border-light-border md:hidden">
      <ol aria-label={booking.steps.label} className="grid grid-cols-3">
        {STEPS.map((s, i) => {
          const label = booking.steps[s];
          const cell = "flex min-h-12 w-full items-center justify-center gap-1.5 text-[0.9375rem] font-medium";
          return (
            <li key={s} aria-current={i === at ? "step" : undefined}>
              {i < at ? (
                <button type="button" disabled={disabled} onClick={() => onBack(s)} className={cn(cell, "rounded-[10px] focus-visible:-outline-offset-6!")}>
                  <FeatureIcon name="check" className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              ) : (
                <span className={cn(cell, i > at && "text-light-muted")}>{label}</span>
              )}
            </li>
          );
        })}
      </ol>
      <span
        aria-hidden
        className={cn("absolute -bottom-px left-0 h-0.5 w-full origin-left bg-accent transition-transform motion-reduce:transition-none", MORPH)}
        style={{ transform: `scaleX(${(at + 1) / STEPS.length})` }}
      />
    </div>
  );
}

/** Phones: back one step, beside what that step picked. */
export function Change({ label, disabled, onClick }: { label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="-my-2 inline-flex min-h-11 shrink-0 items-center font-medium underline underline-offset-4 disabled:opacity-50 md:hidden"
    >
      {booking.change}
    </button>
  );
}
