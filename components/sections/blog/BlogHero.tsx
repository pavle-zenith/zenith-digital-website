import Image from "next/image";

import { glassRim } from "@/components/sections/free-audit/ShowcaseCard";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

/**
 * The top of every blog page: the title in the sky over the pale mountain, and
 * one glass bar at its foot (the filters on /blog, the byline on a post).
 *
 * THE MOUNTAIN IS THE HERO'S ONLY (owner, 2 Jan 2027: "not the whole page").
 * Everything after it stands on plain white. It sits inside the frame, so it stops
 * at the side rails like every other background.
 */
export function BlogHero({
  children,
  bar,
  barClassName,
}: {
  children: React.ReactNode;
  bar: React.ReactNode;
  barClassName?: string;
}) {
  return (
    <Section
      tone="light"
      divide={false}
      frameClassName="relative isolate !pb-5 !pt-6 md:!pb-8 md:!pt-12"
    >
      <div aria-hidden className="route-ranges-sky absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-light-bg/35" />
      </div>
      {children}
      <div className="relative pt-20 md:pt-28">
        {/* The mountain starts where the words end, however tall the bar is, so the
            peak always stands in the gap and never behind text. */}
        <div
          aria-hidden
          className="frame-bleed absolute inset-x-0 -bottom-5 -top-4 -z-10 [mask-image:linear-gradient(transparent,#000_16%)] md:-bottom-8 lg:-top-12 xl:-top-24"
        >
          {/* The largest paint on the page: load it first. */}
          <Image
            src="/search-ascent/route-ranges.webp"
            priority
            alt=""
            width={2600}
            height={1114}
            sizes="(min-width: 1440px) 1440px, (min-width: 768px) 110vw, 220vw"
            className="h-full w-full object-cover object-[72%_0%]"
          />
          {/* Morning light: ink text stands on it, and it meets the white nav softly. */}
          <div className="absolute inset-0 bg-light-bg/35" />
        </div>
        <div className={cn(glassRim, barClassName)}>{bar}</div>
      </div>
    </Section>
  );
}
