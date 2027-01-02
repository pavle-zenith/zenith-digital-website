import type { Metadata } from "next";

import { BlogIndex } from "@/components/sections/blog/BlogIndex";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { blogIndex } from "@/content/blog";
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
 * publish (see sanity/lib/client).
 */
export default async function BlogPage() {
  const posts = await sanityFetchSafe<PostCard[]>(postsQuery, []);

  return (
    <>
      <BlogIndex posts={posts} />
      <ClosingCta data={blogIndex.cta} />
    </>
  );
}
