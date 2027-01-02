"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { GlassAuditReport } from "@/components/ui/AuditReport";
import { MorphList } from "@/components/ui/MorphList";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { post as furniture } from "@/content/blog";

/**
 * THE AUDIT ASK, and the one CTA on a post that is not a dark photo band. It
 * is the homepage's audit section, sized for an article.
 *
 * It is deliberately the odd one out. Every other ask on the page closes
 * something; this one gives something away, so it reads as a product panel
 * rather than a page footer: light ground, navy type, the promises on the
 * left, and the deliverable drawn on the right. Showing what you get converts
 * better than describing it, and it is our own output rather than stock art.
 *
 * SIZED FOR AN ARTICLE COLUMN, not a page. It renders inside a post body at
 * roughly half the width a full section gets, so the heading is h3 rather than
 * h2 and every inset is a notch tighter. At page scale it was the loudest
 * thing on the article and pushed its own two columns into wrapping.
 *
 * It lays itself out by ITS OWN width, not the screen's: in an article it is half
 * as wide as on its own, and the field's button left room for two letters there.
 *
 * NOT a CtaBand variant. A two-column split with a rendered artefact and a
 * field in it is a different object from a photograph with text on top, and
 * folding it into CtaBand would give that component two layouts and one name.
 *
 * The numbers on the card are illustrative and the card says so. A mock that
 * presents itself as a real result is a fabricated record; this one does not.
 */
export function AuditPanel({
  heading,
  paragraph,
  ctaLabel,
  ctaHref,
}: {
  heading: string;
  paragraph: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const { points, form, image, report } = furniture.audit;
  const [open, setOpen] = useState(0);

  return (
    <div className="@container">
    <div className="grid gap-6 @xl:grid-cols-2 @xl:items-center @xl:gap-8 @4xl:gap-10">
      <div>
        <p className="font-display text-body-lg sm:text-h3 font-medium leading-snug tracking-tight text-balance text-light-text">
          {heading}
        </p>
        <p className="mt-3 text-body leading-relaxed text-light-muted">
          {keepLast(paragraph)}
        </p>

        {/* The promises, one open at a time. */}
        <MorphList compact items={points} open={open} onSelect={setOpen} className="mt-6" />
        <HandoffField
          placeholder={form.placeholder}
          label={form.label}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
        />
      </div>

      {/* The artefact: the homepage's frosted report in front of the same
          mountain (owner, 28 Dec 2026). */}
      <div className="relative isolate flex items-center justify-center overflow-hidden rounded-card bg-light-surface p-4 py-10 md:p-6 md:py-12">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="-z-10 object-cover object-[60%_0%]"
        />
        <GlassAuditReport report={report} />
      </div>
    </div>
    </div>
  );
}

/**
 * One field and one button, and it is a HANDOFF rather than a second funnel.
 *
 * The real audit needs an email as well, and standing up a second form here
 * would mean a second Supabase write and two places to keep the copy in step.
 * So this carries the URL to /free-website-audit as a query parameter, where
 * the hero's website field prefills from it (AuditFlowProvider in
 * components/sections/free-audit). Submitting empty still goes there, just without the
 * head start, and with JavaScript off the button is a plain link to the same
 * place.
 */
function HandoffField({
  placeholder,
  label,
  ctaLabel,
  ctaHref,
}: {
  placeholder: string;
  label: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const router = useRouter();
  const [site, setSite] = useState("");

  const target = site.trim()
    ? `${ctaHref}?site=${encodeURIComponent(site.trim())}#audit-form`
    : `${ctaHref}#audit-form`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(target);
      }}
      className="mt-5 flex flex-col gap-2 rounded-card border border-light-border bg-light-bg p-2 @md:flex-row @md:items-center @xl:flex-col @xl:items-stretch @4xl:flex-row @4xl:items-center"
    >
      <label className="sr-only" htmlFor="audit-panel-site">
        {label}
      </label>
      <input
        id="audit-panel-site"
        name="site"
        type="text"
        inputMode="url"
        autoComplete="url"
        value={site}
        onChange={(e) => setSite(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-body text-light-text outline-none placeholder:text-light-muted"
      />
      {/* Matches the shared Button's primary face. It cannot BE that component:
          Button renders a link, and this has to submit. */}
      <button
        type="submit"
        className="group btn-animated btn w-full active:scale-[.99] @md:w-auto @xl:w-full @4xl:w-auto"
      >
        {ctaLabel}
        <span aria-hidden className="btn-arrow">
          &rarr;
        </span>
      </button>
    </form>
  );
}
