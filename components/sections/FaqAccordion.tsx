"use client";

import { useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { withOffers } from "@/components/ui/offers";
import { MORPH } from "@/lib/morph";
import { cn } from "@/lib/utils";

/**
 * The accordion itself, separated from the FAQ section that usually wraps it.
 *
 * `Faq` is a full section: sticky heading on the left, accordion on the right.
 * A blog post's in-body `faqBlock` needs the accordion without the section, at
 * the body's reading measure. Extracting the list means both get the same
 * open/close behaviour and the same card, rather than a second accordion that
 * looks almost right.
 */
export function FaqAccordion({
  items,
  className,
  cardClassName,
  firstOpen = false,
  linkOffers = false,
}: {
  items: { q: string; a: string }[];
  className?: string;
  /** For the cards, on a ground that isn't white. */
  cardClassName?: string;
  /** Starts with the first answer showing. */
  firstOpen?: boolean;
  /** Links the packages an answer names to their own pages. */
  linkOffers?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "type-card rounded-[8px] border border-light-border transition hover:border-light-muted/40",
              cardClassName,
            )}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:gap-6 sm:px-6"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="font-display text-[1.0625rem] font-medium leading-snug sm:text-[1.25rem]">
                {keepLast(item.q)}
              </span>
              <span
                className={cn(
                  "shrink-0 text-h3 leading-none text-light-text transition-transform",
                  MORPH,
                  isOpen && "rotate-45",
                )}
                aria-hidden
              >
                +
              </span>
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows]",
                MORPH,
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              {/* Closed, its links can't be tabbed to. */}
              <div className="overflow-hidden" inert={!isOpen}>
                <p
                    className={cn(
                      "px-5 pb-6 text-body sm:px-6 leading-relaxed text-light-muted transition-opacity",
                      isOpen ? "delay-100 duration-300" : "opacity-0 duration-200",
                    )}
                  >
                  {linkOffers ? withOffers(item.a) : keepLast(item.a)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
