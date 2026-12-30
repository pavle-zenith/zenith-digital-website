import { cn } from "@/lib/utils";

/**
 * A filled tick or a circled cross: told apart by shape as well as weight, so
 * it needs no red or green. Used by the /case-studies comparison and by
 * /services/website-and-seo. The colour is the text's; `tick` is what shows
 * through the filled circle, so pass the ground's.
 */
export function CircleMark({
  good = false,
  label,
  tick = "var(--color-bg)",
  className,
}: {
  good?: boolean;
  /** Read out before the text it marks. */
  label?: string;
  tick?: string;
  className?: string;
}) {
  return (
    <span className={cn("shrink-0", className ?? "mt-0.5")}>
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {good ? (
          <>
            <circle cx="12" cy="12" r="11" fill="currentColor" stroke="none" />
            <path d="m7.5 12.5 3 3 6-6.5" stroke={tick} strokeWidth="2.25" />
          </>
        ) : (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6m0-6 6 6" />
          </>
        )}
      </svg>
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}
