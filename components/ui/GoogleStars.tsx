import { bookHero } from "@/content/book-a-call";
import { founderCore } from "@/content/founder";
import { cn } from "@/lib/utils";

/**
 * Five stars and a link to the reviews behind them, on a dark ground unless
 * `onLight`: the booking page's hero, the pricing on /services/website-and-seo
 * and the hero of /services/website-in-a-week. No score, here or anywhere else
 * on the site.
 */
export function GoogleStars({ onLight = false }: { onLight?: boolean }) {
  const { label, profile } = bookHero.reviews;
  const href = founderCore.links.find((l) => l.label === profile)?.href;
  return (
    <a href={href} target="_blank" rel="noopener" className="group inline-flex min-h-11 items-center gap-3 lg:min-h-0">
      <span className="inline-flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
            <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
          </svg>
        ))}
      </span>
      <span className={cn("underline underline-offset-4 transition", onLight ? "decoration-light-text/25 group-hover:decoration-light-text" : "decoration-white/30 group-hover:decoration-white")}>{label}</span>
    </a>
  );
}
