import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { comparison } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Zenith Digital against AI websites, freelancers and agencies, on
 * /case-studies: one row per option, ours first (owner's reference, 29 Dec
 * 2026). Ours is clear glass over mountain layers at night; the others stand
 * straight on the photo, a little faint.
 *
 * It's a real table, read cell by cell. From lg the rows are grids sharing
 * one set of columns; below that each option stacks, with its cost and time
 * side by side under small labels; the tick or cross speaks for the last cell.
 * The explicit roles stay because browsers drop a table's own once its display
 * changes.
 */
const COLUMNS =
  "lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,2.6fr)] lg:gap-x-8 lg:px-8";

/** Clear glass on the night photo: lifts and blurs what's behind it, with the site's soft 3px rim. */
const glass =
  "rounded-card border-3 border-white/20 bg-white/15 bg-clip-padding backdrop-blur-xl backdrop-brightness-150";

export function ComparisonTable() {
  const { heading, intro, backdrop, optionLabel, columns, marks, options } = comparison;
  const [cost, time] = columns;

  return (
    <div className="relative isolate overflow-hidden bg-bg">
      {/* Between the side rails, like the contour lines behind the grid above. */}
      <div aria-hidden className="absolute inset-0 -z-10 mx-auto max-w-site px-px">
        <div className="relative h-full">
          <Image
            src={backdrop}
            alt=""
            fill
            sizes="(min-width: 1440px) 1440px, 100vw"
            className="object-cover opacity-60"
          />
        </div>
      </div>
      <Section tone="dark" className="bg-transparent" frameClassName="!py-14 md:!py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">{heading}</h2>
          <p className="mt-4 text-body-lg text-balance text-text-muted">{intro}</p>
        </div>

        <table role="table" className="mt-8 block w-full text-left md:mt-14">
          <caption className="sr-only">{heading}</caption>
          <thead role="rowgroup" className="block max-lg:sr-only">
            <tr role="row" className={cn("grid pb-4 text-label text-text-muted", COLUMNS)}>
              {[optionLabel, ...columns].map((label, i) => (
                <th
                  key={label}
                  role="columnheader"
                  scope="col"
                  className="font-mono font-normal uppercase track-label"
                >
                  {i === 0 ? <span className="sr-only">{label}</span> : label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block">
            {options.map((o, i) => (
              <tr
                key={o.name}
                role="row"
                className={cn(
                  "type-card grid grid-cols-2 gap-x-6 gap-y-4 lg:items-center",
                  COLUMNS,
                  o.ours
                    ? cn("p-5 md:p-8", glass)
                    : "py-6 text-text/70 md:px-8 md:py-8",
                  // Our row's edge does the first divider's job.
                  i > 1 && "border-t border-border",
                )}
              >
                <th
                  role="rowheader"
                  scope="row"
                  className="col-span-2 font-display text-h3 font-medium leading-tight tracking-tight lg:col-span-1"
                >
                  {o.name}
                </th>
                <Cell label={cost} ours={o.ours} strong>
                  {o.cost}
                </Cell>
                <Cell label={time} ours={o.ours} strong>
                  {keepLast(o.time)}
                </Cell>
                <Cell ours={o.ours} className="col-span-2 lg:col-span-1">
                  <span className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3">
                    <Mark good={o.ours} label={o.ours ? marks.good : marks.bad} />
                    <span>{keepLast(o.get)}</span>
                  </span>
                </Cell>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </div>
  );
}

function Cell({
  label,
  ours = false,
  strong = false,
  className,
  children,
}: {
  /** The column's name, shown in the cell where the header row is hidden. */
  label?: string;
  ours?: boolean;
  /** The two facts people compare; the last column reads quieter. */
  strong?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const quiet = ours ? "text-text/80" : "text-text-muted/85";
  return (
    <td role="cell" className={cn("text-body leading-normal", className)}>
      {/* aria-hidden: the header row already says it, and phones only hide that from sight. */}
      {label ? (
        <span aria-hidden className={cn("mb-1 block font-mono text-label uppercase track-label lg:hidden", quiet)}>
          {label}
        </span>
      ) : null}
      <span className={cn("block", strong ? "font-medium" : !ours && quiet)}>{children}</span>
    </td>
  );
}

/** A tick or a cross in a circle: told apart by shape as well as weight. */
function Mark({ good = false, label }: { good?: boolean; label: string }) {
  return (
    <span className="mt-0.5">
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
            <path d="m7.5 12.5 3 3 6-6.5" stroke="var(--color-bg)" strokeWidth="2.25" />
          </>
        ) : (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6m0-6 6 6" />
          </>
        )}
      </svg>
      <span className="sr-only">{label}: </span>
    </span>
  );
}
