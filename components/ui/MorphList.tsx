"use client";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { MORPH } from "@/lib/morph";
import { cn } from "@/lib/utils";
import { useEqualPanelHeight } from "@/lib/useEqualPanelHeight";

/**
 * A list of titles where one is always open, its text underneath and an
 * accent bar down its left edge: the homepage's audit tabs, the partnerships
 * process, the service pages' "who this is for", the blog's audit offer and
 * Website in a Week's three parts.
 *
 * One row closes exactly as fast as the next opens while the bar slides
 * across, and every text gets the height of the longest, so nothing under the
 * list moves, however it's driven (owner, 28 Dec 2026).
 */
export function MorphList({
  items,
  open,
  onSelect,
  numbered = false,
  compact = false,
  className,
}: {
  /**
   * `label` goes in front of the title, in a column of its own ("Month 2"),
   * `end` at the far end of the title row, and `note` under the text.
   */
  items: { title: string; body: string; label?: string; end?: React.ReactNode; note?: React.ReactNode }[];
  open: number;
  onSelect: (i: number) => void;
  /** The number in front of each title, for a sequence. */
  numbered?: boolean;
  /** Smaller, in a rounded box of its own, for a text column. */
  compact?: boolean;
  className?: string;
}) {
  const { ref, minHeight, rows } = useEqualPanelHeight<HTMLDivElement>();
  // Where the bar goes: past the closed rows above, then the open row and its text.
  const bar =
    rows && minHeight
      ? {
          height: rows[open] + minHeight,
          transform: `translateY(${rows.slice(0, open).reduce((sum, row) => sum + row + 1, 0)}px)`,
        }
      : { height: `calc(100% - ${items.length - 1} * var(--row))`, transform: `translateY(calc(${open} * var(--row)))` };

  return (
    <div
      ref={ref}
      className={cn(
        "relative",
        compact
          ? "overflow-hidden rounded-card border border-light-border [--row:calc(3.25rem+1px)]"
          : "border-r border-t border-light-border [--row:calc(4.25rem+1px)]",
        className,
      )}
    >
      {compact ? null : <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-light-border" />}
      <span
        aria-hidden
        className={cn("absolute left-0 top-0 w-0.5 bg-accent transition-[transform,height]", MORPH)}
        style={bar}
      />
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className={cn("border-b border-light-border", compact && "last:border-b-0")}>
            <button
              type="button"
              data-panel-row
              onClick={() => onSelect(i)}
              aria-expanded={isOpen}
              className={cn(
                "flex w-full items-center text-left font-display font-medium transition-[color,padding] duration-300",
                compact ? "min-h-13 px-4 py-3 leading-snug" : "min-h-17 py-4 pl-5.5 pr-4 text-body-lg leading-snug",
                isOpen
                  ? "text-light-text"
                  : cn("text-light-muted", compact ? "hover:text-light-text" : "hover:pl-6.5"),
              )}
            >
              {numbered ? (
                <span className="w-9 shrink-0 font-mono text-label font-normal uppercase track-label text-light-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              {item.label ? (
                <span className="w-32 shrink-0 pr-4 font-mono text-label font-normal uppercase track-label text-light-muted">
                  {item.label}
                </span>
              ) : null}
              {keepLast(item.title)}
              {item.end ? <span className="ml-auto shrink-0 pl-3">{item.end}</span> : null}
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows]",
                MORPH,
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                {/* The shared height goes inside the clip: on the clip itself
                    it would hold the row open from the first frame. */}
                <div style={{ minHeight }}>
                  <p
                    data-panel-body
                    className={cn(
                      "text-body leading-relaxed text-light-muted transition-opacity",
                      compact ? "px-4 pb-4" : cn("pb-6 pr-4", item.label ? "pl-[9.375rem]" : "pl-5.5"),
                      isOpen ? "delay-150 duration-300" : "opacity-0 duration-150",
                    )}
                  >
                    {keepLast(item.body)}
                    {item.note ? <span className="mt-4 block text-light-text">{item.note}</span> : null}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
