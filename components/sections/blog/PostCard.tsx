import Image from "next/image";
import Link from "next/link";

import { glassMuted, glassRim, glassRimLines } from "@/components/sections/free-audit/ShowcaseCard";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { blogIndex } from "@/content/blog";
import { blogCover } from "@/content/blog-covers";
import { readingMinutes } from "@/lib/blog";
import { cn, formatLongDate } from "@/lib/utils";
import type { PostCard as PostCardData } from "@/sanity/lib/types";

/**
 * Blog cards (owner, 2 Jan 2027: "glassmorphed, cleaner"): the cover set inside a
 * glass card, the title, and one quiet line under it. The whole card is the
 * title's link, with the homepage's arrow square in the corner.
 *
 * THE THUMBNAIL HAS NO TITLE ON IT (owner, 2 Jan 2027): `thumb.webp` is the
 * mountain and the picture only, because the card prints the title as text. So
 * it shows whole, at its own 16:10, and the mountain stays in view. Covers with
 * the title on them are for shares. Nothing is drawn on it either:
 * the category sits in the line below. The excerpt was cut off mid-sentence on
 * every card; only the lead post prints it now, in full.
 *
 * Cover art lives in the repo, keyed by slug (content/blog-covers.ts). A post
 * without art falls back to the wordmark panel.
 */

/** The ring goes round the card, not the title. */
const CARD =
  "group relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent";

function PostThumb({ post, sizes, lead = false }: { post: PostCardData; sizes: string; lead?: boolean }) {
  const cover = blogCover(post.slug);
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden rounded-[4px] bg-bg", lead && "lg:aspect-auto")}>
      {/* The alt is empty because the card prints the same title as text. */}
      {cover ? (
        <Image
          src={cover}
          alt=""
          fill
          sizes={sizes}
          className="origin-bottom object-cover object-bottom motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
        />
      ) : (
        <>
          <Image src="/textures/studio-texture.jpg" alt="" fill sizes={sizes} className="object-cover opacity-[0.22]" />
          <span className="absolute inset-0 flex items-center justify-center font-display text-body-lg font-medium lowercase tracking-tight text-text">
            zenith digital
          </span>
        </>
      )}
    </div>
  );
}

/** "15 Dec 2026", so the line stays one line on a phone. */
const shortDate = (iso: string) => formatLongDate(iso).replace(/([a-z]{3})[a-z]+/i, "$1");

/** Category, date and read time. */
function PostFacts({ post, muted, className }: { post: PostCardData; muted: string; className?: string }) {
  return (
    <p className={cn("flex flex-wrap gap-x-2 text-[0.875rem] leading-snug", muted, className)}>
      <span>{post.category}</span>
      <span aria-hidden>&middot;</span>
      <time dateTime={post.publishedAt}>{shortDate(post.publishedAt)}</time>
      <span aria-hidden>&middot;</span>
      <span>{`${readingMinutes(post.bodyChars)} ${blogIndex.readTimeSuffix}`}</span>
    </p>
  );
}

function CornerArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-btn border border-btn-line bg-light-bg text-light-text transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink",
        className,
      )}
    >
      <FeatureIcon name="arrow-up-right" className="h-[18px] w-[18px]" />
    </span>
  );
}

function TitleLink({ post }: { post: PostCardData }) {
  return (
    <Link href={`/blog/${post.slug}`} className="outline-none! after:absolute after:inset-0 after:z-10 after:rounded-card">
      {post.title}
    </Link>
  );
}

/**
 * A card in a grid. `glass` is for a card standing on the contour lines (the
 * index, "Keep reading"); on a plain white section it keeps a hairline.
 */
export function PostTile({
  post,
  glass = false,
  sizes = "(min-width: 1280px) 420px, (min-width: 768px) 46vw, 92vw",
}: {
  post: PostCardData;
  glass?: boolean;
  sizes?: string;
}) {
  return (
    <article
      className={cn(
        CARD,
        "type-card flex h-full flex-col p-1.5 text-light-text md:p-2",
        glass ? glassRimLines : "rounded-card border border-light-border bg-light-bg",
      )}
    >
      <PostThumb post={post} sizes={sizes} />
      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-4 md:px-3 md:pb-3">
        <div className="flex items-start gap-4">
          <h3 className="min-w-0 flex-1 font-display text-h3 font-medium leading-snug tracking-tight text-balance">
            <TitleLink post={post} />
          </h3>
          <CornerArrow />
        </div>
        <PostFacts post={post} muted={glass ? glassMuted : "text-light-muted"} className="mt-auto pt-3" />
      </div>
    </article>
  );
}

/** The lead post: the same card on its side, on whiter glass because it stands on the mountain. */
export function FeaturedPost({ post, label, className }: { post: PostCardData; label: string; className?: string }) {
  return (
    <article className={cn(CARD, "grid p-1.5 text-light-text md:p-2 lg:grid-cols-[1.3fr_1fr]", glassRim, className)}>
      <PostThumb post={post} sizes="(min-width: 1440px) 960px, (min-width: 1024px) 70vw, 92vw" lead />
      <div className="flex flex-col px-2.5 pb-3 pt-4 md:p-6 lg:p-8">
        <div className="flex items-start justify-between gap-4 max-lg:hidden">
          <p className="text-body font-medium">{label}</p>
          <CornerArrow />
        </div>
        <div className="flex items-start gap-4 lg:mt-auto">
          <h2 className="min-w-0 flex-1 font-display text-h3 font-medium leading-tight tracking-tight text-balance md:text-h2">
            <TitleLink post={post} />
          </h2>
          <CornerArrow className="lg:hidden" />
        </div>
        <p className={cn("mt-3 text-body leading-relaxed md:text-body-lg", glassMuted)}>{keepLast(post.excerpt)}</p>
        <PostFacts post={post} muted={glassMuted} className="mt-4 lg:mt-6" />
      </div>
    </article>
  );
}
