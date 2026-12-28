import { cn } from "@/lib/utils";

/** The promises under a call to action, each with a filled tick. */
export function CtaChecks({ checks, dark = false, className }: { checks: string[]; dark?: boolean; className?: string }) {
  if (!checks.length) return null;
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.875rem] font-medium sm:gap-x-6 sm:text-body",
        dark && "text-white",
        className,
      )}
    >
      {checks.map((check) => (
        <li key={check} className="flex items-center gap-2">
          <span
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
              dark ? "bg-white text-bg" : "bg-accent text-accent-ink",
            )}
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-3 w-3 fill-none stroke-current"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4 10-10" />
            </svg>
          </span>
          {check}
        </li>
      ))}
    </ul>
  );
}
