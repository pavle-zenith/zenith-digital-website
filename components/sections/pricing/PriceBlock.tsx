import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Ticks } from "@/components/sections/Packages";
import { Section } from "@/components/ui/Section";
import { priceBlockLabels as l, type PriceBlockData } from "@/content/price-block";
import type { Tone } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * One price, on the pages that sell something with a price of its own: the
 * migration guides, the migration service and the landing page service. In the
 * same order as a package card: price, terms, button, then what's in it.
 *
 * Dark by default. The migration guides use light, because the band above it
 * there is a dark one.
 */
export function PriceBlock({ id = "pricing", data, tone = "dark" }: { id?: string; data: PriceBlockData; tone?: Tone }) {
  const dark = tone === "dark";
  const soft = dark ? "text-white/75" : "text-light-muted";
  const rule = dark ? "border-border" : "border-light-border";
  const primary = dark ? "border-white bg-white text-bg hover:bg-white/90" : "btn-animated border-accent text-accent-ink";
  const secondary = dark
    ? "border-white/40 text-white hover:border-white/70 hover:bg-white/10"
    : "border-light-border text-light-text hover:bg-light-surface";

  return (
    <Section tone={tone} frameClassName="!py-14 md:!py-24" id={id}>
      <h2 className="max-w-3xl font-display text-h2 font-medium leading-tight tracking-tight text-balance">
        {data.heading}
      </h2>

      <div className={cn("mt-8 grid overflow-hidden rounded-card border md:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]", rule)}>
        <div className="p-5 md:p-8">
          <p className="font-display text-[3rem] font-medium leading-none tracking-tight md:text-[4rem]">{data.price}</p>
          <p className={cn("mt-3 text-body first-letter:uppercase", soft)}>{data.terms}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {data.ctas.map((cta, i) => (
              <Link
                key={cta.href}
                href={cta.href}
                className={cn(
                  "group inline-flex w-full items-center justify-center gap-2 rounded-btn border px-6 py-3 text-body font-medium transition sm:w-auto",
                  i ? secondary : primary,
                )}
              >
                {cta.label}
                <Arrow />
              </Link>
            ))}
          </div>
          <dl className={cn("mt-8 border-t pt-6", rule)}>
            <dt className={cn("text-body", soft)}>{l.timeline}</dt>
            <dd className="mt-1 font-display text-h3 font-medium leading-tight tracking-tight first-letter:uppercase">
              {data.timeline}
            </dd>
          </dl>
          <p className={cn("mt-5 text-body leading-relaxed", soft)}>{keepLast(data.note)}</p>
        </div>

        <div className={cn("border-t p-5 md:p-8 lg:border-l lg:border-t-0", rule, dark ? "bg-surface" : "bg-light-surface")}>
          <h3 className="font-display text-h3 font-medium leading-tight tracking-tight">{l.included}</h3>
          <Ticks list={data.included} className="mt-5 gap-y-3" />
          <h3 className={cn("mt-8 border-t pt-6 text-body font-medium", rule)}>{l.drivers}</h3>
          <p className={cn("mt-1.5 text-body", soft)}>{keepLast(inOneLine(data.drivers))}</p>
          <Link
            href={l.allPrices.href}
            className="group mt-6 inline-flex items-center gap-1.5 text-body font-medium underline decoration-current/40 underline-offset-4 transition hover:decoration-current"
          >
            {l.allPrices.label}
            <Arrow />
          </Link>
        </div>
      </div>
    </Section>
  );
}

/** ["Page count", "CMS collections", "Languages"] -> "Page count, CMS collections, languages." */
function inOneLine(items: string[]): string {
  const rest = items.slice(1).map((s) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s));
  return `${[items[0], ...rest].join(", ")}.`;
}

function Arrow() {
  return (
    <span aria-hidden className="btn-arrow">
      &rarr;
    </span>
  );
}
