"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useAuditFlow } from "@/components/sections/free-audit/AuditFlowProvider";
import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { SubmitButton } from "@/components/sections/free-audit/SubmitButton";
import { writeFlow } from "@/lib/auditFlow";
import { checkSite, type SiteProblem } from "@/lib/auditFields";
import { AUDIT_PATHS, siteField as c } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * Step 1: the one-field website form. Used three times on the landing page
 * (hero, CTA banner, closing section), so nobody scrolls back up to start. They
 * share the typed value through AuditFlowProvider; `idPrefix` keeps their
 * field ids unique.
 *
 * Checked in the browser with the same `checkSite` the server action
 * uses. A valid address is saved for step 2 in sessionStorage (never the
 * URL) and the visitor moves on; nothing is sent to us from this step.
 *
 * It sits straight on the page; `boxed` gives it a white box, for the banner's
 * dark photo.
 */
export function SiteField({
  idPrefix,
  formId,
  boxed = false,
  className,
}: {
  idPrefix: string;
  formId?: string;
  boxed?: boolean;
  className?: string;
}) {
  const { raw, setRaw, from } = useAuditFlow();
  const [error, setError] = useState<SiteProblem | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const inputId = `${idPrefix}-website`;
  const errorId = `${idPrefix}-website-error`;

  // Step 2 is small and static: fetch it before the tap.
  useEffect(() => {
    router.prefetch(AUDIT_PATHS.details);
  }, [router]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const site = checkSite(raw);
    if ("problem" in site) {
      setError(site.problem);
      inputRef.current?.focus();
      return;
    }
    // Not the goal: it was saved if they clicked one, and otherwise it isn't a choice.
    writeFlow({ site: site.url, from });
    router.push(AUDIT_PATHS.details);
  }

  return (
    <div
      className={cn(
        "w-full text-left",
        boxed ? "rounded-card border-3 border-white/35 bg-light-bg bg-clip-padding p-2.5" : "max-w-[600px]",
        className,
      )}
    >
      <form
        id={formId}
        noValidate
        onSubmit={onSubmit}
        className="flex scroll-mt-[calc(6rem+var(--announce-h))] flex-col gap-2.5 sm:flex-row"
      >
        <label htmlFor={inputId} className="sr-only">
          {c.label}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder={c.placeholder}
          value={raw}
          onChange={(e) => {
            setRaw(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "min-h-12 w-full min-w-0 flex-1 rounded-btn bg-light-bg px-4 py-2.5 text-body text-light-text outline-none transition placeholder:text-light-muted",
            error ? "border-3 border-negative-ink" : softRim,
          )}
        />
        <SubmitButton className={"w-full sm:w-auto"}>{c.submit}</SubmitButton>
      </form>
      {error ? (
        <p id={errorId} role="alert" className={cn("pt-2.5 font-medium text-negative-ink", boxed && "px-2.5 pb-1")}>
          {c.errors[error]}
        </p>
      ) : null}
    </div>
  );
}
