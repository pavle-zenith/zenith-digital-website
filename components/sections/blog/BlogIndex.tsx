"use client";

import { useState } from "react";

import { glassRimLines } from "@/components/sections/free-audit/ShowcaseCard";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { FilterTab } from "@/components/ui/FilterTab";
import { MorphPanels, TabMarker } from "@/components/ui/Morph";
import { FeaturedPost, PostTile } from "@/components/sections/blog/PostCard";
import { BLOG_CATEGORIES, blogIndex } from "@/content/blog";
import { cn } from "@/lib/utils";
import type { PostCard } from "@/sanity/lib/types";

/**
 * /blog — the list: the lead post on the mountain, then every other post as
 * glass cards on the contour lines (the page puts both behind it).
 *
 * EVERY POST STAYS IN THE DOM. Filtering and "load more" hide rows with a
 * class rather than removing them from the list, so the server-rendered HTML
 * always contains a crawlable link to every published post no matter what the
 * reader has clicked. The alternative renders ten links and hides the rest of
 * the archive behind a click no crawler makes.
 *
 * There are no /blog/category/[slug] routes behind these filters. The category
 * is a label, not an archive: thin archive pages are worth shipping when
 * Search Console shows demand for them, not before.
 */
export function BlogIndex({ posts }: { posts: PostCard[] }) {
  const [category, setCategory] = useState<string>(blogIndex.allLabel);
  const [visible, setVisible] = useState(blogIndex.pageSize);

  const showingAll = category === blogIndex.allLabel;

  // Posts are already ordered newest first, so the first `featured` one is the
  // most recent. It leads the page on its own, and only while unfiltered:
  // under a category filter it belongs in the list with everything else.
  const featured = posts.find((p) => p.featured);
  const lead = showingAll ? featured : undefined;

  const listed = posts.filter((p) => p._id !== lead?._id);
  const matching = listed.filter((p) => showingAll || p.category === category);
  const shown = matching.slice(0, visible);
  const shownIds = new Set(shown.map((p) => p._id));
  const hasMore = matching.length > shown.length;

  const filters = [blogIndex.allLabel, ...BLOG_CATEGORIES];

  function pick(next: string) {
    setCategory(next);
    setVisible(blogIndex.pageSize);
  }

  return (
    <Section tone="light" divide={false} className="!bg-transparent" frameClassName="!pt-0 !pb-16 md:!pb-24">
      {lead ? (
        <FeaturedPost
          post={lead}
          label={blogIndex.featuredLabel}
          className="mb-8 md:mb-12"
        />
      ) : null}

      {/* The case studies grid's own bar: one strip of glass, and the tabs in it
          without outlines. On phones it swipes inside the gutter. */}
      <div
        role="group"
        aria-label={blogIndex.filterLabel}
        className={cn(
          "relative isolate flex w-fit max-w-full gap-1 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          glassRimLines,
        )}
      >
        <TabMarker active={category} />
        {filters.map((item) => (
          <FilterTab
            key={item}
            active={item === category}
            onClick={() => pick(item)}
            className="border-transparent!"
          >
            {item}
          </FilterTab>
        ))}
      </div>

      {/* The empty line is about the FILTER finding nothing, so it stays quiet
          when a featured post is already on the page and the list below it is
          simply empty. Saying "nothing here" under a visible post reads as a
          bug rather than as an empty category. */}
      <MorphPanels active={category}>
        {matching.length === 0 && !lead ? (
          <p className={cn("mt-8 w-fit px-4 py-3 text-body", glassRimLines)}>{keepLast(blogIndex.empty)}</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {listed.map((post) => (
              <div key={post._id} className={cn(!shownIds.has(post._id) && "hidden")}>
                <PostTile post={post} glass />
              </div>
            ))}
          </div>
        )}
      </MorphPanels>

      {hasMore ? (
        <div className="mt-8 flex justify-center md:mt-10">
          <button
            type="button"
            onClick={() => setVisible((v) => v + blogIndex.pageSize)}
            className="btn w-full btn-line sm:w-auto"
          >
            {blogIndex.loadMoreLabel}
          </button>
        </div>
      ) : null}
    </Section>
  );
}
