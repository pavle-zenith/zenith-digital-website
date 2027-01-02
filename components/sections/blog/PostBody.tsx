import { Children, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PostChapters } from "@/components/sections/blog/PostChapters";
import { AuditPanel } from "@/components/sections/blog/AuditPanel";
import { CtaBand } from "@/components/sections/migration/CtaBand";
import { StatusChip } from "@/components/sections/migration/TransfersTable";
import { PointList } from "@/components/sections/migration/PointList";
import { money } from "@/components/ui/money";
import { post as furniture } from "@/content/blog";
import { withFigures } from "@/content/blog-figures";
import { headingAnchors, NAV_MIN_SECTIONS } from "@/lib/blog";
import { cn, isInternal } from "@/lib/utils";
import type {
  Post,
  PostCalloutCtaBlock,
  PostCodeBlock,
  PostComparisonTableBlock,
  PostFaqBlock,
  PostImageBlock,
  PostPointsListBlock,
} from "@/sanity/lib/types";

/**
 * The post body: Portable Text through the components the site already has.
 *
 * THE RULE THIS FILE EXISTS TO KEEP. Every custom block renders through
 * something built for another page. `pointsList` is the guides' PointList,
 * `calloutCta` is their CtaBand, a table row's status is their StatusChip, and
 * `faqBlock` is the FAQ accordion. Nothing here invents a treatment, so a
 * reader moving from a migration guide to a post cannot tell that one is a
 * file and the other is a CMS document.
 *
 * ONE WHITE SHEET ON THE CONTOUR LINES, with the chapters on glass beside it
 * (owner, 2 Jan 2027: "glassmorphed, cleaner"). The sheet itself is solid white
 * with the soft glass rim: people read for ten minutes on it, and a blur as tall
 * as an article is slow. On phones it has no edges and fills the screen.
 *
 * Everything in it shares one column: paragraphs, lists, tables and pictures end
 * on the same line. Only the two asks break out, to the sheet's own edges.
 */

/**
 * The reading column. 45rem at 18px is about 67ch, so a line is easy to follow
 * back. The text size is set here, once: each block used to carry its own limit in
 * `ch`, which depends on the font size, so paragraphs, lists and tables all ended
 * in different places.
 */
const COLUMN = "mx-auto max-w-[45rem] text-body-lg";

/** From one edge of the sheet to the other. The sheet is the `@container`. */
const SHEET_WIDE = "ml-[calc((100%-100cqw)/2)] w-[100cqw]";

/** Clears the sticky site header plus the article navigator when jumping. */
const ANCHOR_OFFSET = "scroll-mt-[calc(8rem+var(--announce-h))]";

