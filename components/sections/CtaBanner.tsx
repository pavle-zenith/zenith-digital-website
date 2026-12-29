import Image from "next/image";
import Link from "next/link";

import { CtaChecks } from "@/components/sections/CtaChecks";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { checksFor, ctaMarks, ctaScenes, type CtaScene } from "@/content/cta";
import { cn } from "@/lib/utils";

export type CtaData = {
  heading: string | string[];
  paragraph: string;
  /** Left out when `children` takes the button's place. */
  cta?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  /** The promises under the text; by default the ones that fit where the button leads. */
  checks?: string[];
};

/**
 * The call to action between two sections (Stripe Sessions style, in the free
 * audit page's design since 28 Dec 2026): a mountain edge to edge of the
 * frame, the Wix badges at its top, and the heading, line and promises at its
 * foot with a filled white button to their right. `children` takes the
 * button's place where there is something to fill in (the audit page's
 * website field), which needs more width, so it sits beside the text from lg.
 *
 * The one that ends a page is ClosingCta.
 */
export function CtaBanner({
  data,
  children,
}: {
  /** `scene`: a page with two banners gives the first the other mountain. */
  data: CtaData & { scene?: CtaScene };
  children?: React.ReactNode;
}) {
  const scene = ctaScenes[data.scene ?? "peak"];
  const checks = data.checks ?? (data.cta ? checksFor(data.cta.href) : []);

  return (
    <Section tone="light" frameClassName="!py-0">
      <div className="tone-dark frame-bleed relative overflow-hidden">
        {/* Background image */}
        <Image
          src={scene.image}
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1440px"
          className={cn("object-cover", scene.imageClassName)}
          aria-hidden
        />
        {/* Bottom-heavy scrim so the bottom-anchored content reads */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-t",
            // Dark all over, the night picture needs less, except on phones,
            // where the text crosses its lit ridge. In the dusk one the text
            // climbs over the bright range until xl.
            scene.night
              ? "from-black/75 via-black/60 to-black/20 md:from-black/70 md:via-black/35 md:to-transparent lg:via-black/10"
              : "from-black/80 via-black/65 to-black/10 lg:via-black/50 lg:to-transparent xl:from-black/70 xl:via-black/25",
          )}
          aria-hidden
        />

        {/* Content pinned to the bottom: text left, button right */}
        <div
          className="relative flex min-h-[540px] flex-col justify-end gap-16 px-5 py-12 md:gap-24 md:p-14 lg:min-h-[560px]"
        >
          <ul className="mb-auto flex items-center gap-4">
            {ctaMarks.map((mark) => (
              <li key={mark.src}>
                {/* Raw, like the homepage hero's: small, already-trimmed WebP */}
                <Image
                  src={mark.src}
                  alt={mark.alt}
                  width={mark.width}
                  height={240}
                  unoptimized
                  className="h-16 w-auto object-contain sm:h-20"
                />
              </li>
            ))}
          </ul>
          <div
            className={cn(
              "flex flex-col gap-6 md:gap-8",
              children
                ? "lg:flex-row lg:items-end lg:justify-between lg:gap-12"
                : "md:flex-row md:items-end md:justify-between",
            )}
          >
            <div className="max-w-3xl">
              <h2 className="font-display text-h2 font-medium leading-[1.1] max-sm:text-statement tracking-tight text-balance text-white">
                {[data.heading].flat().join(" ")}
              </h2>
              <p className="mt-4 max-w-xl text-body-lg font-medium text-white/80">
                {keepLast(data.paragraph)}
              </p>
              <CtaChecks checks={checks} dark className="mt-5" />
            </div>
            {children}
            {/* Phones: both buttons full width and stacked, matching the
                shared Button. Auto width side by side from sm up. */}
            {data.cta ? (
              <div className="flex w-full shrink-0 flex-col gap-3 self-start sm:w-auto sm:flex-row sm:flex-wrap md:self-end">
                <Link
                  href={data.cta.href}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-white px-6 py-3 text-body font-medium text-bg transition hover:bg-white/90 sm:w-auto"
                >
                  {data.cta.label} <span aria-hidden className="btn-arrow">&rarr;</span>
                </Link>
                {data.ctaSecondary ? (
                  <Link
                    href={data.ctaSecondary.href}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-white/30 px-6 py-3 text-body font-medium text-white transition hover:bg-white/10 sm:w-auto"
                  >
                    {data.ctaSecondary.label} <span aria-hidden className="btn-arrow">&rarr;</span>
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
