import Link from "next/link";

import { WrittenWall } from "@/components/sections/search-ascent/WrittenWall";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { Button } from "@/components/ui/Button";
import { searchAscent } from "@/content/search-ascent";
import { clientCard } from "@/content/testimonials";

/** Three clients on video in the homepage's cards, sixteen more in writing under them, on dark ice. */
export function Clients({ data: c = searchAscent.clients }: { data?: typeof searchAscent.clients }) {
  const { link } = c.written;
  return (
    <VideoTestimonials
      centered
      fullQuotes
      data={{
        heading: c.heading,
        headingEnd: c.headingEnd,
        backdrop: c.image,
        ice: true,
        items: c.videos.map(({ id, pick }) => {
          const card = clientCard(id);
          return { ...card, quote: card.quote.split(/(?<=[.!?]) /)[pick] };
        }),
      }}
    >
      <WrittenWall data={c.written} />
      <div className="mt-8 flex flex-col items-center gap-6 md:mt-10 md:gap-8">
        <Link href={link.href} className="group inline-flex min-h-11 items-center gap-2 font-display font-medium underline decoration-white/40 underline-offset-4 transition hover:decoration-white">
          {link.label}
          <span aria-hidden className="btn-arrow">&rarr;</span>
        </Link>
        <Button cta={c.cta} tone="dark" size="lg" className="w-full sm:w-auto" />
      </div>
    </VideoTestimonials>
  );
}
