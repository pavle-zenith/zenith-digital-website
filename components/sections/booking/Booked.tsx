"use client";

import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { booking } from "@/content/book-a-call";
import { dayKey, dayName, googleLink, outlookLink, timeRange, zoneCity } from "@/lib/booking";
import type { BookedCall } from "@/lib/bookingRequest";
import { cn } from "@/lib/utils";

const c = booking.booked;

/** Pavle's photo, name with the verified tick, and role. */
export function Person() {
  const { person } = booking;
  return (
    <div className="flex items-center gap-3">
      <Image src={person.photo} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-btn object-cover" />
      <p className="leading-snug">
        <span className="flex items-center gap-1.5 font-medium">
          {person.name}
          <VerifiedCheck className="text-light-text" />
        </span>
        <span className="block text-[0.875rem] text-light-muted">{person.role}</span>
      </p>
    </div>
  );
}

/** Step 3. Shown only for a booking Cal.com has confirmed. `narrow` puts the two halves under each other. */
export function Booked({ call, narrow = false }: { call: BookedCall; narrow?: boolean }) {
  const { start, end, zone, hour12, uid, icsUid, meet } = call;
  const event = {
    start,
    end,
    title: c.event.title,
    details: meet ? `${c.event.detailsWithLink} ${meet}` : c.event.details,
    location: meet || c.event.place,
  };
  const file = `/api/booking/ics?${new URLSearchParams({ start, end, uid: icsUid, ...(meet && { meet }) })}`;
  const out = { target: "_blank", rel: "noopener noreferrer" };
  const calendars = [
    { ...out, label: c.calendars.google, href: googleLink(event) },
    { ...out, label: c.calendars.outlook, href: outlookLink(event) },
    { label: c.calendars.apple, href: file },
  ];
  // Cal.com's own pages for this one booking.
  const manage = [
    { label: c.move, href: `https://cal.com/reschedule/${uid}` },
    { label: c.cancel, href: `https://cal.com/booking/${uid}?cancel=true&allRemainingBookings=false` },
  ];

  const [from, to] = timeRange(start, end, zone, hour12);

  return (
    <div className={cn("grid", !narrow && "md:grid-cols-2")}>
      <section aria-labelledby="booked-time" className="flex flex-col p-5 sm:p-7 lg:p-8">
        <h2 id="booked-time" className="font-display text-h3 font-medium leading-tight tracking-tight">
          {dayName(dayKey(start, zone))}
        </h2>
        <p className="mt-1 text-body-lg tabular-nums">
          {booking.details.time.replace("{start}", from).replace("{end}", to)}{" "}
          <span className="text-light-muted">{booking.details.zone.replace("{city}", zoneCity(zone))}</span>
        </p>

        <p id="booked-add" className="mt-6 font-medium">
          {c.add}
        </p>
        <ul aria-labelledby="booked-add" className="mt-2 grid grid-cols-3 gap-2">
          {calendars.map(({ label, ...link }) => (
            <li key={label}>
              <a
                {...link}
                className={cn(
                  "flex min-h-12 items-center justify-center rounded-btn px-2 font-medium transition hover:border-light-text/25",
                  softRim,
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-3 flex flex-wrap items-center gap-x-4 text-light-muted">
          {manage.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...out}
              className="inline-flex min-h-11 items-center font-medium text-light-text underline underline-offset-4 transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </p>

        <div className="mt-auto pt-5">
          <div className="border-t border-light-border pt-5">
            <Person />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="booked-next"
        className={cn("border-t border-light-border p-5 sm:p-7 lg:p-8", !narrow && "md:border-l md:border-t-0")}
      >
        <h2 id="booked-next" className="font-display text-h3 font-medium leading-tight tracking-tight">
          {c.next.heading}
        </h2>
        <ol className="mt-2 divide-y divide-light-border">
          {c.next.steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 py-3.5">
              <span aria-hidden className="w-3 shrink-0 font-medium tabular-nums text-light-muted">
                {i + 1}
              </span>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="mt-0.5 text-light-muted">{keepLast(step.text)}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-1.5 flex gap-3 rounded-btn bg-light-surface px-4 py-3">
          <FeatureIcon name="check" className="mt-0.5 h-5 w-5 shrink-0" />
          <span className="text-light-muted">
            <strong className="font-medium text-light-text">{c.next.prepare.lead}</strong> {keepLast(c.next.prepare.text)}
          </span>
        </p>
      </section>
    </div>
  );
}
