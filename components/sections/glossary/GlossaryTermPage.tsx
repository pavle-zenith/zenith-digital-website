import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { DividedList } from "@/components/ui/DividedList";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { SnapSlider } from "@/components/ui/SnapSlider";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Faq } from "@/components/sections/Faq";
import { ShortAnswer } from "@/components/sections/ShortAnswer";
import { HeroTexture } from "@/components/sections/compare/ComparePage";
import { ArrowLabel } from "@/components/sections/glossary/GlossaryCard";
import {
  GUIDE_ASIDE_GRID_WIDE,
  GUIDE_SECTION_FRAME,
  GuideAside,
  GuideContentCol,
  guideAsideRow,
  guideContentInset,
} from "@/components/sections/migration/GuideAside";
import { glossaryCategories, type GlossaryTerm } from "@/content/glossary";
import { glossaryTemplate as t } from "@/content/glossary/template";
import { finalCta } from "@/content/home";
import {
  categoryHref,
  dayMonthYear,
  exploreCards,
  glossaryRoutable,
  namesList,
  neighbours,
  termHref,
  type ExploreCard,
} from "@/lib/glossary-index";
import { cn } from "@/lib/utils";

const H2 = "font-display text-h2 font-medium leading-tight tracking-tight text-balance";
/** Each body block and the audit column share their vertical padding, so the first heading and the column's label line up. */
const BLOCK_PAD = "py-12 md:py-16";

/**
 * A glossary term, /glossary/[slug] (glossary brief, 30 Nov 2026). A reading
 * page, not a landing page: a centred hero, the short
 * answer, then the body with the free audit ask pinned beside it, past the
 * guides' vertical rule (owner, 30 Nov 2026). The body runs the full width
 * of its column, each block (why, how, example, mistakes) parted from the
 * next by a rule from the rail to that vertical rule.
 * After it the FAQ, one "Keep exploring" slider for the links and related
 * terms, the sources folded into a toggle, the closing band, and the
 * neighbouring terms, A to Z.
 *
 * The date is printed once, in the short-answer band, as on the comparisons.
 */
export function GlossaryTermPage({ term }: { term: GlossaryTerm }) {
  const category = glossaryCategories[term.category];
  const icon = t.categoryIcons[term.category];
  const cards = exploreCards(term);
  const { prev, next } = neighbours(term.slug);
  const c = t.term;

  const eyebrowClass =
    "inline-flex items-center gap-2 rounded-full border border-light-border bg-light-bg/80 px-3 py-1 font-mono text-label uppercase track-label text-light-muted";
  const eyebrow = (
    <>
      <FeatureIcon name={icon} className="h-3.5 w-3.5" />
      {category}
    </>
  );

  return (
    <>
      <Section tone="light" divide={false} frameClassName="relative !pb-12 !pt-10 md:!pb-16 md:!pt-14">
        <HeroTexture />
        {/* Centred, like the hub and the resource pages (owner, 30 Nov 2026). */}
        <div className="relative text-center">
          <Breadcrumb
            items={[
              // Linked only while the hub has a route, so the trail never 404s.
              { label: t.breadcrumb.hub, href: glossaryRoutable ? t.path : undefined },
              { label: term.term },
            ]}
          />
          <div className="mt-8 md:mt-10">
            {/* The category doubles as the way into its view of the hub. */}
            {glossaryRoutable ? (
              <Link href={categoryHref(term.category)} className={cn(eyebrowClass, "tap transition hover:text-light-text")}>
                {eyebrow}
              </Link>
            ) : (
              <span className={eyebrowClass}>{eyebrow}</span>
            )}
          </div>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-h1 font-medium leading-[1.05] tracking-tight text-balance">
            {term.term}
          </h1>
          {term.alsoCalled?.length ? (
            <p className="mx-auto mt-5 max-w-2xl text-body-lg font-medium leading-relaxed text-light-muted text-balance">
              {c.alsoCalled} <span className="text-light-text">{namesList(term.alsoCalled)}</span>
            </p>
          ) : null}
        </div>
      </Section>

      <ShortAnswer label={c.inShortLabel} text={term.short} updated={term.updated} updatedLabel={c.updatedLabel} />

      {/* The guides' aside system: the body left, the audit ask right, one
          hairline the full depth of the section between them. The body
          column is flush, so each block draws its rule edge to edge and
          puts the gutter back on its own text. Below lg the ask follows the
          body instead of leading it. */}
      <Section tone="light" frameClassName={GUIDE_SECTION_FRAME}>
        <div className={GUIDE_ASIDE_GRID_WIDE}>
          <GuideContentCol flush className="!py-0">
            <Block heading={c.whyItMatters} first>
              {term.whyItMatters.map((p, i) => (
                <p key={i} className={cn(i === 0 ? "mt-4" : "mt-5", "text-body-lg leading-relaxed text-light-text")}>
                  {keepLast(p)}
                </p>
              ))}
            </Block>

            <Block heading={c.howWeHandle}>
              <IconList items={term.howWeHandle} icon="check" />
            </Block>

            {term.example ? (
              <Block heading={c.example}>
                <div className="mt-6 flex gap-4 rounded-card border border-light-border bg-light-surface p-5 md:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-light-border bg-light-bg text-light-text">
                    <FeatureIcon name="briefcase" />
                  </span>
                  <p className="self-center text-body-lg leading-relaxed text-light-text">{keepLast(term.example)}</p>
                </div>
              </Block>
            ) : null}

            <Block heading={c.mistakes}>
              <IconList items={term.mistakes} icon="ban" muted />
            </Block>
          </GuideContentCol>

          <GuideAside
            label={c.audit.label}
            tone="light"
            // Below lg it follows the body: a top rule instead of a bottom
            // one, and no padding under it, so the FAQ's rule closes it.
            className={cn("!py-12 md:!py-16", "max-lg:order-3 max-lg:border-b-0 max-lg:border-t max-lg:!pb-0")}
          >
            <AuditAsk term={term} />
          </GuideAside>
        </div>
      </Section>

      <Faq data={{ heading: c.faq.heading, subhead: c.faq.subhead, items: term.faq, ctas: [] }} />

      {cards.length ? <Explore cards={cards} /> : null}

      <Sources term={term} />

      {/* The term's own CTA when it has one, in the standard band. */}
      <ClosingCta data={term.cta ? { ...finalCta, cta: term.cta } : finalCta} />

      {prev || next ? (
        <Section tone="light" frameClassName="!py-0">
          <nav aria-label={c.prevNext.label} className="frame-bleed grid gap-px bg-(--rule) sm:grid-cols-2">
            {prev ? (
              <Neighbour term={prev} label={c.prevNext.prev} dir="prev" />
            ) : (
              <span aria-hidden className="hidden bg-light-bg sm:block" />
            )}
            {/* An empty side keeps a filled cell, so the rule ground never shows. */}
            {next ? (
              <Neighbour term={next} label={c.prevNext.next} dir="next" />
            ) : (
              <span aria-hidden className="hidden bg-light-bg sm:block" />
            )}
          </nav>
        </Section>
      ) : null}
    </>
  );
}

