import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { faqSection } from "@/content/home";
import type { CtaLink } from "@/lib/types";
import { cn } from "@/lib/utils";

type FaqData = {
  heading: string[];
  subhead?: string;
  ctas: CtaLink[];
  items: { q: string; a: string }[];
};

/**
 * FAQ (Trueform layout). Left: sticky two-line heading, subhead, and two buttons.
 * Right: an accordion where each question is its own bordered rounded card that
 * expands to reveal the answer. Feeds FAQPage JSON-LD on the page. Defaults to
 * the homepage content; other pages pass their own `data` (e.g. /book-a-call).
 */
export function Faq({
  data = faqSection,
  frameClassName = "!py-16 md:!py-20",
  firstOpen = false,
  pale = false,
  children,
}: {
  data?: FaqData;
  /** The section's vertical padding, for a page with its own rhythm. */
  frameClassName?: string;
  /** Starts with the first answer showing. */
  firstOpen?: boolean;
  /** On the pale ground, with white cards. */
  pale?: boolean;
  /** Under the heading, in the left column. */
  children?: React.ReactNode;
}) {
  return (
    <Section tone="light" className={cn(pale && "!bg-light-surface")} frameClassName={frameClassName}>
      {/* With only a heading above it, the list sits closer on phones */}
      <div
        className={cn(
          "grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-16",
          data.subhead || data.ctas.length > 0 ? "gap-8 md:gap-12" : "gap-6 md:gap-12",
        )}
      >
        {/* Left: sticky heading */}
        <div className="lg:sticky lg:top-[calc(6rem+var(--announce-h))] lg:self-start">
          <h2 className="font-display text-h2 font-medium leading-tight tracking-tight">
            {data.heading.map((line, i) => (
              <span key={line} className={cn("block", pale && i > 0 && "text-light-muted")}>
                {line}
              </span>
            ))}
          </h2>
          {data.subhead ? (
            <p className="mt-4 max-w-md text-body-lg md:mt-6 font-medium text-light-muted">
              {keepLast(data.subhead)}
            </p>
          ) : null}
          {data.ctas.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              {data.ctas.map((cta) => (
                <Button key={cta.href} cta={cta} tone="light" />
              ))}
            </div>
          ) : null}
          {children}
        </div>

        {/* Right: accordion of bordered cards */}
        <FaqAccordion items={data.items} firstOpen={firstOpen} linkOffers cardClassName={cn(pale && "bg-light-bg")} />
      </div>
    </Section>
  );
}
