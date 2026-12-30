import { ArrowSwap } from "@/components/ui/ArrowSwap";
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
        "group btn btn-animated whitespace-nowrap active:scale-[.99] disabled:opacity-60",
        className,
      )}
    >
      {children}
      <ArrowSwap />
    </button>
  );
}
