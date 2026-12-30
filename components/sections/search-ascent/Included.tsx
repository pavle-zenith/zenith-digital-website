import { keepLast } from "@/components/sections/free-audit/keepLast";
import { vars } from "@/components/sections/search-ascent/SearchPieces";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Section } from "@/components/ui/Section";
import { SnapSlider } from "@/components/ui/SnapSlider";
import { money } from "@/components/ui/money";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";
import css from "./included.module.css";

/** Where each card's light comes from: always above and to the right, clear of the icon and the words. */
const light = [
  ["100%", "0%"],
  ["62%", "-14%"],
  ["100%", "-30%"],
];

/**
 * The whole package once more, right under its price: what comes at the start,
 * then what comes every month, in the site's slider (owner, 30 Dec 2026; as two
 * rows of tiles it ran to a full screen, and three on a phone). The row runs to
 * the side line, so the next card always shows.
 */
export function Included({ data = searchAscent.included }: { data?: typeof searchAscent.included }) {
  const { heading, region, items, prev, next } = data;
  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <SnapSlider
        by={3}
        header={
          // One line wherever it fits beside the arrows (owner, 30 Dec 2026). The width is
          // what the arrows leave on a small phone; the price itself never splits.
          <h2 className="max-sm:max-w-[13.6rem] font-display text-statement font-medium tracking-tight text-balance">
            {heading[0]} <span className="whitespace-nowrap text-light-muted">{money(heading[1])}</span>
          </h2>
        }
        labels={{ prev, next, region }}
        slideClassName="w-[82%] sm:w-[20rem] xl:w-[21.5rem]"
        trackClassName="-mx-[clamp(20px,4vw,64px)] scroll-px-[clamp(20px,4vw,64px)] px-[clamp(20px,4vw,64px)]"
      >
        {items.map(({ icon, title, body }, i) => {
          const [x, y] = light[i % light.length];
          return (
            <article
              key={title}
              className={cn("tone-dark flex min-h-[17rem] w-full flex-col justify-between overflow-hidden rounded-card p-5 text-white md:min-h-[19rem] md:p-6", css.tile)}
              style={vars({ "--x": x, "--y": y })}
            >
              <FeatureIcon name={icon} className="h-9 w-9 md:h-10 md:w-10" />
              <div>
                <h3 className="font-display text-h3 leading-tight font-medium tracking-tight">{keepLast(title)}</h3>
                <p className="mt-1.5 leading-normal text-white/80">{keepLast(body)}</p>
              </div>
            </article>
          );
        })}
      </SnapSlider>
    </Section>
  );
}
