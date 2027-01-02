import Image from "next/image";
import Link from "next/link";

import { glassMuted, glassRim } from "@/components/sections/free-audit/ShowcaseCard";
import { PostShare } from "@/components/sections/blog/PostShare";
import { Section } from "@/components/ui/Section";
import { blogIndex, post as furniture } from "@/content/blog";
import { founderCore } from "@/content/founder";
import { readingMinutes } from "@/lib/blog";
import { cn, formatLongDate } from "@/lib/utils";
import type { Post } from "@/sanity/lib/types";

/**
 * The top of a post: the title on the mountain's sky, and one glass bar with who
 * wrote it, when, how long it takes, and sharing (owner, 2 Jan 2027: "glassmorphed,
 * cleaner"). The bar took the place of a facts strip with three labels. The page
 * puts the mountain behind it (ContourGround).
 *
 * The breadcrumb stays: it is the only way back up to /blog from here, and the
 * page emits BreadcrumbList markup, which needs something visible behind it. The
 * category is stated there and nowhere else.
 *
 * Name and photo come from `founderCore`, the record the founder section and the
 * Person schema read, so the three can't drift. "Last verified" isn't printed; it
 * still feeds `dateModified` in the page's markup.
 */
export function PostHero({ data }: { data: Post }) {
  return (
    <Section
      tone="light"
      divide={false}
      className="!bg-transparent"
      frameClassName="!pb-4 !pt-6 md:!pb-6 md:!pt-12 xl:!pb-8"
    >
      <nav aria-label="Breadcrumb" className={cn("flex items-center gap-2 text-body font-medium", glassMuted)}>
        <Link href="/blog" className="tap transition hover:text-light-text">
          {furniture.breadcrumbLabel}
        </Link>
        <span aria-hidden>/</span>
        <span>{data.category}</span>
      </nav>

      <h1 className="mt-4 max-w-[60rem] font-display text-h1 font-medium leading-[1.05] tracking-tight text-balance md:mt-5">
        {data.title}
      </h1>

      <div
        className={cn(
          "mt-8 flex flex-col gap-3 p-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:mt-28 md:p-3",
          glassRim,
        )}
      >
        <div className="flex items-center gap-3">
          <Image
            src={founderCore.face}
            alt=""
            width={96}
            height={96}
            className="h-11 w-11 shrink-0 rounded-btn object-cover"
          />
          <div className="min-w-0 leading-snug">
            <p className="font-medium">{`${furniture.byline} ${founderCore.name}`}</p>
            <p className={cn("text-[0.875rem]", glassMuted)}>
              <time dateTime={data.publishedAt}>{formatLongDate(data.publishedAt)}</time>
              <span aria-hidden className="mx-2">
                &middot;
              </span>
              {`${readingMinutes(data.bodyChars)} ${blogIndex.readTimeSuffix}`}
            </p>
          </div>
        </div>
        <PostShare title={data.title} />
      </div>
    </Section>
  );
}
