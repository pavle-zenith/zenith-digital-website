import Image, { getImageProps } from "next/image";
import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { PeakVideo } from "@/components/ui/PeakVideo";
import { hero, logos } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Section 1 — Hero (owner, 28 Dec 2026): the promise centred in the night sky
 * between two mountains, then the proof line, the client logos and the
 * highlighted case studies as glass cards, high enough that the first two start
 * on the first screen.
 *
 * Column order: glass label with the service name (the H1) and the Wix partner
 * tier, the outcome headline, subhead, two buttons, then clients' faces with the
 * count beside the Wix credentials.
 */

/**
 * Frosted glass for this section: a lit top edge over a cool, see-through fill.
 * The night underneath the tint keeps small text readable where snow is behind.
 */
const glass =
  "border border-white/15 border-t-white/40 bg-night/45 bg-linear-to-b from-text-muted/30 to-text-muted/10 backdrop-blur-xl";

export function Hero() {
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
        <NightBackdrop />

        {/* The space above and below the text follows the screen's height, so
            the cards start above the fold on a laptop and a tall monitor isn't
            left with everything pushed to the top. */}
        <div className="flex flex-col items-center pt-9 text-center md:pt-[clamp(2.5rem,calc(50svh-24rem),7rem)]">
          {/* The page's only <h1>, which names the service, then the partner tier
              linking out to the Wix Partner directory so it can be verified rather
              than just asserted. The h1 sits outside the link so the heading isn't
              somebody else's anchor text. */}
          <div
            className={cn(
              "inline-flex w-fit max-w-full items-stretch overflow-hidden rounded-[6px] text-label font-medium tracking-normal max-sm:text-[0.75rem]",
              glass,
            )}
          >
            <h1 className="flex items-center justify-center whitespace-nowrap px-3 py-1.5 font-medium text-white sm:py-2 sm:pl-3.5">
              {hero.h1}
            </h1>
            <a
              href={hero.badgeHref}
              target="_blank"
              rel="noopener"
              // Not on phones, where the label would be as wide as the headline; the Legend badge is just below.
              className="group flex items-center justify-center gap-1.5 whitespace-nowrap border-l border-white/15 py-2 pl-3 pr-3.5 text-white/80 transition hover:bg-white/10 hover:text-white max-sm:hidden"
            >
              {hero.badgeLabel}
              <span aria-hidden className="btn-arrow">
                &rarr;
              </span>
            </a>
          </div>

          {/* Styled as the page title, but a <p>: the <h1> is in the label. */}
          <p className="mt-5 max-w-[12em] font-display text-h1 font-medium leading-[1.08] tracking-tight text-balance text-white max-sm:text-[clamp(1.75rem,8.6vw,2.375rem)] md:mt-6">
            {hero.headline}
          </p>
          <p className="mt-4 text-body-lg font-medium text-balance text-white/80 max-sm:leading-normal max-md:max-w-[24em] md:max-w-[48rem] md:max-lg:text-body">
            {hero.subhead.start} <span className="max-sm:hidden">{hero.subhead.how}</span> {hero.subhead.end}
          </p>

          {/* White fill first: the accent disappears on this ground */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {hero.ctas.map((cta) => (
              <Button
                key={cta.href}
                cta={cta}
                tone="dark"
                className={
                  cta.variant === "secondary"
                    ? "!border-white/30 hover:!bg-white/10"
                    : "!bg-white !bg-none !text-bg hover:!bg-white/90"
                }
              />
            ))}
          </div>

          {/* Who vouches for us, right above the clients' logos */}
          <div className="flex items-center justify-center gap-5 py-7 sm:gap-7 md:pb-[clamp(1.75rem,calc(50svh-24.5rem),8rem)] md:pt-8">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex -space-x-3">
                {hero.proof.avatars.map((src) => (
                  <span
                    key={src}
                    className="relative h-8 w-8 overflow-hidden rounded-[6px] ring-2 ring-white sm:h-9 sm:w-9"
                  >
                    <Image src={src} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                ))}
              </div>
              <span className="font-display font-medium text-white max-sm:max-w-[6.5em] max-sm:text-left max-sm:text-label max-sm:leading-tight">
                {hero.proof.label}
              </span>
            </div>
            <ul className="flex shrink-0 items-center gap-2 sm:gap-3">
              {hero.certifications.map((c) => (
                <li key={c.src}>
                  {/* Unoptimized: already trimmed, background-keyed WebP at
                      8-16KB, so a transform would cost quota and save nothing. */}
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={c.width}
                    height={240}
                    unoptimized
                    className="h-10 w-auto object-contain sm:h-13"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <LogoMarquee
          tone="dark"
          logos={logos.items}
          caption={logos.caption}
          className="max-sm:!gap-4 max-sm:!pb-8 max-sm:!pt-6 sm:max-lg:!gap-4 sm:max-lg:!py-6 lg:!py-6"
        />
      </div>

      {/* 2x2 highlighted case studies, a swipe row on phones. The name and
          result lead each card, so they are what shows at the fold, not the
          top of a screenshot. */}
      <div className="type-card gap-3 pb-10 max-sm:swipe-row sm:grid sm:grid-cols-2 sm:gap-4 md:pb-14 lg:gap-6">
        {hero.featured.map((c) => (
          <Link
            key={c.client}
            href={c.href}
            className={cn(
              "group flex flex-col rounded-card p-2.5 transition hover:border-white/35 md:p-3",
              glass,
            )}
          >
            <div className="flex items-baseline justify-between gap-3 px-1.5 pb-3 pt-1">
              <div>
                <span className="block font-display text-body font-medium text-white">{c.client}</span>
                <span className="mt-0.5 block text-label font-medium text-white/90">{c.metric}</span>
              </div>
              <span className="font-mono text-label uppercase track-label text-white/80">{c.tag}</span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-surface">
              <Image
                src={c.image}
                alt={`${c.client} website`}
                fill
                sizes="(max-width: 640px) 75vw, 50vw"
                className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/**
 * The two mountains, behind everything above the cards (the parent) and a little
 * way behind the first cards. From lg the video's frame covers that whole area.
 * Below it, a tall still of the same scene sits on the area's floor at the
 * screen's width: its top 60% is empty sky, so the peaks stay under the text.
 *
 * The scrim sinks the slopes from the proof line down, so the logos and card
 * text read whatever the footage is doing. The still is the page's largest paint
 * and loads first; PeakVideo lays the moving version over it afterwards.
 */
function NightBackdrop() {
  const { poster, phone, video } = hero.backdrop;
  const shared = { alt: "", sizes: "100vw", quality: 70 };
  const wide = getImageProps({ ...shared, src: poster, width: 1920, height: 1080 }).props;
  const { srcSet: tall, ...img } = getImageProps({ ...shared, src: phone, width: 1080, height: 1920 }).props;
  const crop = "object-[50%_45%]";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-16 left-1/2 -z-10 w-screen -translate-x-1/2 md:-bottom-40 lg:top-0"
    >
      <div className="relative aspect-[9/16] w-full [mask-image:linear-gradient(180deg,transparent_0%,black_20%,black_78%,transparent_100%)] lg:aspect-auto lg:h-full">
        <picture>
          <source media="(min-width: 1024px)" srcSet={wide.srcSet} sizes="100vw" />
          <source srcSet={tall} sizes="100vw" />
          <img {...img} alt="" loading="eager" fetchPriority="high" className={cn("absolute inset-0 h-full w-full object-cover", crop)} />
        </picture>
        <PeakVideo src={video} media="(min-width: 1024px)" className={crop} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[13rem] bg-linear-to-b from-transparent via-night/70 via-55% to-night md:h-[19rem]" />
    </div>
  );
}
