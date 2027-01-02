import type { Metadata } from "next";

import { glassMuted } from "@/components/sections/free-audit/ShowcaseCard";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { ContourGround } from "@/components/ui/ContourGround";
import { Section } from "@/components/ui/Section";
import { BlogIndex } from "@/components/sections/blog/BlogIndex";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { blogIndex } from "@/content/blog";
import { cn } from "@/lib/utils";
import { sanityFetchSafe } from "@/sanity/lib/client";
import { postsQuery } from "@/sanity/lib/queries";
import type { PostCard } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: blogIndex.seo.title,
  description: blogIndex.seo.description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: blogIndex.seo.title,
    description: blogIndex.seo.description,
  },
};

/**
 * /blog — the index.
 *
 * Server-rendered from Sanity with hourly revalidation and tag invalidation on
 * publish (see sanity/lib/client). The hero markup sits here rather than in a
 * component of its own: it is one heading and one paragraph, and the other
 * index pages that do have hero components have CTAs and artwork to justify
 * them.
 */
export default async function BlogPage() {
  const posts = await sanityFetchSafe<PostCard[]>(postsQuery, []);

  return (
    <>
      {/* One scene for the heading and the list: the mountain, fading into its map. */}
      <ContourGround summit="h-[38rem] md:h-[46rem] lg:h-[54rem]">
        <Section
          tone="light"
          divide={false}
          className="!bg-transparent"
          frameClassName="!pt-10 !pb-8 md:!pt-20 md:!pb-12"
        >
          <div className="max-w-3xl">
            <h1 className="font-display text-statement font-medium tracking-tight text-balance">
              {blogIndex.heading}
            </h1>
            <p className={cn("mt-3 text-body-lg font-medium leading-relaxed md:mt-4", glassMuted)}>
              {keepLast(blogIndex.intro)}
            </p>
          </div>
        </Section>

        <BlogIndex posts={posts} />
      </ContourGround>
      <ClosingCta data={blogIndex.cta} />
    </>
  );
}
