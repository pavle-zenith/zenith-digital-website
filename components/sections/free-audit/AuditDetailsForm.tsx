"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";

import { submitAudit, type AuditFormState } from "@/app/(site)/free-website-audit/actions";
import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { SubmitButton } from "@/components/sections/free-audit/SubmitButton";
import { AuditThanksView, type Submitted } from "@/components/sections/free-audit/AuditThanksView";
import { FlowBackdrop } from "@/components/sections/free-audit/FlowBackdrop";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { isGoal, readFlow, siteDomain, writeFlow, type AuditFlow } from "@/lib/auditFlow";
import { trackAuditStep, trackLead } from "@/lib/analytics";
import { checkSite, suggestEmail, type SiteProblem } from "@/lib/auditFields";
import { isEmail } from "@/lib/validators";
import {
  AUDIT_PATHS,
  NO_GOAL_VERB,
  auditDetails as c,
  auditGoals,
  auditPeople,
  siteField,
  type AuditGoal,
} from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

const initialState: AuditFormState = { status: "idle" };

const inputCls =
  "mt-1.5 block min-h-12 w-full rounded-btn bg-light-bg px-4 py-2.5 text-body text-light-text outline-none transition placeholder:text-light-muted";

/**
 * Step 2, kept short on purpose (owner, 28 Dec 2026): the email and one
 * optional note, sent through the submitAudit server action. A goal clicked
 * on the landing page goes along as a hidden field; it isn't asked again.
 *
 * The website from step 1 shows as a row. "Change" turns it into a field in
 * place, so nothing typed here is lost. Arriving without a website (a direct
 * visit, or storage blocked) gives the field straight away.
 *
 * `ts` is when step 1 opened, so autofill here can't trip the spam check's
 * minimum fill time. On success the delivery date the server worked out is
 * kept with the submission and the visitor moves to the thank-you page with
 * history replaced, so Back returns to step 1 rather than to a sent form.
 */
