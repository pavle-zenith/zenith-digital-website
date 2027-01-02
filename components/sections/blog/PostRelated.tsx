import { glassMuted } from "@/components/sections/free-audit/ShowcaseCard";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { ContourGround } from "@/components/ui/ContourGround";
import { Section } from "@/components/ui/Section";
import { PostTile } from "@/components/sections/blog/PostCard";
import { post as furniture } from "@/content/blog";
import { cn } from "@/lib/utils";
import type { PostCard } from "@/sanity/lib/types";

/**
 * Related posts: the index's own cards on the index's own ground, so the blog has
 * one card and not two. Authored `related` references win; the page falls back to
 * recent posts in the same category only when the post names none. Columns follow
 * the count, so a row never ends on an empty slot.
 */
export function PostRelated({ posts }: { posts: PostCard[] }) {
  if (posts.length === 0) return null;

  return (
    <ContourGround>
      <Section tone="light" className="!bg-transparent" frameClassName="!py-16 md:!py-20">
        <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
          {furniture.related.heading}
        </h2>
        <p className={cn("mt-3 text-body-lg font-medium leading-relaxed", glassMuted)}>
          {keepLast(furniture.related.intro)}
        </p>

        <div
          className={cn(
            "mt-8 grid grid-cols-1 gap-4 md:mt-10 md:gap-6",
            posts.length > 1 && "md:grid-cols-2",
            posts.length % 3 === 0 && "xl:grid-cols-3",
          )}
        >
          {posts.map((post) => (
            <PostTile key={post._id} post={post} glass />
          ))}
        </div>
      </Section>
    </ContourGround>
  );
}
