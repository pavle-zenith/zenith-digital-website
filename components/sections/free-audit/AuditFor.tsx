import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { AUDIT_SECTION_PT } from "@/components/sections/free-audit/rhythm";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditFor as c } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * "Who this helps most": three situations in one ruled band that runs to the
 * frame's rails. Each has an icon chip, then its title and text kept close
 * together, so a long title in one cell never opens a gap in the others
 * (owner, 28 Dec 2026). Until lg the cells stack, with the chip on the left.
 *
 * The last strip, on the light surface, is who it isn't for. It closes the
 * section, so there is no bottom padding.
 */
export function AuditFor() {
  return (
    <Section tone="light" frameClassName={AUDIT_SECTION_PT}>
      <h2 className="font-display text-h2 font-medium tracking-tight text-balance">{c.heading}</h2>

      <ul className="frame-bleed mt-6 border-t border-light-border md:mt-12 lg:grid lg:grid-cols-3">
        {c.cells.map((cell, i) => (
          <li
            key={cell.title}
            className={cn(
              "flex gap-3.5 px-[clamp(20px,4vw,64px)] py-5 md:gap-5 md:py-9 lg:flex-col lg:gap-6 lg:py-10",
              i > 0 && "border-t border-light-border lg:border-l lg:border-t-0 lg:pl-10",
              i < c.cells.length - 1 && "lg:pr-10",
            )}
          >
            <span className="flex h-10 w-10 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-[6px] border border-light-border bg-light-surface text-light-text">
              {ICONS[cell.icon]}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-body font-medium tracking-tight sm:text-h3">{keepLast(cell.title)}</h3>
              <p className="mt-1 max-w-[44ch] text-light-muted max-sm:text-[0.875rem] sm:mt-2">{keepLast(cell.text)}</p>
              {cell.link ? (
                <Link
                  href={cell.link.href}
                  className="group inline-flex min-h-11 items-center gap-2 font-medium max-sm:-mb-3 max-sm:text-[0.875rem] sm:mt-2 underline-offset-4 hover:underline"
                >
                  {cell.link.label}
                  <span aria-hidden className="btn-arrow">
                    &rarr;
                  </span>
                </Link>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <p className="frame-bleed border-t border-light-border bg-light-surface px-[clamp(20px,4vw,64px)] py-5 text-light-muted max-sm:text-[0.875rem] md:py-6">
        {c.notFor.text}{" "}
        <Link
          href={c.notFor.link.href}
          className="font-medium text-light-text underline underline-offset-4 transition hover:text-accent max-sm:block max-sm:w-fit"
        >
          {c.notFor.link.label}
        </Link>
      </p>
    </Section>
  );
}

const svg = {
  viewBox: "0 0 24 24",
  className: "h-5 w-5 fill-none stroke-current",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Lucide: inbox, pencil-ruler, briefcase. */
const ICONS: Record<string, React.ReactNode> = {
  inbox: (
    <svg {...svg}>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  ),
  redesign: (
    <svg {...svg}>
      <path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
      <path d="m8 6 2-2" />
      <path d="m18 16 2-2" />
      <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" />
      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      <path d="m15 5 4 4" />
    </svg>
  ),
  agency: (
    <svg {...svg}>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
  ),
};
