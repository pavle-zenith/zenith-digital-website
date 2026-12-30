import Image from "next/image";
import Link from "next/link";

import { BookingProvider } from "@/components/sections/booking/BookingProvider";
import { BookingPanel } from "@/components/sections/search-ascent/BookingPanel";
import { MessagePanel } from "@/components/sections/search-ascent/MessagePanel";
import { CircleMark } from "@/components/ui/CircleMark";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Section } from "@/components/ui/Section";
import { BOOK_ID, searchAscent } from "@/content/search-ascent";

/**
 * The page's last section, and where every button on it leads: the calendar on
 * the left, a message on the right, in one pale glass frame above the summit
 * (owner's design, 30 Dec 2026). Below 1100px the calendar comes first.
 *
 * The picture stands on the section's floor at the screen's width (twice that
 * on phones), and the bottom padding is what keeps the climbers clear of the
 * words above them, so the two go together.
 */
export function Summit({
  data: c = searchAscent.booking,
  page = searchAscent.path,
}: {
  data?: typeof searchAscent.booking;
  /** The page the message form says it was sent from. */
  page?: string;
}) {
  return (
    <div className="summit-sky relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -z-10 aspect-[1800/1013] w-[200vw] -translate-x-1/2 [mask-image:linear-gradient(transparent,black_45%)] md:w-full"
      >
        <Image src={c.image} alt="" fill sizes="(max-width: 767px) 200vw, 100vw" className="object-cover" />
      </div>
      <Section tone="light" className="!bg-transparent" frameClassName="!pt-16 !pb-[calc(58vw+1rem)] md:!pt-24 md:!pb-[27vw]">
        <div id={BOOK_ID} className="scroll-mt-[calc(6rem+var(--announce-h))] text-center">
          <h2 className="font-display text-statement font-medium tracking-tight text-balance">
            {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
          </h2>
          <p className="mt-3 text-body-lg text-light-text/75 md:mt-4">{c.line}</p>
          <ul className="mx-auto mt-4 grid w-fit gap-x-8 gap-y-2.5 text-left text-body-lg font-medium md:mt-5 lg:flex">
            {c.learn.map(({ icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-accent text-accent-ink">
                  <FeatureIcon name={icon} className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-8 grid max-w-[72.5rem] gap-2 rounded-card border-3 border-white/35 bg-white/55 bg-clip-padding p-2 backdrop-blur-2xl backdrop-saturate-150 max-sm:-mx-2 md:mt-10 min-[1100px]:grid-cols-2">
          <BookingProvider>
            <BookingPanel copy={c.call} />
          </BookingProvider>
          <MessagePanel copy={c.message} page={page} />
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 font-medium md:gap-x-7">
          {c.ticks.map((tick) => (
            <li key={tick} className="flex items-center gap-2">
              <CircleMark good tick="var(--color-light-bg)" className="text-accent" />
              {tick}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-center">
          {c.audit.text}{" "}
          <Link
            href={c.audit.href}
            className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition hover:text-accent"
          >
            {c.audit.label}
          </Link>
        </p>
      </Section>
    </div>
  );
}
