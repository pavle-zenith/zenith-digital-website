import Link from "next/link";

import { cn } from "@/lib/utils";

type Props = {
  active: boolean;
  children: React.ReactNode;
  className?: string;
} & (
  | { onClick: () => void; href?: never }
  /**
   * A real link instead of a button, for filters that must work without
   * JavaScript (the glossary's `?category=`). Same look; `aria-current`
   * marks the active view instead of `aria-pressed`.
   */
  | { href: string; onClick?: never }
);

/**
 * One tab in a client-side filter row. Shared by the case studies grid and the
 * blog index so the two filter bars are the same control rather than two that
 * happen to look alike.
 *
 * A slightly rounded rectangle at the button radius (6px), not a pill: these
 * are controls, and they read as controls when they share the shape of every
 * other button on the site. Body face throughout, never the mono label style,
 * because a tab is something you click rather than a caption you read.
 */
export function FilterTab({ active, children, className, ...action }: Props) {
  const cls = cn(
    // shrink-0 so a row that scrolls does exactly that, rather than
    // squeezing every tab onto one line.
    "shrink-0 whitespace-nowrap rounded-[6px] border px-4 py-2 text-body font-medium transition",
    active
      ? "border-accent bg-accent text-accent-ink"
      : "border-light-border text-light-text hover:bg-light-surface",
    className,
  );

  if (action.href !== undefined) {
    return (
      // scroll={false}: the filter sits mid-page, and the view changes under it.
      <Link href={action.href} scroll={false} aria-current={active ? "true" : undefined} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={action.onClick} aria-pressed={active} className={cls}>
      {children}
    </button>
  );
}
