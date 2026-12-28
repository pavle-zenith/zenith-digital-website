"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { AuditThanksView, type Submitted } from "@/components/sections/free-audit/AuditThanksView";
import { FlowBackdrop } from "@/components/sections/free-audit/FlowBackdrop";
import { readFlow } from "@/lib/auditFlow";
import { auditThanks as c } from "@/content/free-website-audit";

/**
 * On the local dev server, `/free-website-audit/thank-you?preview` opens the
 * page as if this had just been sent in. No email, so answering the question
 * sends nothing. Production builds drop it.
 */
const PREVIEW: Submitted = {
  domain: "example-studio.com",
  due: "Wednesday 30 December",
  verb: "find you on Google",
  email: "",
  site: "https://example-studio.com/",
};

/**
 * Step 3. Reads the submission kept in sessionStorage by step 2 (domain,
 * the delivery date fixed at submission, the goal's verb), so a refresh
 * shows the same page and fires nothing. Opened directly, with nothing
 * submitted this session: a neutral message and the way to the audit page.
 */
export function AuditThanks() {
  // undefined: not read yet; null: nothing submitted.
  const [submitted, setSubmitted] = useState<Submitted | null>();

  useEffect(() => {
    const preview =
      process.env.NODE_ENV === "development" && new URLSearchParams(window.location.search).has("preview");
    setSubmitted(preview ? PREVIEW : (readFlow().submitted ?? null));
  }, []);

  if (submitted === undefined) return <div className="flex-1" />;
  if (submitted) return <AuditThanksView submitted={submitted} />;

  return (
    <div className="relative isolate flex-1">
      {/* Step 2's framing: the mountain rises right under the button
          instead of floating at the foot of an empty page. */}
      <FlowBackdrop step="details" />
      <div className="frame !pb-[clamp(240px,30vw,400px)] !pt-[clamp(40px,7vw,88px)]">
        <div className="mx-auto max-w-[640px] text-center">
          <h1 className="font-display text-h1 font-medium tracking-tight text-balance">{c.empty.heading}</h1>
          <p className="mt-4 text-body-lg font-medium text-light-muted text-pretty">{c.empty.body}</p>
          <div className="mt-8">
            <Button cta={{ ...c.empty.cta, variant: "primary" }} tone="light" />
          </div>
        </div>
      </div>
    </div>
  );
}
