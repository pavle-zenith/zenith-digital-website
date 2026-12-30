"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";

import { submitContact, type ContactFormState } from "@/app/(site)/book-a-call/actions";
import { OpenedAt } from "@/components/forms/OpenedAt";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { MESSAGE_ID, PLAN_EVENT } from "@/components/sections/search-ascent/PlanLink";
import { ArrowSwap } from "@/components/ui/ArrowSwap";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { useCurrency } from "@/components/ui/LocalPrice";
import { bookContact } from "@/content/book-a-call";
import type { searchAscent } from "@/content/search-ascent";
import { trackLead } from "@/lib/analytics";
import { priceText } from "@/lib/currency";
import { cn } from "@/lib/utils";

const { name, email, website, check } = bookContact.fields;

/** Frosted glass over the snow. The photo is dark enough on its own, so white text holds. */
const field =
  "min-h-12 w-full rounded-btn border border-white/20 bg-white/10 px-4 text-body text-white backdrop-blur-xl transition placeholder:text-white/70 hover:border-white/35";

/**
 * The contact form of /book-a-call for anyone who'd rather write: the same
 * action, checks and errors, plus which plan it's about. "Ask about this plan"
 * in the pricing section picks that for them (PlanLink.tsx).
 */
export function MessagePanel({ copy: c, page }: { copy: typeof searchAscent.booking.message; page: string }) {
  const [state, formAction, pending] = useActionState<ContactFormState, FormData>(submitContact, { status: "idle" });
  const [plan, setPlan] = useState("");
  const currency = useCurrency();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") trackLead("contact");
  }, [state.status]);

  useEffect(() => {
    const pick = (e: Event) => setPlan((e as CustomEvent<string>).detail);
    window.addEventListener(PLAN_EVENT, pick);
    return () => window.removeEventListener(PLAN_EVENT, pick);
  }, []);

  // Refill what the visitor typed when the server sends an error back.
  const values = state.status === "error" ? (state.values ?? {}) : {};
  const chosen = c.plan.options.find((o) => o.id === plan);

  return (
    <div
      ref={box}
      id={MESSAGE_ID}
      className="tone-dark relative isolate flex min-w-0 scroll-mt-[calc(5rem+var(--announce-h))] flex-col overflow-hidden rounded-card bg-night p-5 text-left text-white sm:p-7"
    >
      <Image src={c.image} alt="" fill sizes="(min-width: 1100px) 580px, 100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-night/65 to-night/80" />

      <h3 className="font-display text-h3 leading-tight font-medium tracking-tight">{c.title}</h3>
      <p className="mt-1 text-white/85">{c.line}</p>

      {state.status === "success" ? (
        <p role="status" className="mt-6 flex gap-3 rounded-btn border border-white/20 bg-white/10 p-4 text-body-lg font-medium backdrop-blur-xl">
          <FeatureIcon name="check" className="mt-1 h-5 w-5 shrink-0" />
          {keepLast(c.success)}
        </p>
      ) : (
        <form action={formAction} className="mt-5 flex flex-1 flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={name.label}>
              <input name="name" type="text" required autoComplete="name" placeholder={name.placeholder} defaultValue={values.name} className={field} />
            </Field>
            <Field label={email.label}>
              <input name="email" type="email" required autoComplete="email" placeholder={email.placeholder} defaultValue={values.email} className={field} />
            </Field>
            <Field label={website.label} hint={website.hint}>
              <input name="website" type="text" inputMode="url" autoComplete="url" placeholder={website.placeholder} defaultValue={values.website} className={field} />
            </Field>
            <Field label={c.plan.label} hint={website.hint}>
              {/* A plain system menu over our own text, as in the time zone's */}
              <span className={cn(field, "relative flex items-center justify-between gap-2 has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-white")}>
                <span aria-hidden className={cn("min-w-0 truncate", !chosen && "text-white/70")}>
                  {chosen?.label ?? c.plan.none}
                </span>
                <FeatureIcon name="chevron-down" className="h-4 w-4 shrink-0" />
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer text-body text-light-text opacity-0"
                >
                  <option value="">{c.plan.none}</option>
                  {c.plan.options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {[o.label, priceText(o.price, currency)].filter(Boolean).join(", ")}
                    </option>
                  ))}
                </select>
              </span>
            </Field>
          </div>
          <input type="hidden" name="plan" value={plan} />
          <input type="hidden" name="page" value={page} />

          <label className="flex flex-1 flex-col">
            <span className="mb-1.5 font-medium">{c.message.label}</span>
            <textarea
              name="message"
              required
              rows={3}
              defaultValue={values.message}
              placeholder={c.message.placeholder}
              className={cn(field, "max-h-64 min-h-24 flex-1 resize-none py-2.5")}
            />
          </label>

          <label className="flex items-center justify-between gap-4">
            <span className="font-medium">{check.label}</span>
            <input
              name="check"
              type="text"
              inputMode="numeric"
              required
              autoComplete="off"
              defaultValue={values.check}
              className={cn(field, "max-w-20 text-center")}
            />
          </label>

          {/* When the form appeared, for the spam check's minimum fill time */}
          <OpenedAt />
          {/* Honeypot: hidden from people, filled by bots */}
          <input type="text" name="fax" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          {state.status === "error" ? (
            <p role="alert" className="rounded-btn bg-white px-4 py-3 text-negative-ink">
              {state.message} {bookContact.errorFallback}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            aria-busy={pending || undefined}
            className="group btn btn-lg btn-white w-full active:scale-[.99] disabled:opacity-60"
          >
            {pending ? "Sending" : c.submit}
            <ArrowSwap />
          </button>
        </form>
      )}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block font-medium">
        {label}
        {hint ? <span className="font-normal text-white/75"> {hint}</span> : null}
      </span>
      {children}
    </label>
  );
}
