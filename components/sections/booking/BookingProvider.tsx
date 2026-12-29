"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { bookHero, booking } from "@/content/book-a-call";
import { forgetBooking, readBooking } from "@/lib/bookingMemory";
import type { StoredBooking } from "@/lib/bookingMemory";

/**
 * Whether a call has been booked, for the parts of the page that change when
 * one is: the hero's words, the card, and everything under it. The sections
 * are rendered on the server and passed through.
 */
const Context = createContext<{ booked: StoredBooking | null; setBooked: (b: StoredBooking) => void }>({
  booked: null,
  setBooked: () => {},
});

export const useBooking = () => useContext(Context);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booked, setBooked] = useState<StoredBooking | null>(null);

  // A refresh keeps the confirmation, until the call has been.
  useEffect(() => {
    const stored = readBooking();
    if (!stored) return;
    if (Date.parse(stored.end) > Date.now()) setBooked(stored);
    else forgetBooking();
  }, []);

  const value = useMemo(() => ({ booked, setBooked }), [booked]);
  return <Context value={value}>{children}</Context>;
}

/** Only while there's no booking. */
export function BeforeBooking({ children }: { children: React.ReactNode }) {
  return useBooking().booked ? null : children;
}

/** Only once there is one. */
export function AfterBooking({ children }: { children: React.ReactNode }) {
  return useBooking().booked ? children : null;
}

/** The hero's proof line, heading and one line, or "You're booked." */
export function HeroWords() {
  const { booked } = useBooking();
  const heading = useRef<HTMLHeadingElement>(null);
  const was = useRef<string | null>(null);

  // To the top and read out, when it happens here rather than on a refresh.
  useEffect(() => {
    if (booked?.fresh && was.current !== booked.uid) {
      window.scrollTo({ top: 0 });
      heading.current?.focus({ preventScroll: true });
    }
    was.current = booked?.uid ?? null;
  }, [booked]);

  const h1 = "font-display text-statement font-medium tracking-tight text-balance text-white outline-none";
  const line = "mt-2 text-body-lg font-medium text-balance text-white/80 md:mt-3";

  if (booked) {
    return (
      <>
        <h1 ref={heading} tabIndex={-1} className={`${h1} flex items-center justify-center gap-3 sm:gap-4`}>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-btn bg-white text-bg sm:h-10 sm:w-10">
            <FeatureIcon name="check" className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          {booking.booked.heading}
        </h1>
        <p className={line}>{booking.booked.subhead}</p>
      </>
    );
  }

  return (
    <>
      <div className="mb-3.5 flex items-center justify-center gap-2.5 md:mb-[clamp(1.25rem,calc(5svh-1rem),1.75rem)] md:gap-3">
        <div className="flex -space-x-2.5">
          {bookHero.proof.avatars.map((src) => (
            <span key={src} className="relative h-8 w-8 overflow-hidden rounded-[6px] ring-2 ring-white">
              <Image src={src} alt="" fill sizes="32px" className="object-cover" />
            </span>
          ))}
        </div>
        <span className="font-display font-medium text-white">{bookHero.proof.label}</span>
      </div>
      <h1 ref={heading} className={h1}>
        {bookHero.heading}
      </h1>
      <p className={line}>{bookHero.subhead}</p>
    </>
  );
}
