import { getImageProps } from "next/image";

import { BookingCard } from "@/components/sections/booking/BookingCard";
import { BeforeBooking, HeroWords } from "@/components/sections/booking/BookingProvider";
import { WriteLink } from "@/components/sections/booking/WriteLink";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { PeakVideo } from "@/components/ui/PeakVideo";
import { Section } from "@/components/ui/Section";
import { bookHero } from "@/content/book-a-call";
import { founderCore } from "@/content/founder";
import { logos } from "@/content/home";

/**
 * /book-a-call hero (owner, 29 Dec 2026): the homepage's night, with the
 * calendar in it. The space around the words grows with the screen's
 * height: a 720 tall laptop still gets all four weeks on its first screen, and
 * anything taller gets room to breathe.
 */
export function BookHero() {
  return (
    <Section
      tone="dark"
      divide={false}
      // Nav looks for this: the bar stays dark while it is over the hero.
      id="night-hero"
      className="relative isolate overflow-hidden !bg-night"
      frameClassName="!py-0"
    >
      <div className="relative">
        <Backdrop />

        <div className="pb-8 pt-9 text-center md:pb-[clamp(2rem,calc(14svh-4.3rem),3.5rem)] md:pt-[clamp(2.25rem,calc(20svh-6.75rem),5.5rem)]">
          <HeroWords />
        </div>

        <div className="mx-auto max-w-[1200px] pb-10 md:pb-16">
          <BookingCard />
          <BeforeBooking>
            <div className="mt-4 grid grid-cols-2 gap-3 md:gap-4">
              {bookHero.others.map((way) => {
                const className =
                  "flex min-h-12 items-center justify-center gap-2.5 rounded-btn border border-white/15 bg-night/45 bg-linear-to-b from-text-muted/30 to-text-muted/10 px-1 font-medium whitespace-nowrap text-white backdrop-blur-xl transition hover:border-white/35 max-sm:text-[0.9375rem]";
                const inside = (
                  <>
                    <ContactIcon name={way.icon} className="h-[18px] w-[18px] shrink-0 max-sm:hidden" />
                    {way.label}
                  </>
                );
                return way.href.startsWith("#") ? (
                  <WriteLink key={way.href} href={way.href} className={className}>
                    {inside}
                  </WriteLink>
                ) : (
                  <a key={way.href} href={way.href} target="_blank" rel="noopener" className={className}>
                    {inside}
                  </a>
                );
              })}
            </div>
          </BeforeBooking>
        </div>

        <BeforeBooking>
          <LogoMarquee
            tone="dark"
            logos={logos.items}
            caption={<Reviews />}
            className="max-sm:!pb-9 max-sm:!pt-6 sm:max-lg:!gap-4 sm:max-lg:!py-6"
          />
        </BeforeBooking>
      </div>
    </Section>
  );
}

/** Five stars and where they are. No score, here or anywhere else on the site. */
function Reviews() {
  const { label, profile } = bookHero.reviews;
  const href = founderCore.links.find((l) => l.label === profile)?.href;
  const stars = (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
          <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
        </svg>
      ))}
    </span>
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="group inline-flex min-h-11 items-center gap-3 lg:min-h-0"
    >
      {stars}
      <span className="underline decoration-white/30 underline-offset-4 transition group-hover:decoration-white">
        {label}
      </span>
    </a>
  );
}

/**
 * The two mountains. From lg the picture hangs from the top at the screen's
 * width, so the peaks stand either side of the heading and the card. Below it,
 * the tall still sits on the hero's floor, behind the buttons and logos.
 */
function Backdrop() {
  const { poster, phone, video } = bookHero.backdrop;
  const shared = { alt: "", sizes: "100vw", quality: 70 };
  const wide = getImageProps({ ...shared, src: poster, width: 1920, height: 1080 }).props;
  const { srcSet: tall, ...img } = getImageProps({ ...shared, src: phone, width: 1080, height: 1920 }).props;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 lg:bottom-auto lg:top-0"
    >
      <div className="relative aspect-[9/16] w-full [mask-image:linear-gradient(180deg,transparent_0%,black_20%)] lg:aspect-[16/9] lg:[mask-image:linear-gradient(180deg,black_55%,transparent_100%)]">
        <picture>
          <source media="(min-width: 1024px)" srcSet={wide.srcSet} sizes="100vw" />
          <source srcSet={tall} sizes="100vw" />
          <img {...img} alt="" loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <PeakVideo src={video} media="(min-width: 1024px)" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-b from-transparent to-night/85 lg:hidden" />
    </div>
  );
}
