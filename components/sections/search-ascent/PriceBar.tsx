"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { money } from "@/components/ui/money";
import { BOOK_ID, searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";

/**
 * Phones only: the price and the page's button, along the bottom. It comes once
 * the hero is gone and leaves for good at the booking section, so it never
 * covers the calendar or the form. Off screen it's `inert`, so its button is
 * out of the tab order too. Same layer as MobileBar, under the cookie banner.
 */
export function PriceBar({ after, data = searchAscent.bar }: { after: string; data?: typeof searchAscent.bar }) {
  const [shown, setShown] = useState(false);
  const { price, note, cta } = data;

  useEffect(() => {
    const hero = document.getElementById(after);
    const book = document.getElementById(BOOK_ID);
    if (!hero || !book) return;
    const at = { hero: true, book: false };
    const watch = (el: Element, key: keyof typeof at, rootMargin?: string) => {
      const seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return;
          at[key] = entry.isIntersecting;
          setShown(!at.hero && !at.book);
        },
        { rootMargin },
      );
      seen.observe(el);
      return seen;
    };
    const watching = [
      watch(hero, "hero"),
      // Everything above the screen counts as on it, so the bar stays away below the section too.
      watch(book, "book", "1000000px 0px 0px 0px"),
    ];
    return () => watching.forEach((seen) => seen.disconnect());
  }, [after]);

  return (
    <div
      inert={!shown}
      className={cn(
        "tone-light fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-light-border bg-light-bg px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-light-text transition-transform duration-300 motion-reduce:transition-none md:hidden",
        !shown && "translate-y-full",
      )}
    >
      <p className="leading-tight">
        <span className="block font-medium whitespace-nowrap">{money(price)}</span>
        <span className="text-[0.875rem] whitespace-nowrap text-light-muted">{note}</span>
      </p>
      <Button cta={cta} tone="light" className="!w-auto !px-4 whitespace-nowrap" />
    </div>
  );
}
