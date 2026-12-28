import { cn } from "@/lib/utils";

/**
 * The flow's primary <button>: the shared Button's Midnight Ink fill and
 * arrow swap, but a real submit button rather than a link.
 */
export function SubmitButton({
  children,
  pending,
  className,
}: {
  children: React.ReactNode;
  pending?: boolean;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending || undefined}
      className={cn(
        "btn-animated group inline-flex min-h-12 items-center justify-center gap-2 rounded-btn px-6 py-3 text-body font-medium whitespace-nowrap text-accent-ink transition active:scale-[.99] disabled:opacity-60",
        className,
      )}
    >
      {children}
      <span className="arrow-glyph relative overflow-hidden" aria-hidden>
        <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-[170%]">
          &rarr;
        </span>
        <span className="absolute inset-y-0 left-0 inline-block -translate-x-[170%] transition-transform duration-300 ease-out group-hover:translate-x-0">
          &rarr;
        </span>
      </span>
    </button>
  );
}