/**
 * One block of the body. Its top rule runs the full width of the column,
 * rail to divider; the first block has none, since the section's own rule
 * sits right above it.
 */
function Block({ heading, first = false, children }: { heading: string; first?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn(guideContentInset(), BLOCK_PAD, !first && "border-t border-light-border")}>
      <h2 className={H2}>{heading}</h2>
      {children}
    </div>
  );
}

/**
 * The free audit ask, in the blog's sidebar CTA cell: the hero's texture
 * washed behind it so the one loud cell in a column of hairlines still
 * belongs to the page. The heading and paragraph are the term's own; the
 * note and button are the same on every term.
 */
function AuditAsk({ term }: { term: GlossaryTerm }) {
  const a = t.term.audit;
  return (
    // No bottom rule below lg: the next section's rule sits right under it.
    <div className={cn(guideAsideRow("light"), "relative isolate overflow-hidden py-7 max-lg:border-b-0")}>
      <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <Image src="/textures/studio-texture.jpg" alt="" fill sizes="380px" className="object-cover opacity-[0.28] invert" />
        <span
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--color-light-bg) 55%, transparent) 0%, color-mix(in srgb, var(--color-light-bg) 88%, transparent) 100%)",
          }}
        />
      </span>

      <div className="relative">
        <span className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-light-border bg-light-bg text-light-text">
          <FeatureIcon name={a.icon} />
        </span>
        <p className="mt-5 font-display text-body-lg font-medium leading-snug text-light-text text-balance">
          {term.audit.heading}
        </p>
        <p className="mt-2 text-body leading-relaxed text-light-muted">{keepLast(term.audit.paragraph)}</p>
        {/* The shared button, forced full width: it is `sm:w-auto` by
            default, which shrinks it to a stub inside a 380px column. */}
        <Button cta={a.cta} tone="light" className="mt-5 !w-full" />
        <p className="mt-3 text-center font-mono text-label uppercase track-label text-light-muted">{a.note}</p>
      </div>
    </div>
  );
}

