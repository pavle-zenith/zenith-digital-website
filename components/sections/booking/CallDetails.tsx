"use client";

import { useRef, useState } from "react";

import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { SubmitButton } from "@/components/sections/free-audit/SubmitButton";
import { booking } from "@/content/book-a-call";
import { suggestEmail } from "@/lib/auditFields";
import { wrongFields, type BookingDetails, type BookingField } from "@/lib/bookingRequest";
import { cn } from "@/lib/utils";

const c = booking.details;

const inputCls =
  "mt-1.5 block min-h-12 w-full rounded-btn bg-light-bg px-4 py-2.5 text-body text-light-text outline-none transition placeholder:text-light-muted";

/**
 * Step 2. What they typed lives in BookingCard, so changing the time, or losing
 * it to somebody else, never empties the form. Checked here with the same
 * rules as on the server.
 */
export function CallDetails({
  details,
  wrong,
  pending,
  problem,
  sent,
  narrow = false,
  onChange,
  onWrong,
  onSubmit,
}: {
  details: BookingDetails;
  wrong: BookingField[];
  pending: boolean;
  problem: string | null;
  /** Sent without an answer: nothing may send it again. */
  sent: boolean;
  /** In a panel half as wide as the card: the button takes the full width. */
  narrow?: boolean;
  onChange: (patch: Partial<BookingDetails>) => void;
  onWrong: (fields: BookingField[]) => void;
  /** `fax` is the honeypot's value. */
  onSubmit: (fax: string) => void;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  /** The address the "Did you mean" offer was already made for. */
  const offered = useRef<string>(null);

  function edit(field: BookingField, value: string) {
    onChange({ [field]: value });
    if (wrong.includes(field)) onWrong(wrong.filter((f) => f !== field));
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const fields = wrongFields(details);
    onWrong(fields);
    if (fields.length > 0) {
      form.current?.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus();
      return;
    }
    // The call link goes to this address, so a likely slip holds the first tap;
    // a second one sends it as typed.
    const fix = suggestEmail(details.email);
    if (fix && offered.current !== details.email) {
      offered.current = details.email;
      setSuggestion(fix);
      return;
    }
    onSubmit(String(new FormData(e.currentTarget).get("fax") ?? ""));
  }

  const text = (field: BookingField, extra: React.InputHTMLAttributes<HTMLInputElement>) => {
    const isWrong = wrong.includes(field);
    const copy = c[field];
    return (
      <div className="min-w-0">
        <label htmlFor={`booking-${field}`} className="block font-medium">
          {copy.label}
        </label>
        <input
          id={`booking-${field}`}
          name={field}
          placeholder={copy.placeholder}
          value={details[field]}
          onChange={(e) => {
            edit(field, e.target.value);
            if (field === "email") setSuggestion(null);
          }}
          aria-invalid={isWrong || undefined}
          aria-describedby={isWrong ? `booking-${field}-error` : undefined}
          className={cn(inputCls, isWrong ? "border-3 border-negative-ink" : softRim)}
          {...extra}
        />
        {isWrong ? (
          <p id={`booking-${field}-error`} role="alert" className="mt-1.5 font-medium text-negative-ink">
            {copy.error}
          </p>
        ) : null}
        {field === "email" ? (
          // An offer: the address may be right, so the button still works.
          <div aria-live="polite">
            {suggestion ? (
              <p className="-mb-2 text-light-muted">
                {c.email.suggest}{" "}
                <button
                  type="button"
                  onClick={() => {
                    onChange({ email: suggestion });
                    setSuggestion(null);
                  }}
                  className="min-h-11 font-medium text-light-text underline underline-offset-4 transition [overflow-wrap:anywhere] hover:text-accent"
                >
                  {suggestion}
                </button>
                ?
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <form ref={form} noValidate onSubmit={submit} className="p-5 sm:p-6 lg:p-7">
      <h3
        id="booking-details"
        tabIndex={-1}
        // On phones the step row above already says it
        className="flex min-h-10 items-center font-display text-body-lg font-medium leading-snug tracking-tight outline-none max-md:sr-only sm:text-[1.25rem]"
      >
        {c.heading}
      </h3>

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-4 md:mt-3 lg:mt-4 lg:gap-5">
        {text("name", { type: "text", autoComplete: "name", required: true, maxLength: 100 })}
        {text("email", {
          type: "email",
          inputMode: "email",
          autoComplete: "email",
          autoCapitalize: "none",
          spellCheck: false,
          required: true,
          maxLength: 200,
          onBlur: () => setSuggestion(suggestEmail(details.email)),
        })}
        <div className="min-w-0 sm:col-span-2">
          <label htmlFor="booking-about" className="block font-medium">
            {c.about.label} <span className="font-normal text-light-muted">{c.about.hint}</span>
          </label>
          <textarea
            id="booking-about"
            name="about"
            rows={3}
            maxLength={1000}
            placeholder={c.about.placeholder}
            value={details.about}
            onChange={(e) => onChange({ about: e.target.value })}
            className={cn(inputCls, softRim, "field-sizing-content max-h-40 min-h-[6.5rem] resize-none")}
          />
        </div>
      </div>

      {/* Honeypot: hidden from people, filled by bots */}
      <input
        type="text"
        name="fax"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {sent ? null : (
        <div className={cn("mt-5 flex flex-col gap-3 lg:mt-6", !narrow && "sm:flex-row sm:items-center sm:gap-5")}>
          <SubmitButton pending={pending} className={cn("w-full shrink-0", narrow ? "btn-lg" : "sm:w-auto")}>
            {pending ? c.pending : c.submit}
          </SubmitButton>
          <p className={cn("text-light-muted", narrow ? "text-center text-balance" : "max-sm:text-center max-sm:text-balance")}>{c.note}</p>
        </div>
      )}
      {problem ? (
        <p role="alert" className="mt-4 max-w-[60ch] rounded-btn bg-light-surface px-4 py-3 font-medium">
          {problem}
        </p>
      ) : null}
    </form>
  );
}
