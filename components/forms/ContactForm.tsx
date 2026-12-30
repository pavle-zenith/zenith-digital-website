"use client";

import { useActionState, useEffect } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import {
  submitContact,
  type ContactFormState,
} from "@/app/(site)/book-a-call/actions";
import { bookContact } from "@/content/book-a-call";
import { SubmitButton } from "@/components/sections/free-audit/SubmitButton";
import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { trackLead } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { OpenedAt } from "@/components/forms/OpenedAt";

const initialState: ContactFormState = { status: "idle" };

const inputCls = cn(
  "min-h-12 w-full rounded-btn bg-light-bg px-4 py-2.5 text-body text-light-text outline-none transition placeholder:text-light-muted",
  softRim,
);

/** White with a soft white edge, for the night section it sits on. */
const box = "tone-light rounded-card border-3 border-white/35 bg-light-bg bg-clip-padding text-light-text";

/**
 * Contact form on /book-a-call, for anyone who won't book a slot. Name, email,
 * optional website, message, honeypot, inline success/error. Submits through
 * the submitContact server action; no redirect.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  useEffect(() => {
    if (state.status === "success") trackLead("contact");
  }, [state.status]);

  // Refill what the visitor typed when the server sends an error back.
  const values = state.status === "error" ? (state.values ?? {}) : {};

  if (state.status === "success") {
    return (
      <div
        className={cn(box, "self-start p-6 sm:p-8")}
        role="status"
      >
        <p className="font-display text-body-lg font-medium">
          {keepLast(bookContact.success)}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className={cn(box, "relative p-4 sm:p-7 lg:p-8")}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="name"
          type="text"
          required
          defaultValue={values.name}
          {...bookContact.fields.name}
        />
        <Field
          name="email"
          type="email"
          required
          defaultValue={values.email}
          {...bookContact.fields.email}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field
          name="phone"
          type="tel"
          inputMode="tel"
          defaultValue={values.phone}
          {...bookContact.fields.phone}
        />
        <Field
          name="website"
          type="text"
          inputMode="url"
          defaultValue={values.website}
          {...bookContact.fields.website}
        />
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-body font-medium">
          {bookContact.fields.message.label}
        </span>
        <textarea
          name="message"
          rows={4}
          required
          defaultValue={values.message}
          placeholder={bookContact.fields.message.placeholder}
          className={cn(inputCls, "block resize-y")}
        />
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:items-end">
        <Field
          name="check"
          type="text"
          inputMode="numeric"
          required
          defaultValue={values.check}
          label={bookContact.fields.check.label}
          placeholder={bookContact.fields.check.placeholder}
        />
        <SubmitButton pending={pending} className="w-full max-sm:mt-1">
          {pending ? "Sending" : bookContact.submit}
        </SubmitButton>
      </div>

      {/* When the form appeared, for the spam check's minimum fill time */}
      <OpenedAt />

      {/* Honeypot — hidden from people, filled by bots */}
      <input
        type="text"
        name="fax"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {state.status === "error" ? (
        <p className="mt-4 text-body text-negative-ink" role="alert">
          {state.message} {bookContact.errorFallback}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  name,
  type,
  label,
  hint,
  placeholder,
  inputMode,
  required = false,
  defaultValue,
}: {
  name: string;
  type: string;
  label: string;
  hint?: string;
  placeholder: string;
  inputMode?: "url" | "tel" | "numeric";
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-body font-medium">
        {label}
        {hint ? <span className="font-normal text-light-muted"> {hint}</span> : null}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        inputMode={inputMode}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className={inputCls}
      />
    </label>
  );
}
