"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassMuted, glassRimNight } from "@/components/sections/free-audit/ShowcaseCard";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { cn, servesRaw } from "@/lib/utils";
import type { Tone } from "@/lib/types";
import { videoTestimonials } from "@/content/home";

type VideoItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
  logo: string;
  poster: string;
  video: string;
  /** Classes that crop the still, for the homepage's square one. */
  crop?: string;
  /** A short line placing the speaker ("The partner behind ..."). */
  context?: string;
};

/**
 * Card quotes run to one sentence: the panel sits over a face, so a full
 * paragraph buries it. The full quote is still what plays in the video and
 * what the wall and schema carry.
 */
function firstSentence(quote: string): string {
  const end = quote.search(/[.!?](\s|$)/);
  return end === -1 ? quote : quote.slice(0, end + 1);
}

/** Prev/next square arrows, tone-matched to the section. */
function Arrows({
  onScroll,
  dark,
}: {
  onScroll: (dir: 1 | -1) => void;
  dark: boolean;
}) {
  return (
    <div className="flex shrink-0 gap-2">
      {([-1, 1] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          onClick={() => onScroll(dir)}
          aria-label={
            dir === -1
              ? "Previous video testimonial"
              : "Next video testimonial"
          }
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-[6px] border transition",
            dark
              ? "border-border bg-bg text-text hover:bg-surface-2"
              : "border-light-border bg-light-bg text-light-text hover:bg-light-surface",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            className={cn("h-4 w-4", dir === -1 && "rotate-180")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
          </svg>
        </button>
      ))}
    </div>
  );
}

/** Heading and intro are optional: the bare slider on /testimonials has neither. */
type VideoData = {
  heading?: string;
  intro?: string;
  items: VideoItem[];
  /** A dark photo behind the section, in place of the studio texture. */
  backdrop?: string;
  /** Said after the heading, on a line of its own in the muted colour. */
  headingEnd?: string;
  /**
   * The backdrop is a texture, ice at night: it stops at the side lines, with
   * white beyond them, and its blue stays out of the cards' glass (owner,
   * 30 Dec 2026).
   */
  ice?: boolean;
};

/**
 * Video testimonials on a faint textured navy background with the white hairline
 * frame. Heading left, intro right, then portrait cards: company logo top-left,
 * play button top-right, the person's video/poster filling the card, and a bottom
 * panel with the quote, name + verified check, and role - company. Clicking a card
 * opens a blurred full-screen overlay that plays the portrait video.
 *
 * Defaults to the homepage set: dark, three-up grid, with a heading and intro.
 * `slider` swaps the grid for a snap-scroll track with arrows, `tone="light"`
 * drops the navy texture, and omitting heading/intro drops the header row
 * entirely (that combination is the bare slider on /testimonials). The card
 * itself is identical in every mode.
 */
