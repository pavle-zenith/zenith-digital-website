import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { GuaranteeNote } from "@/components/sections/pricing/GuaranteeNote";
import { PackageDetails } from "@/components/sections/pricing/PackageDetails";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { PeakVideo } from "@/components/ui/PeakVideo";
import { Section } from "@/components/ui/Section";
import { liveGuarantee } from "@/content/guarantee";
import { packages, type WebsitePackage } from "@/content/packages";
import { costCalculatorRoutable } from "@/content/tools/status";
import { words } from "@/components/ui/words";
import { money } from "@/components/ui/money";
import { cn } from "@/lib/utils";

/**
 * The three website packages (owner's brief and changes, 29 Dec 2026).
 *
 * Two halves on top, The Search Ascent and The Zenith, lined up row by row so
 * they compare at a glance. Under them a 70/30 row: Website in a week, and the
 * offer for agencies.
 *
 * The Search Ascent leads (owner, 29 Dec 2026, in place of The Zenith): it comes
 * first, and it alone is bright, moves, and has the badge and a filled button.
 * The Zenith is second: a dark, still night and an outline button. The owner
 * turned down a version where every card had a look of its own ("nothing stands
 * out"), so if anything competes with the lead, quiet it further.
 */
export function Packages({
  id = "pricing",
  heading = packages.heading,
  intro = packages.intro,
}: {
  /** The section's anchor. */
  id?: string;
  /** The /pricing page has its own, since its hero already says "fixed prices". */
  heading?: string;
  intro?: string;
} = {}) {
  const p = packages;
  const [ascent, zenith, week] = p.items;
  const links = p.links.filter((l) => costCalculatorRoutable || l !== p.links[1]);

  return (
    <div className="relative isolate overflow-hidden bg-night">
      <Image
        src={p.ground}
        alt=""
        fill
        sizes="(min-width: 768px) 130vw, 300vw"
        quality={60}
        className="-z-10 object-cover opacity-20"
      />
      <Section tone="dark" id={id} className="!bg-transparent scroll-mt-[calc(4rem+var(--announce-h))]" frameClassName="!py-16 md:!py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">{heading}</h2>
          <p className="mt-4 text-body-lg font-medium text-white/85">{keepLast(intro)}</p>
        </div>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-10">
          <MainPackage item={ascent} lead />
          <MainPackage item={zenith} />
          <SmallPackage item={week} />

          <article className={cn(quietBox, "flex flex-col gap-5 md:col-span-10 md:max-lg:flex-row md:max-lg:items-center md:max-lg:justify-between md:max-lg:gap-10 lg:col-span-3")}>
            <div className="max-w-2xl">
              <h3 className="font-display text-h3 font-medium leading-tight tracking-tight text-balance">
                {p.whiteLabel.heading}
              </h3>
              <p className="mt-3 text-body text-white/75">{keepLast(p.whiteLabel.paragraph)}</p>
            </div>
            <Link
              href={p.whiteLabel.ctas[0].href}
              className={cn(button, buttonOutline, "w-full shrink-0 sm:w-auto sm:self-start md:max-lg:self-center lg:mt-auto")}
            >
              {p.whiteLabel.ctas[0].label}
              <Arrow />
            </Link>
          </article>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={cn(button, buttonOutline, "w-full sm:w-auto")}>
              {link.label}
              <Arrow />
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}

const quietBox = "rounded-card border border-white/15 bg-night/50 p-5 backdrop-blur-xl md:p-8";

const button =
  "group btn whitespace-nowrap transition";
const buttonOutline = "border border-white/40 text-white hover:border-white/70 hover:bg-white/10";
const buttonSolid = "btn-animated";

/**
 * One of the two halves: name and lead, then price and button, then what's
 * included. From md the halves share all three rows (subgrid), so prices, buttons
 * and lists start level however long each lead is.
 */
function MainPackage({ item, lead = false }: { item: WebsitePackage; lead?: boolean }) {
  const guarantee = item.id === "zenith" ? liveGuarantee() : null;
  const { included } = item;
  const soft = lead ? "text-light-text/80" : "text-white/85";
  const ticks = <Ticks list={item.list} className="gap-y-3 xl:grid-cols-[1.15fr_1fr] xl:gap-x-6" />;

  return (
    <article
      className={cn(
        "relative isolate flex flex-col overflow-hidden rounded-card border-3 bg-clip-padding md:col-span-5 md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0",
        lead ? "tone-light ascent-sky border-white/60 bg-origin-padding text-light-text" : "border-white/15 bg-night",
      )}
    >
      <div className="p-5 pb-0 md:p-6 md:pb-0 lg:p-8 lg:pb-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 max-lg:justify-between lg:gap-x-4">
          <h3 className="font-display text-[1.375rem] font-medium leading-tight tracking-tight lg:text-[2rem]">{item.name}</h3>
          {lead ? (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[0.75rem] font-medium leading-tight text-accent-ink lg:px-3 lg:text-[0.8125rem]">
              {packages.badge}
            </span>
          ) : null}
        </div>
        {/* Never smaller than 16px: "The Search Ascent" doesn't say "website", and
            this line does. */}
        <p
          className={cn(
            "mt-3 text-[1.0625rem] font-medium leading-snug lg:text-[1.25rem] lg:leading-snug",
            // The Zenith's is two sentences: wide enough for one a line.
            item.id === "zenith" ? "xl:max-w-[33rem]" : "max-w-[24rem]",
          )}
        >
          {keepLast(item.lead)}
        </p>
      </div>

      <div className={cn("relative p-5 pt-7 md:p-6 md:pt-7 lg:p-8 lg:pt-10", lead && "max-sm:pb-[52%] md:max-lg:pb-[52%] lg:max-xl:pb-16")}>
        {lead ? <AscentScene /> : <NightPeak />}
        <Price item={item} className="text-[3.25rem] lg:text-[4.5rem]" />
        <p className={cn("mt-3 text-body", soft)}>{words(item.terms)}</p>
        <PackageLinks item={item} lead={lead} />
      </div>

      <div
        className={cn(
          "border-t md:p-6 lg:px-8 lg:py-7",
          lead ? "border-light-text/10 bg-light-bg p-5" : "border-white/15 bg-night/40 px-5 py-2 backdrop-blur-lg",
        )}
      >
        {included ? (
          <>
            <p className="text-body font-medium">{words(included.title)}</p>
            <p className={cn("mt-0.5 text-body", soft)}>{words(included.body)}</p>
            <p className="mb-3 mt-4 text-body font-medium">{keepLast(included.then)}</p>
          </>
        ) : null}
        {/* On phones only the lead's list is open. */}
        {lead ? (
          ticks
        ) : (
          <PackageDetails label={packages.toggle} name={item.name}>
            <div className="max-md:pb-3 max-md:pt-2">{ticks}</div>
          </PackageDetails>
        )}
        {guarantee ? <GuaranteeNote {...guarantee} /> : null}
      </div>
    </article>
  );
}

/**
 * Three climbers under a summit, behind the lead's price and button. It keeps the
 * video's own shape, so the still and the video line up exactly, and stands on
 * the row's foot at the card's right edge with the card's sky above it. In a wide
 * card the climbers walk to the right of the words. In a narrow one (phones, and
 * tablets with two cards side by side) there's no room beside them, so the row
 * gets taller and the scene comes under the button.
 */
function AscentScene() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 right-0 -z-10 aspect-video w-[120%] [mask-image:linear-gradient(transparent,#000_22%)] sm:max-md:w-[110%] lg:w-full xl:w-[110%]"
    >
      <Image src={packages.scene.still} alt="" fill sizes="(min-width: 640px) 720px, 120vw" className="object-cover" />
      <PeakVideo src={packages.scene.video} />
    </div>
  );
}

/**
 * The Zenith's mountain at night. The summit hangs from the price, a set share of
 * the card's width from its right edge, so it stays clear of the words at every
 * size. Kept dark: it's the second card.
 */
function NightPeak() {
  return (
    <div
      aria-hidden
      className="absolute right-[calc(12%-53.4rem)] top-[-13.8rem] -z-10 h-[52.75rem] w-[93.75rem] opacity-50 [mask-image:linear-gradient(#000_80%,transparent)] lg:right-[calc(10%-53.4rem)] lg:top-[-14.2rem] xl:right-[calc(18%-53.4rem)] xl:top-[-15.2rem]"
    >
      <Image src={packages.night} alt="" fill sizes="1500px" className="object-cover" />
    </div>
  );
}

/** The wide small box: the offer on the left, its list on the right. */
function SmallPackage({ item }: { item: WebsitePackage }) {
  return (
    <article
      className={cn(quietBox, "max-md:pb-2 md:col-span-10 md:grid md:grid-cols-2 md:gap-8 lg:col-span-7 xl:gap-12")}
    >
      <div className="flex flex-col">
        <h3 className="font-display text-h3 font-medium leading-tight tracking-tight">{item.name}</h3>
        <p className="mt-2 text-[1rem] leading-snug text-white/85">{keepLast(item.lead)}</p>
        <Price item={item} className="mt-5 text-[2.5rem] md:text-[3rem]" />
        <p className="mt-2 text-body text-white/75">{words(item.terms)}</p>
        <div className="mt-auto pt-6">
          {item.page ? (
            <Link href={item.page.href} className={cn(button, buttonOutline, "w-full lg:w-auto lg:px-10")}>
              {item.page.label}
              <span className="sr-only">: {item.name}</span>
              <Arrow />
            </Link>
          ) : (
            <BookLink item={item} className={cn(buttonOutline, "w-full lg:w-auto lg:px-10")} />
          )}
        </div>
      </div>
      <div className="max-md:mt-2 md:pt-1">
        <PackageDetails label={packages.toggle} name={item.name}>
          <Ticks list={item.list} className="gap-y-2.5 max-md:pb-3 max-md:pt-1" />
        </PackageDetails>
      </div>
    </article>
  );
}

/** One-time or monthly is said right beside the number. */
function Price({ item, className }: { item: WebsitePackage; className: string }) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2.5 leading-none", className)}>
      <span className="font-display font-medium tracking-tight tabular-nums">{money(item.price)}</span>
      <span className="text-[1.125rem] font-medium leading-none">{item.per}</span>
    </p>
  );
}

