"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { Button } from "@/components/ui/Button";
import { TabMarker } from "@/components/ui/Morph";
import { post as furniture } from "@/content/blog";
import { allTestimonials, PLACEHOLDER_AVATAR } from "@/content/testimonials-data";
import { MORPH } from "@/lib/morph";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/**
 * The chapters card: what the reader is on, what is left, and one ask. The
 * site's soft 3px edge on white (owner, 2 Jan 2027). The chapter being read is the
 * one filled row, and the fill slides from one to the next.
 *
 * From lg it follows the reader and is never taller than the screen: the list
 * scrolls inside it and the ask stays put. Below lg it is one closed row above
 * the article, because eleven chapters were a screen of their own before the
 * first sentence. The ask is left out there: the page already ends on two.
 */

/** Real client faces, in testimonial order, skipping anyone without a photo. */
const PROOF_FACES = allTestimonials
  .filter((t) => t.avatar && t.avatar !== PLACEHOLDER_AVATAR)
  .slice(0, 4)
  .map((t) => t.avatar);

export function PostChapters({ items, className }: { items: { id: string; label: string }[]; className?: string }) {
  const active = useActiveSection(items);
  const [open, setOpen] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const { chapters } = furniture;

  // A long list scrolls along with the article. Only this box moves, never the page.
  useEffect(() => {
    const box = scroller.current;
    const row = box?.querySelector<HTMLElement>("[data-tab-on]");
    if (!box || !row || box.scrollHeight <= box.clientHeight) return;
    box.scrollTo({ top: row.offsetTop - box.clientHeight / 2 + row.offsetHeight / 2 });
  }, [active]);

  return (
    <nav
      aria-label={chapters.label}
      className={cn("type-card flex min-h-0 flex-col rounded-card bg-light-bg text-light-text", softRim, className)}
    >
      <p className="px-4 pb-1 pt-4 font-display text-body-lg font-medium max-lg:hidden">{chapters.label}</p>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-12 w-full items-center justify-between px-3.5 text-left text-base font-medium lg:hidden"
      >
        {chapters.label}
        <span aria-hidden className={cn("text-h3 leading-none transition-transform", MORPH, open && "rotate-45")}>
          +
        </span>
      </button>

      <div
        ref={scroller}
        className={cn(
          "relative isolate p-1.5 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:[scrollbar-width:thin]",
          !open && "max-lg:hidden",
        )}
      >
        <TabMarker active={active} className="bg-light-surface!" />
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === active ? "true" : undefined}
                data-tab-on={item.id === active || undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-btn px-3 py-2.5 text-body leading-snug transition-colors lg:py-2",
                  item.id === active ? "font-medium" : "text-light-muted hover:text-light-text",
                )}
              >
                {keepLast(item.label)}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden shrink-0 border-t border-light-text/10 p-4 lg:block">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {PROOF_FACES.map((face) => (
              <Image
                key={face}
                src={face}
                alt=""
                width={64}
                height={64}
                className="h-8 w-8 rounded-btn object-cover ring-2 ring-light-bg"
              />
            ))}
          </div>
          <p className="text-body font-medium">{chapters.cta.stat}</p>
        </div>
        {/* The shared button is `sm:w-auto` by default, a stub in this column. */}
        <Button cta={chapters.cta.cta} tone="light" className="mt-3.5 !w-full" />
      </div>
    </nav>
  );
}
