import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditQuote as c } from "@/content/free-website-audit";
import { quoteOf } from "@/content/testimonials-data";

/**
 * One client in one row, closing the before/after band above it. The label
 * says what they hired us for: a website, not an audit.
 */
export function AuditQuote() {
  const q = quoteOf(c.id);

  return (
    <Section tone="light" frameClassName="!py-10 md:!py-14">
      <figure className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
        <blockquote className="max-w-[46ch] font-display text-h3 font-medium leading-snug tracking-tight">
          &ldquo;{keepLast(q.quote)}&rdquo;
        </blockquote>
        <figcaption className="flex items-center gap-4">
          {q.avatar ? (
            <Image
              src={q.avatar}
              alt={q.name}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-btn object-cover"
            />
          ) : null}
          <span className="leading-snug">
            <span className="flex items-center gap-1.5 font-medium">
              {q.name}
              <VerifiedCheck className="text-light-text" />
            </span>
            <span className="mt-0.5 block text-light-muted">
              {q.role}, {c.label.toLowerCase()}
            </span>
          </span>
        </figcaption>
      </figure>
    </Section>
  );
}