export function AuditDetailsForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(submitAudit, initialState);

  // Undefined until sessionStorage has been read after hydration.
  const [flow, setFlow] = useState<AuditFlow>();
  const [openedAt, setOpenedAt] = useState("");
  // Only set when one was clicked on the landing page.
  const [goal, setGoal] = useState<AuditGoal | null>(null);
  const [editing, setEditing] = useState(false);
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<SiteProblem | "mailbox" | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [inline, setInline] = useState<Submitted>();

  const emailRef = useRef<HTMLInputElement>(null);
  const websiteRef = useRef<HTMLInputElement>(null);
  const sent = useRef<{ site: string; email: string; goal: AuditGoal | null }>(null);
  /** The address the "Did you mean" offer was already made for. */
  const offered = useRef<string>(null);
  const tracked = useRef({ step: false, lead: false });

  useEffect(() => {
    const stored = readFlow();
    setFlow(stored);
    if (isGoal(stored.goal)) setGoal(stored.goal);
    setOpenedAt(String(stored.openedAt ?? Date.now()));
    if (!tracked.current.step) {
      tracked.current.step = true;
      trackAuditStep(2);
    }
  }, []);

  const storedSite = flow?.site && siteDomain(flow.site) ? flow.site : undefined;
  const showField = flow !== undefined && (editing || !storedSite);
  const siteError = error && error !== "mailbox" ? error : null;

  // A server-side field error lands on its field.
  useEffect(() => {
    if (state.status !== "error" || !state.field) return;
    setError(state.field === "email" ? "mailbox" : "invalid");
    (state.field === "email" ? emailRef : websiteRef).current?.focus();
  }, [state]);

  useEffect(() => {
    if (state.status !== "success" || !sent.current) return;
    if (!tracked.current.lead) {
      tracked.current.lead = true;
      trackLead("free-website-audit");
    }
    const submitted: Submitted = {
      domain: state.site,
      due: state.due,
      verb: sent.current.goal ? auditGoals[sent.current.goal].verb : NO_GOAL_VERB,
      email: sent.current.email,
      site: sent.current.site,
    };
    writeFlow({ submitted, goal: sent.current.goal ?? undefined });
    // Storage can be blocked in some in-app browsers: then show the thank-you
    // here rather than send the visitor to a page that can't know about it.
    if (readFlow().submitted) router.replace(AUDIT_PATHS.thanks);
    else setInline(submitted);
  }, [state, router]);

  if (inline) return <AuditThanksView submitted={inline} />;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const site = checkSite(showField ? website : (storedSite ?? ""));
    if ("problem" in site) {
      e.preventDefault();
      setError(site.problem);
      websiteRef.current?.focus();
      return;
    }
    if (!isEmail(email.trim())) {
      e.preventDefault();
      setError("mailbox");
      emailRef.current?.focus();
      return;
    }
    // Tapping Send right after typing skips the offer made on blur. The email is
    // our only way to reach them, so a likely slip holds the first tap; a
    // second one sends the address as typed.
    const fix = suggestEmail(email);
    if (fix && offered.current !== email) {
      e.preventDefault();
      offered.current = email;
      setSuggestion(fix);
      return;
    }
    setError(null);
    sent.current = { site: site.url, email: email.trim(), goal };
  }

  function change() {
    setWebsite((storedSite ?? "").replace(/^https?:\/\//, "").replace(/\/$/, ""));
    setEditing(true);
    requestAnimationFrame(() => websiteRef.current?.focus());
  }

  const serverError = state.status === "error" && !state.field ? state.message : null;

  return (
    <div className="relative isolate flex-1">
      <FlowBackdrop step="details" />
      <div className="frame !pb-[clamp(120px,14vw,180px)] !pt-[clamp(40px,6vw,72px)]">
        <div className="mx-auto max-w-[640px]">
          <div className="text-center">
            <h1 className="font-display text-h1 font-medium tracking-tight text-balance">{c.heading}</h1>
            <p className="mt-3.5 text-body-lg font-medium text-[color-mix(in_srgb,var(--color-light-text)_30%,var(--color-light-muted))]">
              {c.subhead}
            </p>
          </div>

          <form
            noValidate
            action={formAction}
            onSubmit={onSubmit}
            className="mt-8 flex flex-col gap-6 rounded-card border border-light-border bg-light-bg p-[clamp(20px,3.4vw,36px)]"
          >
            {/* The website: a row with "Change" when step 1 gave us one,
                a field otherwise or once "Change" is pressed. Reserved at the row's height until storage
                has been read, so nothing jumps after hydration. */}
            {!showField ? (
              <div
                className={cn(
                  "flex min-h-14 items-center justify-between gap-4 rounded-btn bg-light-surface py-1.5 pl-4 pr-2 max-sm:gap-1.5 max-sm:pl-3.5",
                  flow === undefined && "invisible",
                )}
              >
                <span className="min-w-0 font-medium [overflow-wrap:anywhere]">{siteDomain(storedSite)}</span>
                <button
                  type="button"
                  onClick={change}
                  className="inline-flex min-h-11 shrink-0 items-center px-2 font-medium underline underline-offset-4 transition hover:text-accent"
                >
                  {c.change}
                </button>
                <input type="hidden" name="website" value={storedSite ?? ""} />
              </div>
            ) : (
              <div>
                <label htmlFor="audit-website" className="block font-medium">
                  {c.website.label}
                </label>
                <input
                  ref={websiteRef}
                  id="audit-website"
                  name="website"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder={c.website.placeholder}
                  value={website}
                  onChange={(e) => {
                    setWebsite(e.target.value);
                    if (siteError) setError(null);
                  }}
                  aria-invalid={siteError ? true : undefined}
                  aria-describedby={siteError ? "audit-website-error" : undefined}
                  className={cn(inputCls, siteError ? "border-3 border-negative-ink" : softRim)}
                />
                {siteError ? (
                  <p id="audit-website-error" role="alert" className="mt-2 font-medium text-negative-ink">
                    {siteField.errors[siteError]}
                  </p>
                ) : null}
              </div>
            )}

            <div>
              <label htmlFor="audit-email" className="block font-medium">
                {c.email.label}
              </label>
              <input
                ref={emailRef}
                id="audit-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                required
                placeholder={c.email.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSuggestion(null);
                  if (error === "mailbox") setError(null);
                }}
                onBlur={() => setSuggestion(suggestEmail(email))}
                aria-invalid={error === "mailbox" || undefined}
                aria-describedby={error === "mailbox" ? "audit-email-error" : undefined}
                className={cn(inputCls, error === "mailbox" ? "border-3 border-negative-ink" : softRim)}
              />
              {error === "mailbox" ? (
                <p id="audit-email-error" role="alert" className="mt-2 font-medium text-negative-ink">
                  {c.email.error}
                </p>
              ) : null}
              {/* An offer: the address may be right, so Send still works. */}
              <div aria-live="polite">
                {suggestion ? (
                  <p className="-mb-2.5 mt-1 text-light-muted">
                    {c.email.suggest}{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setEmail(suggestion);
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
            </div>

            <div>
              <label htmlFor="audit-note" className="block font-medium">
                {c.note.label} <span className="font-normal text-light-muted">{c.optional}</span>
              </label>
              <textarea
                id="audit-note"
                name="note"
                rows={2}
                placeholder={c.note.placeholder}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className={cn(inputCls, softRim, "resize-y leading-normal max-sm:min-h-[6.25rem]")}
              />
            </div>

            <input type="hidden" name="goal" value={goal ?? ""} />
            <input type="hidden" name="from" value={flow?.from ?? ""} />
            <input type="hidden" name="ts" value={openedAt} />
            {/* Honeypot: hidden from people, filled by bots. Not named after
                anything a browser autofills ("company" is), so it stays empty
                for a real person. */}
            <input
              type="text"
              name="audit-ref"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div>
              <SubmitButton pending={pending} className="w-full">
                {pending ? c.pending : c.submit}
              </SubmitButton>
              {serverError ? (
                <p role="alert" className="mt-3 font-medium text-negative-ink">
                  {serverError} {c.errorFallback}
                </p>
              ) : null}
            </div>
          </form>

          <p className="mx-auto mt-5 flex w-fit max-w-full items-center gap-3 rounded-card bg-light-bg/85 py-2 pl-2 pr-4 text-body font-medium leading-snug backdrop-blur-xl">
            <Image
              src={auditPeople.face}
              alt={auditPeople.faceAlt}
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-btn object-cover"
            />
            <span>{keepLast(c.privacyNote)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
