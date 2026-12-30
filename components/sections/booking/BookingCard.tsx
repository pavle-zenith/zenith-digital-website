"use client";

import { Booked, Person } from "@/components/sections/booking/Booked";
import { BookingSteps, Change } from "@/components/sections/booking/BookingSteps";
import { CallDetails } from "@/components/sections/booking/CallDetails";
import { PickTime } from "@/components/sections/booking/PickTime";
import { useBookingFlow } from "@/components/sections/booking/useBookingFlow";
import { BookingCalendar } from "@/components/ui/BookingCalendar";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MorphPanels } from "@/components/ui/Morph";
import { booking } from "@/content/book-a-call";
import { dayKey, dayName, timeRange, zoneCity, type Slot } from "@/lib/booking";
import { eventFields, type BookingDetails } from "@/lib/bookingRequest";
import { cn } from "@/lib/utils";

/**
 * The booking card: pick a time, leave your details, booked. Everything it
 * does is in useBookingFlow; if ours can't do the job, Cal.com's own calendar
 * takes its place with whatever was typed already in it.
 *
 * On phones (owner, 29 Dec 2026) the day, the time and the details are a
 * screen each, and each is a history entry, so the phone's own back button
 * goes back one step. From md the day and the time are one step, side by side.
 */
export function BookingCard() {
  const flow = useBookingFlow();
  const { card, booked, phone, step, picking, slots, slot, zone, hour12, details, pending, problem, go, change } = flow;

  const shell = cn(
    "tone-light scroll-mt-[calc(5rem+var(--announce-h))] overflow-clip rounded-card border-3 border-white/35 bg-light-bg bg-clip-padding text-left text-light-text",
  );

  if (booked) {
    return (
      <section id="calendar" aria-label={booking.regionLabel} className={shell}>
        <Booked call={booked} />
      </section>
    );
  }

  const [starts, ends] = slot ? timeRange(slot.start, slot.end, zone, hour12) : ["", ""];
  const minutes = slots?.[0] ? Math.round((Date.parse(slots[0].end) - Date.parse(slots[0].start)) / 60_000) : null;
  const facts = [
    // Room for it while the times load, gone if there turn out to be none
    ...(minutes || !slots
      ? [{ icon: "clock", label: booking.length.replace("{minutes}", String(minutes ?? "")), ready: minutes !== null }]
      : []),
    { icon: "video", label: booking.place, ready: true },
  ];

  return (
    <section
      ref={card}
      // Anchor target for every "Book a call" link that points at this page.
      id="calendar"
      aria-label={booking.regionLabel}
      className={shell}
    >
      {step === "fallback" ? (
        <Fallback details={details} slot={slot} />
      ) : (
        <>
          <BookingSteps step={step} disabled={pending} onBack={change} />
          <div className="flex flex-col lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
            <div
              className={cn(
                "border-light-border p-5 max-lg:py-6 sm:p-6 lg:border-r lg:p-7",
                picking ? "max-lg:order-last max-lg:border-t" : "max-lg:border-b max-md:py-5",
                step === "time" && "max-md:hidden",
              )}
            >
              <div className={cn("lg:mb-7", step === "details" && "max-lg:hidden")}>
                <Person />
              </div>
              <MorphPanels active={picking ? "pick" : step}>
                {step === "details" && slot ? (
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-display text-body-lg font-medium leading-snug tracking-tight sm:text-[1.25rem]">
                        {dayName(dayKey(slot.start, zone))}
                      </h2>
                      <Change label={booking.details.change} disabled={pending} onClick={() => change("time")} />
                    </div>
                    <p className="mt-0.5 tabular-nums">
                      {booking.details.time.replace("{start}", starts).replace("{end}", ends)}{" "}
                      <span className="text-light-muted lg:block">
                        {booking.details.zone.replace("{city}", zoneCity(zone))}
                      </span>
                    </p>
                    <button
                      type="button"
                      disabled={pending}
                      onClick={() => change("time")}
                      className="-mb-2 inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition hover:text-accent disabled:opacity-50 max-md:hidden lg:mb-0"
                    >
                      {booking.details.change}
                    </button>
                  </div>
                ) : (
                  <h2 className="font-display text-[1.25rem] font-medium leading-snug tracking-tight max-lg:sr-only">
                    {booking.title}
                  </h2>
                )}
                {picking ? (
                  <>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem] mt-3.5 lg:flex-col lg:gap-y-2.5">
                      {facts.map((f) => (
                        <li key={f.icon} className={cn("flex items-center gap-2.5", !f.ready && "invisible")}>
                          <FeatureIcon name={f.icon} className="h-[18px] w-[18px] shrink-0 text-light-muted" />
                          {f.label}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-col gap-y-2.5 border-t border-light-border pt-6 text-[0.9375rem] max-lg:hidden">
                      {booking.promises.map((promise) => (
                        <li key={promise} className="flex items-center gap-2.5">
                          <FeatureIcon name="check" className="h-[18px] w-[18px] shrink-0 text-light-muted" />
                          {promise}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </MorphPanels>
            </div>

            <div className="flex min-w-0 flex-col">
              {picking && problem ? (
                <p role="alert" className="border-b border-light-border bg-light-surface px-4 py-3 font-medium sm:px-6">
                  {problem}
                </p>
              ) : null}
              {/* As tall as the card, so the rule between the panes reaches its foot */}
              <MorphPanels active={picking && !phone ? "pick" : step} className="flex-1 *:h-full">
                {picking ? (
                  <PickTime
                    phone={phone}
                    step={step}
                    days={flow.days}
                    today={flow.today}
                    open={flow.open}
                    day={flow.day}
                    slot={slot}
                    page={flow.page}
                    zone={zone}
                    detected={flow.detected}
                    hour12={hour12}
                    now={flow.now}
                    picked={flow.pickedDay}
                    onDay={(next) => {
                      flow.setPickedDay(next);
                      if (phone) go("time");
                    }}
                    onSlot={(next) => {
                      flow.setSlot(next);
                      go("details");
                    }}
                    onBack={() => change("day")}
                    onPage={(next) => {
                      flow.setPickedDay(null);
                      flow.setPage(next);
                    }}
                    onZone={(next) => {
                      // On a phone they're looking at that day's times
                      if (!phone) flow.setPickedDay(null);
                      flow.setZone(next);
                    }}
                  />
                ) : (
                  <CallDetails
                    details={details}
                    wrong={flow.wrong}
                    pending={pending}
                    problem={problem}
                    sent={flow.sent}
                    onChange={(patch) => flow.setDetails((d) => ({ ...d, ...patch }))}
                    onWrong={flow.setWrong}
                    onSubmit={flow.book}
                  />
                )}
              </MorphPanels>
            </div>
          </div>
        </>
      )}
      <noscript>
        <a href={`https://cal.com/${booking.calLink}`} className="block p-6 text-center font-medium underline">
          {booking.pick.noScript}
        </a>
      </noscript>
    </section>
  );
}

/** Cal.com's own calendar, filled in with whatever they'd typed. */
export function Fallback({ details, slot }: { details: BookingDetails; slot: Slot | null }) {
  const c = booking.fallback;
  const prefill = {
    ...(details.name && { name: details.name }),
    ...(details.email && { email: details.email }),
    ...(details.email && eventFields(details)),
    ...(slot && { month: slot.start.slice(0, 7), date: slot.start.slice(0, 10) }),
  };
  return (
    <>
      <p
        role="status"
        className="flex flex-wrap items-center justify-between gap-x-6 border-b border-light-border bg-light-surface px-4 py-1.5 font-medium sm:px-6"
      >
        <span className="py-1.5">{c.body}</span>
        <a
          href={`https://cal.com/${booking.calLink}`}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center underline underline-offset-4 transition hover:text-accent"
        >
          {c.link}
        </a>
      </p>
      <div className="min-h-[480px] p-2 md:min-h-[560px]">
        <BookingCalendar calLink={booking.calLink} prefill={prefill} />
      </div>
    </>
  );
}
