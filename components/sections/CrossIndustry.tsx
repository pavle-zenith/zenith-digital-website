import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassMuted, glassRimNight } from "@/components/sections/free-audit/ShowcaseCard";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Section } from "@/components/ui/Section";
import { crossIndustry } from "@/content/home";
import { publicImageSize } from "@/lib/imageSize";
import { cn, servesRaw } from "@/lib/utils";

type Client = (typeof crossIndustry.items)[number];

const HALF = Math.ceil(crossIndustry.items.length / 2);

/**
 * "Seven years of cross-industry projects" (owner, 28 Dec 2026): half the
 * clients slide slowly along the top on the plain section, the other half the
 * opposite way along the bottom, and between them, from rail to rail, dark
 * glacier ice with the title and three results on glass.
 */
export function CrossIndustry() {
  return (
    <Section tone="light" frameClassName="!py-0">
      <ClientRow clients={crossIndustry.items.slice(0, HALF)} label={crossIndustry.labels.clients} />

      <div className="frame-bleed relative isolate overflow-hidden bg-night px-[clamp(20px,4vw,64px)] py-14 text-white md:py-24">
        <Image
          src={crossIndustry.image}
          alt=""
          fill
          sizes="(max-width: 767px) 400vw, (min-width: 1440px) 1440px, 120vw"
          className="-z-10 object-cover"
        />
        <h2 className="mx-auto max-w-3xl text-center font-display text-h2 font-medium leading-tight tracking-tight text-balance">
          {crossIndustry.heading}
        </h2>
        <div className="mt-8 grid gap-3 md:mt-12 md:grid-cols-3 md:gap-4">
          {crossIndustry.results.map((result) => (
            // This ice is close to black: the glass is whiter and lifts it further than
            // the recipe does, without the blue that would bring up in the rim.
            <div
              key={result.title}
              className={cn(
                "type-card bg-white/90! p-5 text-light-text backdrop-brightness-[6]! backdrop-saturate-[.3] lg:p-7",
                glassRimNight,
              )}
            >
              <span className="grid h-11 w-11 place-items-center rounded-[6px] bg-accent text-accent-ink">
                <FeatureIcon name={result.icon} />
              </span>
              <h3 className="mt-6 font-display text-[1rem] font-medium md:text-body-lg lg:text-[1.25rem] leading-snug tracking-tight text-balance md:mt-10">
                {result.title}
              </h3>
              <p className={cn("mt-2 text-body leading-relaxed", glassMuted)}>{keepLast(result.text)}</p>
            </div>
          ))}
        </div>
      </div>

      <ClientRow clients={crossIndustry.items.slice(HALF)} label={crossIndustry.labels.more} reverse />
    </Section>
  );
}

/**
 * One row of clients, logo over a line on the work, sliding without end. It
 * holds still under the pointer. With reduced motion it doesn't move, and the
 * row scrolls by hand instead.
 */
function ClientRow({
  clients,
  label,
  reverse,
}: {
  clients: Client[];
  label: string;
  reverse?: boolean;
}) {
  return (
    <div className="frame-bleed overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
      {/* The set twice, so moving it by half its length loops without a seam. */}
      <div data-reverse={reverse || undefined} className="flex w-max animate-marquee-read">
        <ClientList clients={clients} label={label} />
        <ClientList clients={clients} />
      </div>
    </div>
  );
}

/** Without a `label` it is the copy that fills the loop, hidden from screen readers. */
function ClientList({ clients, label }: { clients: Client[]; label?: string }) {
  return (
    <ul aria-label={label} aria-hidden={!label || undefined} className={cn("flex", !label && "motion-reduce:hidden")}>
      {clients.map((client) => (
        <li
          key={client.name}
          className="w-[17.5rem] shrink-0 border-r border-light-border px-6 py-7 md:w-[22rem] md:px-8 md:py-9"
        >
          <Image
            src={client.logo}
            unoptimized={servesRaw(client.logo)}
            alt={label ? client.name : ""}
            {...(publicImageSize(client.logo) ?? { width: 120, height: 26 })}
            sizes="112px"
            className="h-6 w-auto max-w-[112px] object-contain object-left"
          />
          <p className="mt-4 text-[0.9375rem] leading-snug text-light-muted md:text-body">{keepLast(client.text)}</p>
        </li>
      ))}
    </ul>
  );
}