export function PostBody({
  post,
  chapters,
}: {
  post: Post;
  chapters: { id: string; label: string }[];
}) {
  const { byKey } = headingAnchors(post.body);

  // The body is rendered in two passes so the lead image can land between the
  // opening paragraphs and the first section. The cut is the first H2, which
  // is the document telling us where the introduction ends: no marker block to
  // author, and no per-post configuration to keep in step with the prose. A
  // post with no H2 at all has no introduction to sit under, so the image
  // leads (cut of 0) rather than being stranded at the end.
  const withPictures = withFigures(post.slug, post.body);
  const firstH2 = withPictures.findIndex(
    (block) =>
      block._type === "block" && (block as PortableTextBlock).style === "h2",
  );
  const cut = firstH2 === -1 ? 0 : firstH2;
  const serializers = components(byKey);
  const body = withPictures.map(keepBlockEnd);

  // Under three chapters there is nothing to orient in, and the card would be a
  // card for its own sake. Same threshold as the guides' navigator.
  const hasChapters = chapters.length >= NAV_MIN_SECTIONS;

  return (
    <Section
      tone="light"
      divide={false}
      className="!bg-transparent"
      frameClassName="!pt-0 !pb-0 lg:!pb-20"
    >
      <div
        className={cn(
          "flex flex-col gap-4",
          hasChapters && "lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_21rem] xl:gap-8",
        )}
      >
        {hasChapters ? (
          <PostChapters
            items={chapters}
            className="lg:sticky lg:top-[calc(6rem+var(--announce-h))] lg:order-2 lg:max-h-[calc(100vh-7.5rem-var(--announce-h))] lg:self-start"
          />
        ) : null}

        <article className="@container min-w-0 bg-light-bg bg-clip-padding text-light-text max-lg:-mx-[clamp(20px,4vw,64px)] lg:rounded-card lg:border-3 lg:border-white/60">
          <div className="px-[clamp(20px,4vw,64px)] py-12 md:py-16 lg:px-10 xl:py-20">
            <div className={cn(COLUMN, "[&>*:first-child]:mt-0")}>
              {/* The excerpt opens the article, a step larger than the body: the
                  sentence a reader met on the card introduces the piece. */}
              <p className="font-display text-[1.25rem] font-medium leading-snug tracking-tight sm:text-h3">
                {keepLast(post.excerpt)}
              </p>
              {cut > 0 ? <PortableText value={body.slice(0, cut)} components={serializers} /> : null}
              {/* Second pass, same serializers and the same `byKey` map, so every
                  heading keeps the id the chapters card is pointing at. */}
              <PortableText value={body.slice(cut)} components={serializers} />
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}

/** The shortest last line we accept, in characters, as in `keepLast`. */
const LAST_LINE = 13;

/**
 * `keepLast` for a Portable Text paragraph or list item, whose ending may run
 * across a link or a bold word: walks back from the end, turning spaces into
 * no-break ones until the last line holds a few words. Headings are left to
 * `text-balance`.
 */
function keepBlockEnd<T extends { _type: string }>(block: T): T {
  if (block._type !== "block") return block;
  const text = block as unknown as PortableTextBlock;
  if (/^h\d$/.test(text.style ?? "")) return block;
  const children = [...text.children];
  let length = 0;
  let joined = 0;
  for (let i = children.length - 1; i >= 0; i--) {
    const span = children[i];
    if (span._type !== "span" || typeof span.text !== "string") return block;
    const chars = [...span.text];
    let done = false;
    for (let j = chars.length - 1; j >= 0 && !done; j--) {
      if (chars[j] === " " && length > 0) {
        if (length >= LAST_LINE && joined > 0) done = true;
        else {
          chars[j] = "\u00a0";
          joined++;
        }
      }
      length++;
    }
    children[i] = { ...span, text: chars.join("") };
    if (done) return { ...block, children };
  }
  // Too short to have a second line worth filling.
  return block;
}

/** Our prices inside running text, in the visitor's currency (components/ui/money.ts). */
const inline = (children: ReactNode) =>
  Children.map(children, (child) => (typeof child === "string" ? money(child) : child));

/**
 * The serializers are built per render because the heading ids depend on the
 * document: the same walk that feeds the navigator hands each H2/H3 its id, so
 * the two can never disagree about where a link lands.
 */
function components(byKey: Record<string, string>): PortableTextComponents {
  return {
    block: {
      normal: ({ children }) => (
        <p className="mt-6 leading-relaxed">
          {inline(children)}
        </p>
      ),
      h2: ({ value, children }) => (
        <h2
          id={byKey[(value as PortableTextBlock)._key ?? ""]}
          className={cn(
            "mt-16 font-display text-h2 font-medium leading-tight tracking-tight text-balance",
            ANCHOR_OFFSET,
          )}
        >
          {inline(children)}
        </h2>
      ),
      h3: ({ value, children }) => (
        <h3
          id={byKey[(value as PortableTextBlock)._key ?? ""]}
          className={cn(
            "mt-10 font-display text-h3 font-medium leading-snug tracking-tight text-balance",
            ANCHOR_OFFSET,
          )}
        >
          {inline(children)}
        </h3>
      ),
      // A pulled quote is set larger, and that is all: no bar, no card, no glyphs.
      blockquote: ({ children }) => (
        <blockquote className="mt-10 font-display text-[1.25rem] font-medium leading-snug tracking-tight text-balance sm:text-h3">
          {inline(children)}
        </blockquote>
      ),
    },

    list: {
      bullet: ({ children }) => (
        <ul className="mt-6 flex flex-col gap-3">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="mt-6 flex flex-col gap-3">{children}</ol>
      ),
    },

    listItem: {
      // Same marker as PointList, so a plain bullet and a labelled point read
      // as one list system rather than two.
      bullet: ({ children }) => (
        <li className="flex gap-3 leading-relaxed">
          <span
            aria-hidden
            className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          />
          <span>{inline(children)}</span>
        </li>
      ),
      number: ({ children, index }) => (
        <li className="flex gap-3 leading-relaxed">
          {/* Body-sized rather than a mono label: an inline marker has to sit
              on the same baseline as the sentence it numbers. */}
          <span
            aria-hidden
            className="w-5 shrink-0 font-medium"
          >
            {`${(index ?? 0) + 1}.`}
          </span>
          <span>{inline(children)}</span>
        </li>
      ),
    },

    marks: {
      strong: ({ children }) => (
        <strong className="font-medium text-light-text">{inline(children)}</strong>
      ),
      em: ({ children }) => <em className="italic">{inline(children)}</em>,
      link: ({ value, children }) => {
        const href = (value?.href as string) ?? "";
        const cls =
          "underline decoration-light-border underline-offset-4 transition hover:decoration-accent hover:text-light-text";
        if (isInternal(href)) {
          return (
            <Link href={href} className={cls}>
              {inline(children)}
            </Link>
          );
        }
        return (
          <a
            href={href}
            className={cls}
            target="_blank"
            rel="noopener noreferrer"
          >
            {inline(children)}
          </a>
        );
      },
    },

    types: {
      pointsList: ({ value }: { value: PostPointsListBlock }) => (
        <div className="mt-8">
          {value.lead ? (
            <p className="leading-relaxed">
              {keepLast(value.lead)}
            </p>
          ) : null}
          <PointList points={value.points ?? []} tone="light" size="body-lg" />
        </div>
      ),

      calloutCta: ({ value }: { value: PostCalloutCtaBlock }) => {
        // THE AUDIT ASK GETS ITS OWN TREATMENT, chosen by where it points
        // rather than by a field an editor has to remember to tick. Any
        // callout aimed at the audit funnel renders as the light panel with
        // the sample report in it; everything else is the dark band.
        const isAudit = value.ctaHref.startsWith("/free-website-audit");
        const cta = { label: value.ctaLabel, href: value.ctaHref };

        // Both run to the sheet's edges, so an ask reads as a band across the
        // article rather than as a box in the text. The audit's is the pale one,
        // and its next block starts on white again.
        if (isAudit) {
          return (
            <div className={cn("mt-12 bg-light-surface px-[clamp(20px,4vw,64px)] py-8 md:py-12 lg:px-10", SHEET_WIDE)}>
              <AuditPanel
                heading={value.heading}
                paragraph={value.paragraph}
                ctaLabel={value.ctaLabel}
                ctaHref={value.ctaHref}
              />
            </div>
          );
        }

        return (
          <div className={cn("mt-12", SHEET_WIDE)}>
            <CtaBand
              heading={value.heading}
              paragraph={value.paragraph}
              ctas={[cta]}
              tone="light"
              variant="banner"
            />
          </div>
        );
      },

      faqBlock: ({ value }: { value: PostFaqBlock }) => (
        <div className="mt-10">
          <FaqAccordion items={value.items ?? []} />
        </div>
      ),

      comparisonTable: ({ value }: { value: PostComparisonTableBlock }) => (
        <ComparisonBlock value={value} />
      ),

      image: ({ value }: { value: PostImageBlock }) => {
        if (!value.url) return null;
        return (
          <figure className="mt-10">
            {/* The soft 3px edge, as on the homepage's pictures. */}
            <div className="overflow-hidden rounded-card border-3 border-light-text/10 bg-light-surface bg-clip-padding">
              <Image
                src={value.url}
                alt={value.alt ?? ""}
                width={value.width ?? 1600}
                height={value.height ?? 900}
                sizes="(min-width: 800px) 720px, 92vw"
                className="h-auto w-full"
                {...(value.lqip
                  ? { placeholder: "blur" as const, blurDataURL: value.lqip }
                  : {})}
              />
            </div>
            {value.caption ? (
              <figcaption className="mt-3 text-[0.875rem] leading-relaxed text-light-muted">
                {keepLast(value.caption)}
              </figcaption>
            ) : null}
          </figure>
        );
      },

      // No syntax highlighting: the site has no code styling to match, and a
      // highlighter is a dependency and a theme decision for a marketing blog
      // that will print the odd redirect rule.
      codeBlock: ({ value }: { value: PostCodeBlock }) => (
        <pre
          className="mt-8 overflow-x-auto rounded-card bg-light-surface p-5 font-mono text-[0.875rem] leading-relaxed"
          {...(value.language ? { "data-language": value.language } : {})}
        >
          <code>{value.code}</code>
        </pre>
      ),
    },
  };
}

/**
 * A table as one pale tray: the column names stand on the tray, and the rows are
 * the white panel set into it, the way a cover sits in its card. It scrolls inside
 * its own box, so a wide table never makes the page scroll sideways on a phone.
 *
 * When any row carries a status, the four-state chip gets a trailing column of
 * its own rather than being crammed into the first cell. The header for it is
 * screen-reader only: the chips are self-labelling, so a visible "Status"
 * heading would say the same word twice.
 */
function ComparisonBlock({ value }: { value: PostComparisonTableBlock }) {
  const columns = value.columns ?? [];
  const rows = value.rows ?? [];
  const hasStatus = rows.some((row) => row.status);

  return (
    <figure className="mt-10">
      {/* `contain:paint` alongside the scroll. Measured on a 390px viewport: a
          table forced to 34rem leaked 15px of scrollable overflow past every
          ancestor, so the whole PAGE scrolled sideways, and only paint
          containment stopped it. */}
      <div className="overflow-x-auto rounded-card bg-light-surface p-1.5 [contain:paint]">
        <table className="w-full min-w-[34rem] border-separate border-spacing-0 text-left text-body leading-snug">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  scope="col"
                  className="px-4 pb-3 pt-2.5 align-bottom text-[0.875rem] font-medium text-light-muted sm:px-5"
                >
                  {col}
                </th>
              ))}
              {hasStatus ? (
                <th scope="col" className="px-4 pb-3 pt-2.5 sm:px-5">
                  <span className="sr-only">Status</span>
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="[&>tr:first-child>td:first-child]:rounded-tl-[4px] [&>tr:first-child>td:last-child]:rounded-tr-[4px] [&>tr:last-child>td:first-child]:rounded-bl-[4px] [&>tr:last-child>td:last-child]:rounded-br-[4px] [&>tr:not(:first-child)>td]:border-t [&_td]:border-light-border [&_td]:bg-light-bg">
            {rows.map((row, ri) => (
              <tr key={row.cells?.join("|") ?? ri}>
                {(row.cells ?? []).map((cell, ci) => (
                  <td key={ci} className={cn("px-4 py-3.5 align-top sm:px-5", ci === 0 && "font-medium")}>
                    {keepLast(cell)}
                  </td>
                ))}
                {hasStatus ? (
                  <td className="px-4 py-3.5 align-top sm:px-5">
                    {row.status ? <StatusChip status={row.status} /> : null}
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {value.caption ? (
        <figcaption className="mt-3 text-[0.875rem] leading-relaxed text-light-muted">
          {keepLast(value.caption)}
        </figcaption>
      ) : null}
    </figure>
  );
}
