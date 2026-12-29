"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuditScene } from "@/components/sections/AuditScene";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { Section } from "@/components/ui/Section";
import { MorphList } from "@/components/ui/MorphList";
import { AUDIT_PATHS, siteField } from "@/content/free-website-audit";
import { audit } from "@/content/home";
import { checkSite } from "@/lib/auditFields";
import { writeFlow } from "@/lib/auditFlow";
import { cn } from "@/lib/utils";

/**
 * The free audit: heading, intro, three rows that open in place and the
 * website field on the left; on the right, an example audit playing in front
 * of a mountain (AuditScene). Only the example moves by itself; the rows wait
 * for a click, so the two never compete.
 */
export function Audit() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [open, setOpen] = useState(0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError("Enter your website address so we know what to review.");
      return;
    }
    const site = checkSite(url);
    if ("problem" in site) {
      setError(siteField.errors[site.problem]);
      return;
    }
    // As on the audit page: straight to step 2, the address kept in the
    // browser and never in the link.
    writeFlow({ site: site.url });
    router.push(AUDIT_PATHS.details);
  };

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left column: heading, intro, tabs, then the input pinned to the bottom */}
        <div className="flex flex-col">
          <h2 className="max-w-lg font-display text-h2 font-medium leading-tight tracking-tight text-balance">
            {audit.heading}
          </h2>
          <p className="mt-4 max-w-md text-body-lg md:mt-5 font-medium text-light-muted">
            {keepLast(audit.intro)}
          </p>

          <MorphList items={audit.tabs} open={open} onSelect={setOpen} className="mt-8 md:mt-10" />

          {/* Spacer: guarantees a minimum gap above the input, then mt-auto on
              the form fills any remaining height to pin it to the bottom. */}
          <div className="min-h-8 flex-1 md:min-h-12" aria-hidden />

          {/* Website field: one box with the button in it, two stacked on phones */}
          <form onSubmit={submit} noValidate>
            <div
              className={cn(
                "flex flex-col gap-3 sm:flex-row sm:items-center sm:rounded-card sm:p-2.5",
                softRim,
                "max-sm:border-0",
              )}
            >
            <input
              type="text"
              inputMode="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              placeholder={audit.inputPlaceholder}
              aria-label="Your website URL"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "audit-url-error" : undefined}
              className="min-w-0 flex-1 rounded-btn border-light-text/10 bg-light-bg bg-clip-padding px-4 py-3 text-body text-light-text outline-none placeholder:text-light-muted max-sm:border-3 sm:py-2.5"
            />
            <button
              type="submit"
              className="btn-animated group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[6px] px-6 py-3 sm:w-auto text-body font-medium text-accent-ink transition"
            >
              {audit.cta.label}{" "}
              <span aria-hidden className="btn-arrow">
                &rarr;
              </span>
            </button>
            </div>
            {/* negative-ink, not negative: #e5484d clears 3:1 for graphics but
                not 4.5:1 for text on a light fill. */}
            {error ? (
              <p
                id="audit-url-error"
                role="alert"
                className="mt-2 text-body text-negative-ink"
              >
                {error}
              </p>
            ) : null}
          </form>
        </div>

        {/* Right column: the example audit in front of a mountain */}
        <div className="relative isolate flex items-center justify-center overflow-hidden rounded-card bg-light-surface px-4 py-12 sm:px-8 sm:py-16 lg:max-xl:px-6">
          <Image
            src={audit.image}
            alt=""
            fill
            sizes="(min-width: 1440px) 640px, (min-width: 1024px) 48vw, 100vw"
            // Taller than its box and pulled up, so the summit clears the window.
            className="-z-10 object-cover object-[60%_0%] !-top-[8%] !h-[108%] max-sm:object-[64%_0%]"
          />
          <AuditScene />
        </div>
      </div>
    </Section>
  );
}
