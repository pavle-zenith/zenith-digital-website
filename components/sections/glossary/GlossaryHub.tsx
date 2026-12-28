import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { FilterTab } from "@/components/ui/FilterTab";
import { TabMarker } from "@/components/ui/Morph";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroTexture } from "@/components/sections/compare/ComparePage";
import { GlossaryCard } from "@/components/sections/glossary/GlossaryCard";
import { glossaryHub as c, type GlossaryCategory, type GlossaryTerm } from "@/content/glossary";
import { glossaryTemplate as t } from "@/content/glossary/template";
import { finalCta } from "@/content/home";
import {
  LETTERS,
  categoryCounts,
  categoryHref,
  groupByLetter,
  latestUpdated,
  letterAnchor,
  monthYear,
} from "@/lib/glossary-index";
import { cn } from "@/lib/utils";

/** The gutter, re-applied inside a bled block or a lane that scrolls. */
const GUTTER = "px-[clamp(20px,4vw,64px)]";
/** A row that scrolls in its own lane on phones rather than wrapping or widening the page. */
const LANE =
  "-mx-[clamp(20px,4vw,64px)] flex overflow-x-auto px-[clamp(20px,4vw,64px)] pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden";

/**
 * /glossary (glossary brief, 30 Nov 2026): the hub copy and a count, the
 * category filter, the A to Z bar, then the terms grouped by letter as cards,
 * and the standard closing band.
 *
 * NO CLIENT JAVASCRIPT. The filter is a row of links (`?category=wix`), and
 * every view is a static page: next.config.ts rewrites the query to
 * /glossary/category/[category], which renders this same component with the
 * category set. So a filter works with JavaScript off, and with it on, Next's
 * client navigation swaps the view without a reload. The A to Z bar is plain
 * anchors, and follows the filter: a letter links only when the current view
 * has a term under it.
 */
export function GlossaryHub({ terms, category }: { terms: GlossaryTerm[]; category: GlossaryCategory | null }) {
  const shown = category ? terms.filter((term) => term.category === category) : terms;
  const groups = groupByLetter(shown);
  const present = new Set(groups.map((g) => g.letter));
  const updated = latestUpdated(terms);
  const count = `${terms.length} ${terms.length === 1 ? t.hub.count.one : t.hub.count.many}`;

  return (
    <>
      <Section tone="light" divide={false} frameClassName="relative !pb-12 !pt-10 md:!pb-16 md:!pt-14">
        <HeroTexture />
        <div className="relative text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-light-border bg-light-bg/80 px-3 py-1 font-mono text-label uppercase track-label text-light-muted">
            <FeatureIcon name={t.hub.eyebrowIcon} className="h-3.5 w-3.5" />
            {c.eyebrow}
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-h1 font-medium leading-[1.08] tracking-tight text-balance md:mt-8">
            {c.h1}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg font-medium leading-relaxed text-light-muted text-pretty">
            {keepLast(c.intro)}
          </p>
          <p className="mt-6 font-mono text-label uppercase track-label text-light-muted">
            {count}
            {updated ? (
              <>
                <span aria-hidden className="mx-2">
                  ·
                </span>
                {t.hub.updatedLabel} <time dateTime={updated}>{monthYear(updated)}</time>
              </>
            ) : null}
          </p>
        </div>
      </Section>

      <Section tone="light" frameClassName="!py-0">
        {/* Two bands, parted by a rule rail to rail (owner, 30 Nov 2026):
            the category filter, then the A to Z. */}
        <div className="py-8 md:py-10">
          <div role="group" aria-label={t.hub.filterLabel} className={cn(LANE, "relative isolate gap-2")}>
            <TabMarker active={category} />
            <FilterTab href={t.path} active={category === null}>
              {t.hub.allCategories}
              <Count n={terms.length} />
            </FilterTab>
            {categoryCounts(terms).map((cat) => (
              <FilterTab key={cat.key} href={categoryHref(cat.key)} active={category === cat.key}>
                {cat.label}
                <Count n={cat.count} />
              </FilterTab>
            ))}
          </div>
        </div>

        <nav aria-label={t.hub.lettersLabel} className="frame-bleed border-t border-(--rule)">
          <div className={cn(GUTTER, "py-6 md:py-8")}>
            <ol className={cn(LANE, "gap-1")}>
              {LETTERS.map((letter) => (
                <li key={letter} className="shrink-0">
                  {present.has(letter) ? (
                    <a
                      href={`#${letterAnchor(letter)}`}
                      className="flex h-10 min-w-10 items-center justify-center rounded-[6px] border border-light-border px-2.5 text-body font-medium text-light-text transition hover:bg-light-surface"
                    >
                      {letter}
                    </a>
                  ) : (
                    <span className="flex h-10 min-w-10 items-center justify-center px-2.5 text-body text-light-muted/60">
                      {letter}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </nav>

        {/* One ruled row per letter, the rule running rail to rail. The last
            row draws no bottom rule: the closing band's section owns it. */}
        {groups.map((group) => (
          <div
            key={group.letter}
            id={letterAnchor(group.letter)}
            className="frame-bleed scroll-mt-[calc(4rem+var(--announce-h))] border-t border-(--rule)"
          >
            <div className={cn(GUTTER, "grid gap-5 py-8 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8 md:py-10")}>
              <h2 className="font-display text-h2 font-medium leading-none tracking-tight">{group.letter}</h2>
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {group.terms.map((term) => (
                  <li key={term.slug}>
                    <GlossaryCard term={term} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </Section>

      <ClosingCta data={finalCta} />
    </>
  );
}

/** A filter's term count, quieter than its label. The space keeps the two apart when read aloud. */
function Count({ n }: { n: number }) {
  return (
    <>
      {" "}
      <span className="ml-1 tabular-nums opacity-60">{n}</span>
    </>
  );
}