export function VideoTestimonials({
  data = videoTestimonials,
  slider = false,
  tone = "dark",
  trackId,
  layout = "grid",
  fullQuotes = false,
  centered = false,
  children,
}: {
  data?: VideoData;
  slider?: boolean;
  tone?: Tone;
  /** Set when another section hosts the arrows (see SliderArrows). */
  trackId?: string;
  /**
   * "quotes-column" (industry pages): from xl, three columns. Each video
   * testimonial takes a column and the written ones stack in the last column,
   * sharing a video card's height (narrower columns can't fit both quotes
   * beside a video, so this waits for xl). From sm the written ones sit two to a
   * row under the videos, or beside a single one; phones stack everything.
   *
   * "feature" (/about): one video, large. The card sits left at up to 26rem
   * wide and the full quote is set big beside it with the attribution, so
   * the card itself carries only the face, the play button and the name.
   * Phones stack the card over the quote.
   */
  layout?: "grid" | "quotes-column" | "feature";
  /** Show each quote whole rather than its first sentence. */
  fullQuotes?: boolean;
  /** A centred heading at statement size, with no intro beside it. */
  centered?: boolean;
  /** Under the videos, on the same mountain. */
  children?: React.ReactNode;
}) {
  const quotesColumn = layout === "quotes-column" && !slider;
  const feature = layout === "feature" && !slider;
  const writtenItems = data.items.filter((it) => !it.video && !it.poster);
  const oneVideo = data.items.length - writtenItems.length === 1;
  const dark = tone === "dark";
  const hasHeader = Boolean(data.heading || data.intro);
  // Arrows hosted elsewhere (the hero) means this section renders none.
  const ownArrows = slider && !trackId;
  const [active, setActive] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // The card that opened the dialog, so focus can return to it on close.
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (active === null) return;

    const dialog = dialogRef.current;
    openerRef.current = document.activeElement as HTMLElement | null;

    const focusables = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'button, [href], video[controls], [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    // Move focus into the dialog; without this the keyboard user is still
    // outside it and Tab walks the page behind the scrim.
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
        return;
      }
      if (e.key !== "Tab") return;
      // Trap: wrap at both ends so Tab and Shift+Tab stay inside the dialog.
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (e.shiftKey && (current === first || !dialog?.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      openerRef.current?.focus();
    };
  }, [active]);

  const activeItem = active !== null ? data.items[active] : null;

  // Arrows step one card plus the 24px track gap.
  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    // Round again from either end, as the site's sliders do
    const end = track.scrollWidth - track.clientWidth;
    if (dir === 1 && track.scrollLeft >= end - 2) return track.scrollTo({ left: 0, behavior: "smooth" });
    if (dir === -1 && track.scrollLeft <= 2) return track.scrollTo({ left: end, behavior: "smooth" });
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className={cn("relative isolate overflow-hidden", data.ice && "bg-light-bg")}>
      {/* Dark tone only: the mountain (homepage), or the faint studio texture */}
      {dark && data.backdrop ? (
        <div className={cn("absolute inset-0 -z-10 bg-night", data.ice && "mx-auto max-w-site")}>
          <Image
            src={data.backdrop}
            alt=""
            fill
            sizes={data.ice ? "(max-width: 767px) 400vw, (min-width: 1440px) 1920px, 200vw" : "100vw"}
            className={cn("object-cover opacity-70", !data.ice && "object-[50%_0%]")}
            aria-hidden
          />
        </div>
      ) : dark ? (
        <div className="absolute inset-0 -z-10 bg-bg">
          <Image
            src="/textures/studio-texture.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.16]"
            aria-hidden
          />
        </div>
      ) : null}

      <Section
        tone={tone}
        className={cn(dark && "bg-transparent")}
        // The bare slider runs tight (32px), matching the project slider on
        // /partnerships. With a header it keeps the usual section rhythm.
        frameClassName={
          hasHeader ? "!py-16 md:!py-20" : feature ? "!py-14 md:!py-24" : "!py-8"
        }
      >
        {/* Header: heading left, intro right (plus arrows in slider mode).
            Skipped entirely when the section has no heading or intro. */}
        {centered ? (
          <h2 className="text-center font-display text-statement font-medium tracking-tight text-balance">
            {data.heading}
            {data.headingEnd ? <span className="block text-white/70"> {data.headingEnd}</span> : null}
          </h2>
        ) : hasHeader ? (
          <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-8">
            {data.heading ? (
              <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
                {data.heading}
              </h2>
            ) : null}
            <div
              className={cn(
                slider && "flex flex-wrap items-end justify-between gap-6",
                // Nothing beside the arrows, and on the mountain phones swipe instead.
                slider && !data.intro && "justify-end self-end",
                slider && !data.intro && data.backdrop && "max-md:hidden",
              )}
            >
              {data.intro ? (
                <p
                  className={cn(
                    "max-w-xl text-body-lg font-medium",
                    // Brighter over the mountain, where the slope behind it is paler.
                    data.backdrop ? "text-white/85" : dark ? "text-text-muted" : "text-light-muted",
                  )}
                >
                  {keepLast(data.intro)}
                </p>
              ) : null}
              {ownArrows ? <Arrows onScroll={scrollByCard} dark={dark} /> : null}
            </div>
          </div>
        ) : ownArrows ? (
          // Bare slider: arrows sit alone above the track, right-aligned.
          <div className="flex justify-end">
            <Arrows onScroll={scrollByCard} dark={dark} />
          </div>
        ) : null}

        <div
          ref={trackRef}
          id={trackId}
          className={cn(
            hasHeader ? "mt-8 md:mt-12" : trackId || feature ? "mt-0" : "mt-6",
            feature
              ? "grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20"
              : slider
              ? data.backdrop
                ? "gap-3 max-md:swipe-row md:flex md:snap-x md:snap-mandatory md:gap-6 md:overflow-x-auto md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden"
                : "flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : quotesColumn
                ? "grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                : "gap-3 max-md:swipe-row md:grid md:grid-cols-3 md:gap-6",
          )}
        >
          {data.items.map((item, i) =>
            // No video and no poster: a written quote. It gets a plain card,
            // not a play button that would open an empty player.
            !item.video && !item.poster ? (
              // In the quotes-column layout the written ones render together
              // in their own column, after the videos.
              quotesColumn ? null : <QuoteCard key={item.name} item={item} />
            ) : data.backdrop ? (
              <GlassVideoCard
                key={item.name}
                item={item}
                quote={fullQuotes ? item.quote : firstSentence(item.quote)}
                rim={cn(glassRimNight, data.ice && "backdrop-saturate-50")}
                onOpen={() => setActive(i)}
                className={
                  slider ? "md:w-[calc((100%-1.5rem)/2)] md:shrink-0 md:snap-start lg:w-[calc((100%-3rem)/3)]" : undefined
                }
              />
            ) : (
            <Fragment key={item.name}>
            <button
              key={item.name}
              data-card
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                // text-white is deliberate: this content sits over video, so
                // it must not inherit a light section's dark ink.
                "group relative flex aspect-[3/3.7] flex-col sm:aspect-[3/4.4] overflow-hidden rounded-[8px] border border-border text-left text-white",
                slider &&
                  "w-[280px] shrink-0 snap-start sm:w-[320px] lg:w-[360px]",
                feature && "w-full max-w-[26rem]",
                // Beside two written ones: their height, never wider than its column.
                quotesColumn &&
                  oneVideo &&
                  "sm:max-xl:row-span-2 sm:max-xl:!aspect-auto sm:max-xl:min-h-[26rem]",
              )}
            >
              {/* Poster / video first-frame area */}
              {item.poster ? (
                <Image
                  src={item.poster}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              ) : item.video ? (
                /* No poster: mobile browsers will not paint a frame from
                   preload="metadata", so the branded panel sits underneath as
                   a visible ground rather than leaving a void. Give the entry
                   a `poster` and this branch is skipped entirely. */
                <>
                  <div className="absolute inset-0 bg-gradient-to-b from-surface-2 to-surface" />
                  <video
                    src={item.video}
                    muted
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    aria-hidden
                  />
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-b from-surface-2 to-surface" />
              )}

              {/* Legibility gradient — hard at the bottom for the text, clear up top.
                  Base --color-scrim matches the case-study panel gradient. */}
              {/* A full quote runs well above the bottom half, past where the
                  short one stopped, so its scrim starts higher and stays dense
                  through the text (on a light poster, like Flynn's white
                  shirt, the half-height scrim left white type on white). */}
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 bg-gradient-to-t from-scrim to-transparent",
                  fullQuotes
                    ? "top-[12%] via-scrim/90 via-60%"
                    : "top-1/2 via-scrim/80",
                )}
              />

              {/* Matching scrim at the top, for the white client logo. The
                  bottom gradient only ever covered the text, so the logo was
                  relying on the poster happening to be dark up there. Measured
                  across the set, every poster reads 49-119 in that corner
                  except John Smyth's, a cutout on a white ground at 180, where
                  the white AdVantage mark disappeared entirely. This holds for
                  any light poster rather than special-casing one client. */}
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-scrim/70 to-transparent" />

              {/* Top row: logo left, play right */}
              <div className="relative flex items-start justify-between p-5">
                {item.logo ? (
                  <Image
                    src={item.logo}
                    unoptimized={servesRaw(item.logo)}
                    alt={item.company}
                    width={160}
                    height={40}
                    className="h-7 w-auto object-contain"
                  />
                ) : (
                  <span className="font-display font-medium">
                    {item.company}
                  </span>
                )}
                <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-black/40 backdrop-blur transition group-hover:bg-black/60">
                  <span className="ml-0.5 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
                </span>
              </div>

              {/* Bottom panel: quote, name + check, role - company */}
              <div className="relative mt-auto flex flex-col gap-4 p-5">
                {/* In the feature layout the quote is set beside the card. */}
                {feature ? null : (
                  <p className="font-display text-body-lg font-medium leading-snug tracking-tight">
                    {keepLast(fullQuotes ? item.quote : firstSentence(item.quote))}
                  </p>
                )}
                <div>
                  {item.context ? (
                    <p className="mb-2 font-mono text-[0.75rem] uppercase track-label text-white/70">
                      {item.context}
                    </p>
                  ) : null}
                  <div className="flex items-center gap-1.5 font-display text-body-lg font-medium">
                    {item.name}
                    <VerifiedCheck className="text-white" />
                  </div>
                  <div className="text-body text-white/70">
                    {item.company ? `${item.role} - ${item.company}` : item.role}
                  </div>
                </div>
              </div>
            </button>
            {feature ? <FeatureQuote item={item} dark={dark} /> : null}
            </Fragment>
            ),
          )}
          {quotesColumn && writtenItems.length ? (
            <div
              className={cn(
                "grid grid-cols-1 gap-6 sm:col-span-2 sm:max-xl:grid-cols-2 sm:max-xl:[&>*:last-child:nth-child(odd)]:col-span-2",
                // A single video: two written ones beside it, the rest under both.
                oneVideo && "sm:max-xl:contents",
                // One video leaves two columns: the written ones fill both as
                // a 2-up grid instead of stacking in one and leaving a gap.
                oneVideo
                  ? "xl:grid-cols-2 xl:[&>*:last-child:nth-child(odd)]:col-span-2"
                  : // No videos at all: the written ones take the full row.
                    data.items.length === writtenItems.length
                    ? cn(
                        "xl:col-span-3",
                        writtenItems.length % 3 === 0
                          ? "xl:grid-cols-3"
                          : "xl:grid-cols-2",
                      )
                    : "xl:col-span-1 xl:flex xl:flex-col",
              )}
            >
              {writtenItems.map((item) => (
                <QuoteCard
                  key={item.name}
                  item={item}
                  compact
                  className="flex-1"
                />
              ))}
            </div>
          ) : null}
        </div>
        {children}
      </Section>

      {/* Blurred video overlay. Portaled to <body>: this section's wrapper is
          `isolate`, which caps the dialog's z-[100] at the section, so
          positioned content further down the page (the wall's avatars on
          /testimonials) painted over the scrim. Only rendered after a click,
          so `document` always exists here. */}
      {activeItem ? createPortal(
        <div
          ref={dialogRef}
          // tone-dark: the scrim is near-black, so the dialog owns the
          // near-white focus ring rather than inheriting the section's accent.
          className="tone-dark fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6 backdrop-blur-xl"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Video testimonial from ${activeItem.name}`}
        >
          <button
            type="button"
            aria-label="Close video"
            className="absolute right-6 top-[max(1.5rem,env(safe-area-inset-top))] z-10 flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/20 bg-black/40 text-text backdrop-blur transition hover:bg-white/10"
            onClick={() => setActive(null)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div
            className="relative aspect-[9/16] h-[70dvh] max-w-full overflow-hidden rounded-[8px] border border-white/15 bg-surface"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.video ? (
              <video
                src={activeItem.video}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            ) : activeItem.poster ? (
              <Image
                src={activeItem.poster}
                alt={activeItem.name}
                fill
                // The dialog frame is a 9/16 box at 80vh, so the widest it
                // ever renders is roughly 45vh. 50vh covers it with headroom.
                sizes="50vh"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
                <div className="font-display text-h3 font-medium">
                  {activeItem.name}
                </div>
                <div className="text-body text-text-muted">
                  {activeItem.company}
                </div>
                <p className="mt-4 text-body text-text-muted">
                  Video testimonial coming soon.
                </p>
              </div>
            )}
          </div>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}

/**
 * The video card in front of the homepage's mountain (owner, 28 Dec 2026): a
 * frosted white panel like the free audit page's, holding the video's still, with
 * the quote and the name in ink under it instead of over the face.
 */
function GlassVideoCard({
  item,
  quote,
  rim,
  onOpen,
  className,
}: {
  item: VideoItem;
  quote: string;
  rim: string;
  onOpen: () => void;
  className?: string;
}) {
  // tone-light: a white ground in a dark section, so it takes the ink focus ring back.
  const card = cn("tone-light group flex flex-col p-1.5 text-left text-light-text", rim, className);
  const inside = (
    <>
      <span className="relative block aspect-square w-full overflow-hidden rounded-[4px] bg-surface">
        <span className={cn("absolute inset-0", item.crop)}>
          <Image
            src={item.poster}
            alt=""
            fill
            sizes="(max-width: 767px) 80vw, 40vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        </span>
        {/* For the white client logos */}
        <span className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-scrim/70 to-transparent" />
        <span className="absolute left-4 top-4 text-white">
          {item.logo ? (
            <Image
              src={item.logo}
              unoptimized={servesRaw(item.logo)}
              alt={item.company}
              width={160}
              height={40}
              className="h-7 w-auto object-contain md:max-lg:h-5"
            />
          ) : (
            <span className="font-display font-medium">{item.company}</span>
          )}
        </span>
        {item.video ? (
          <span
            aria-hidden
            className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-btn bg-white/85 text-accent backdrop-blur-md transition-colors group-hover:bg-white"
          >
            <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-current" />
          </span>
        ) : null}
      </span>
      <span className="flex flex-1 flex-col px-3 pb-3 pt-4 lg:px-4 lg:pb-4 lg:pt-5">
        <span className="mb-5 block font-display text-body-lg font-medium leading-snug tracking-tight md:max-lg:text-body">
          {keepLast(quote)}
        </span>
        <span className="mt-auto flex items-center gap-1.5 font-display text-body font-medium">
          {item.name}
          <VerifiedCheck className="text-accent" />
        </span>
        <span className={cn("block text-body md:max-lg:text-label", glassMuted)}>
          {item.company ? `${item.role} - ${item.company}` : item.role}
        </span>
      </span>
    </>
  );
  // No video: a photo and their words, nothing to press.
  if (!item.video) {
    return (
      <div data-card className={card}>
        {inside}
      </div>
    );
  }
  return (
    <button data-card type="button" onClick={onOpen} className={cn(card, "transition-colors hover:border-white/60")}>
      <span className="sr-only">Play video: </span>
      {inside}
    </button>
  );
}

/**
 * A written testimonial in the video grid: the same dark card and type as
 * the video cards (logo top-left, quote, name with the verified check, role
 * and company), but a figure rather than a button, with no play control and
 * no lightbox, because there is nothing to play.
 */
/** The feature layout's quote: set large beside the card, then who said it. */
function FeatureQuote({ item, dark }: { item: VideoItem; dark: boolean }) {
  return (
    <figure className="m-0">
      <blockquote className="font-display text-h3 font-medium leading-snug tracking-tight text-balance md:text-[clamp(1.5rem,2.6vw,2.25rem)]">
        {keepLast(item.quote)}
      </blockquote>
      <figcaption className="mt-8">
        <span className="flex items-center gap-1.5 font-display text-body-lg font-medium">
          {item.name}
          <VerifiedCheck className={dark ? "text-text" : "text-light-text"} />
        </span>
        <span className={cn("block text-body", dark ? "text-text-muted" : "text-light-muted")}>
          {item.company ? `${item.role} - ${item.company}` : item.role}
        </span>
      </figcaption>
    </figure>
  );
}

function QuoteCard({
  item,
  className,
  compact = false,
}: {
  item: VideoItem;
  className?: string;
  /** Body-size quote, for two cards sharing one video card's height. */
  compact?: boolean;
}) {
  return (
    <figure
      className={cn(
        "type-card flex flex-col justify-between rounded-[8px] border border-border bg-surface p-5 text-white",
        compact ? "gap-5" : "gap-8",
        className,
      )}
    >
      {item.logo ? (
        <Image
          src={item.logo}
          unoptimized={servesRaw(item.logo)}
          alt={item.company}
          width={160}
          height={40}
          className="h-7 w-auto self-start object-contain"
        />
      ) : (
        <span className="font-display font-medium">{item.company}</span>
      )}
      <blockquote
        className={cn(
          "font-display font-medium leading-snug tracking-tight",
          compact ? "text-body" : "text-body-lg",
        )}
      >
        &ldquo;{keepLast(item.quote)}&rdquo;
      </blockquote>
      <figcaption>
        {item.context ? (
          <p className="mb-2 font-mono text-[0.75rem] uppercase track-label text-white/70">
            {item.context}
          </p>
        ) : null}
        <div className="flex items-center gap-1.5 font-display text-body-lg font-medium">
          {item.name}
          <VerifiedCheck className="text-white" />
        </div>
        <div className="text-body text-white/70">
          {item.company ? `${item.role} - ${item.company}` : item.role}
        </div>
      </figcaption>
    </figure>
  );
}
