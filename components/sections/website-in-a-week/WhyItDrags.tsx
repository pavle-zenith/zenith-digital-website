import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Card, Done, empty, full, quiet, Row } from "@/components/sections/search-ascent/KeepsGrowing";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { PLACEHOLDER_AVATAR, testimonial } from "@/content/testimonials";
import { websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";

/**
 * Why a small website takes months and what we do instead: The Search Ascent's
 * three picture cards (KeepsGrowing.tsx), then one client who has been there.
 * The first two windows are examples. No figure about other agencies is claimed.
 */
export function WhyItDrags() {
  const { heading, example, write, queue, ours, quote } = websiteInAWeek.drags;
  const said = testimonial(quote);
  return (
    <Section tone="light" className="!bg-light-surface" frameClassName="!py-16 md:!py-24">
      <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
        {heading[0]} <span className="block text-light-muted">{heading[1]}</span>
      </h2>

      <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-3 lg:gap-5">
        <Card {...write} example={example}>
          {write.rows.map((what, i) => (
            <Row key={what} at={i} className={empty}>
              {what}
              <span className={quiet}>{write.missing}</span>
            </Row>
          ))}
        </Card>
        <Card {...queue} example={example}>
          {queue.rows.map(({ when, what }, i) => (
            <Row key={when} at={i} className={empty}>
              {when}
              <span className={quiet}>{what}</span>
            </Row>
          ))}
        </Card>
        <Card {...ours} bright>
          {ours.rows.map(({ when, what }, i) => (
            <Row key={when} at={i} className={full}>
              <span className="font-medium">{when}</span>
              <Done>{what}</Done>
            </Row>
          ))}
        </Card>
      </div>

      <figure className="mx-auto mt-12 flex max-w-[52rem] flex-col items-center text-center md:mt-16">
        <blockquote className="font-display text-[1.25rem] leading-snug font-medium tracking-tight text-balance md:text-[1.625rem]">
          &ldquo;{keepLast(said.quote)}&rdquo;
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 text-left">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-btn bg-light-border font-display font-medium">
            {said.avatar === PLACEHOLDER_AVATAR ? (
              <span aria-hidden>{said.name.split(" ").map((w) => w[0]).join("")}</span>
            ) : (
              <Image src={said.avatar} alt="" fill sizes="44px" className="object-cover" />
            )}
          </span>
          <span>
            <span className="flex items-center gap-1.5 font-display leading-tight font-medium">
              {said.name}
              <VerifiedCheck className={cn("text-accent")} />
            </span>
            <span className="mt-1 block text-[0.875rem] leading-tight text-light-muted">
              {said.company ? `${said.role}, ${said.company}` : said.role}
            </span>
          </span>
        </figcaption>
      </figure>
    </Section>
  );
}
