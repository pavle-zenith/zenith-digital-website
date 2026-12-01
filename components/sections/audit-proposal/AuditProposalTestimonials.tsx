import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import type { AuditProposalPage } from "@/content/proposals/types";
import { attribution, testimonial } from "@/content/testimonials-data";
import { COLUMN, DocHeading } from "./parts";

type Testimonials = NonNullable<AuditProposalPage["testimonials"]>;

/**
 * A row of client testimonials (Expedite, owner, 1 Dec 2026), in place of a
 * single "similar project". The words come from content/testimonials-data.ts
 * by id, never retyped.
 *
 * THE ONE BREAKOUT IN THE READING COLUMN. Three quotes of 120 to 170
 * characters don't fit three across a 46rem column without wrapping into
 * narrow towers, so the row runs wider, like a figure in an article: the
 * heading stays on the column's edge, the cards span a wider centred band
 * beneath it. A hairline grid, the site's own, stacked on phones. Names carry
 * the verified tick (CLAUDE.md §15).
 */
export function AuditProposalTestimonials({ testimonials }: { testimonials: Testimonials }) {
  const quotes = testimonials.quotes.map((id) => testimonial(id));
  return (
    <Section id={testimonials.id} tone="light" className="doc-anchor" frameClassName="!py-14 md:!py-20">
      <div className={COLUMN}>
        <DocHeading heading={testimonials.heading} />
      </div>
      <ul
        role="list"
        className="mx-auto grid w-full max-w-[72rem] gap-px overflow-hidden rounded-card border border-light-border bg-light-border md:grid-cols-3"
      >
        {quotes.map((q) => (
          <li key={q.id} className="flex flex-col bg-light-bg p-6 break-inside-avoid md:p-7">
            <blockquote className="font-display text-body-lg font-medium leading-snug tracking-tight text-light-text text-pretty">
              &ldquo;{q.quote}&rdquo;
            </blockquote>
            <div className="mt-auto flex items-center gap-3 pt-6">
              {q.avatar ? (
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[6px] bg-light-surface">
                  <Image src={q.avatar} alt={q.name} fill sizes="44px" className="object-cover" />
                </span>
              ) : null}
              <span className="min-w-0 text-body">
                <span className="flex items-center gap-1.5 font-medium text-light-text">
                  {q.name}
                  <VerifiedCheck className="text-light-text" />
                </span>
                <span className="block text-light-muted">{attribution(q)}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