/** The links and related terms as one slider, the site's snap track. */
function Explore({ cards }: { cards: ExploreCard[] }) {
  const c = t.term.explore;
  // Hide the arrows from the breakpoint where every card already fits.
  const fitAt = cards.length <= 2 ? "md" : cards.length === 3 ? "lg" : cards.length === 4 ? "xl" : undefined;
  return (
    <Section tone="light" frameClassName="!py-12 md:!py-20">
      <SnapSlider
        header={<h2 className={H2}>{c.heading}</h2>}
        labels={{ prev: c.prev, next: c.next, region: c.heading }}
        fitAt={fitAt}
        slideClassName="w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]"
      >
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="type-card group flex w-full flex-col rounded-card border border-light-border bg-light-bg p-6 transition hover:border-light-muted/50 hover:bg-light-surface"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-light-border bg-light-bg text-light-text">
              <FeatureIcon name={card.icon} />
            </span>
            <span className="mt-5 font-mono text-label uppercase track-label text-light-muted">{card.kind}</span>
            {/* Body-large, as on the related cards this slider replaces: a
                guide's name runs long, and a quarter-width slide at the
                card-heading size wrapped most of them. */}
            <span className="mt-1.5 block font-display text-body-lg font-medium leading-snug tracking-tight text-light-text">
              <ArrowLabel text={card.label} />
            </span>
            {/* No `block` here: it would override line-clamp's display and unclamp it. */}
            <span className="mt-2 line-clamp-3 text-body leading-relaxed text-light-muted">{card.desc}</span>
          </Link>
        ))}
      </SnapSlider>
    </Section>
  );
}

/**
 * The sources, folded into one closed toggle, the comparisons' pattern: the
 * links stay in the page (and every fact stays checkable) without taking a
 * screen of their own. A native <details>, so it opens with no JavaScript.
 */
function Sources({ term }: { term: GlossaryTerm }) {
  if (term.sources.length === 0) return null;
  const s = t.term.sources;
  const checked = term.sources.map((x) => x.checked).sort().at(-1);
  return (
    <Section tone="light" frameClassName="!py-10 md:!py-14">
      {/* A named group: the links' own `group` drives their arrow nudge. */}
      <details className="group/sources">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <h2 className="font-display text-h3 font-medium leading-snug tracking-tight">
            {keepLast(s.summary(term.sources.length, checked ? dayMonthYear(checked) : ""))}
          </h2>
          <FeatureIcon
            name="chevron-down"
            className="h-5 w-5 shrink-0 text-light-muted transition-transform duration-200 group-open/sources:rotate-180"
          />
        </summary>
        <p className="mt-4 max-w-3xl text-body leading-relaxed text-light-muted">{keepLast(s.intro)}</p>
        <ul className="type-card mt-6 grid border-t border-light-border md:grid-cols-2 md:gap-x-12">
          {term.sources.map((source) => (
            <li key={source.href} className="border-b border-light-border py-3">
              <a
                href={source.href}
                target="_blank"
                rel="noopener nofollow"
                className="group tap inline-flex items-baseline gap-1.5 font-display text-body font-medium text-light-text transition hover:text-accent"
              >
                {source.label}
                <span aria-hidden className="btn-arrow">
                  &rarr;
                </span>
              </a>
              <p className="mt-0.5 text-[0.8125rem] leading-snug text-light-muted">{keepLast(source.note)}</p>
            </li>
          ))}
        </ul>
      </details>
    </Section>
  );
}

/**
 * A practice or a mistake per row: the site's divided list, each row led by
 * an icon so the two lists read as do and don't at a glance.
 */
function IconList({ items, icon, muted = false }: { items: string[]; icon: string; muted?: boolean }) {
  return (
    <DividedList className="mt-6">
      {items.map((item) => (
        <li key={item} className="flex gap-4 py-4">
          <FeatureIcon
            name={icon}
            className={cn("mt-1 h-5 w-5 shrink-0", muted ? "text-light-muted" : "text-light-text")}
          />
          <p className="text-body-lg leading-relaxed text-light-text">{keepLast(item)}</p>
        </li>
      ))}
    </DividedList>
  );
}

function Neighbour({ term, label, dir }: { term: GlossaryTerm; label: string; dir: "prev" | "next" }) {
  return (
    <Link
      href={termHref(term.slug)}
      rel={dir}
      className={cn(
        "group flex flex-col gap-2 bg-light-bg px-[clamp(20px,4vw,64px)] py-8 transition hover:bg-light-surface md:py-10",
        dir === "next" && "sm:items-end sm:text-right",
      )}
    >
      <span className="font-mono text-label uppercase track-label text-light-muted">{label}</span>
      <span className="font-display text-h3 font-medium leading-snug tracking-tight text-light-text">
        {dir === "prev" ? (
          <>
            <span
              aria-hidden
              className="arrow-glyph mr-2 inline-block transition-transform duration-300 group-hover:-translate-x-1"
            >
              &larr;
            </span>
            {term.term}
          </>
        ) : (
          <>
            {term.term}
            <span aria-hidden className="btn-arrow ml-2">
              &rarr;
            </span>
          </>
        )}
      </span>
    </Link>
  );
}