/**
 * A package with a page of its own sends people there first, and to a call second.
 * Stacked, because side by side the second one covers the front climber.
 */
function PackageLinks({ item, lead }: { item: WebsitePackage; lead: boolean }) {
  const main = cn(lead ? buttonSolid : buttonOutline, "w-full sm:max-md:w-auto");
  return (
    <div className="mt-6 flex flex-col gap-3 sm:max-md:flex-row lg:mt-7 lg:w-fit">
      {item.page ? (
        <>
          <Link href={item.page.href} className={cn(button, main)}>
            {item.page.label}
            <span className="sr-only">: {item.name}</span>
            <Arrow />
          </Link>
          <BookLink
            item={item}
            className="w-full border border-light-text/25 bg-white/50 hover:bg-white/80 sm:max-md:w-auto"
          />
        </>
      ) : (
        <BookLink item={item} className={cn(main, "lg:px-10")} />
      )}
    </div>
  );
}

function BookLink({ item, className }: { item: WebsitePackage; className: string }) {
  return (
    <Link href={item.cta.href} className={cn(button, className)}>
      {item.cta.label}
      <span className="sr-only"> about {item.name}</span>
      <Arrow />
    </Link>
  );
}

export function Ticks({ list, className }: { list: string[]; className?: string }) {
  return (
    <ul className={cn("grid", className)}>
      {list.map((line) => (
        <li key={line} className="flex items-start gap-3 text-body leading-normal">
          <FeatureIcon name="check" className="mt-[0.2em] h-[1.1em] w-[1.1em] shrink-0 opacity-80" />
          <span>{words(line)}</span>
        </li>
      ))}
    </ul>
  );
}

function Arrow() {
  return (
    <span aria-hidden className="btn-arrow">
      &rarr;
    </span>
  );
}
