import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassMuted, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { ChatPanel, chip, GoogleBar, GoogleKinds, GoogleResult, Rival, vars } from "@/components/sections/search-ascent/SearchPieces";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { PlayInView } from "@/components/ui/PlayInView";
import { Section } from "@/components/ui/Section";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";
import css from "./hero.module.css";

/**
 * The problem, shown twice over mountain chains at night, between the side
 * lines: a Google search and a ChatGPT question that both end with someone else
 * (owner's design, 29 Dec 2026). Both are the hero window's own panels
 * (SearchPieces.tsx; owner, 30 Dec 2026), played once when they're reached.
 * Both searches are made up, so both are labelled "Example".
 */
export function BuyersSearching() {
  const c = searchAscent.searching;
  const { google, chat } = c;

  return (
    <div className="relative isolate overflow-hidden bg-light-bg">
      <div aria-hidden className="absolute inset-0 -z-10 mx-auto max-w-site bg-bg">
        <Image src={c.image} alt="" fill sizes="(max-width: 767px) 300vw, 1728px" className="object-cover object-bottom" />
        <div className="absolute inset-0 bg-linear-to-b from-bg via-bg/10 via-40% to-bg" />
      </div>
      <Section tone="dark" className="!bg-transparent" frameClassName="!py-16 md:!py-24">
        <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-text-muted">{c.heading[1]}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-body-lg text-balance text-text/80 md:mt-4">{c.line}</p>

        <div className="mx-auto mt-8 grid max-w-[72rem] gap-8 md:mt-12 lg:grid-cols-2 lg:gap-5">
          <Window title={google.title} example={c.example} sent="0.1s">
            <div className={cn("flex grow flex-col p-1.5", glassRimNight, whiter)}>
              <GoogleBar query={google.query} className="md:min-h-14" />
              <GoogleKinds kinds={google.kinds} className="my-1" />
              <ol className="flex grow flex-col">
                {google.results.map((r, i) => (
                  <li key={r.name} className={cn("grow gap-3 py-2 md:gap-3.5", glassRow, css.listed)} style={vars({ "--i": i })}>
                    <GoogleResult {...r} />
                  </li>
                ))}
              </ol>
              <Gap turn={4}>{google.gap}</Gap>
              <You label={c.you} place={google.place} turn={6} />
            </div>
          </Window>

          <Window title={chat.title} example={c.example} sent="1.7s">
            <ChatPanel question={chat.question} answer={chat.answer} className={cn("flex grow flex-col", whiter)}>
              <ol className="flex grow flex-col">
                {chat.others.map((name, i) => (
                  <li key={name} className={cn("grow gap-3 py-2 md:gap-3.5", glassRow, css.listed)} style={vars({ "--i": i })}>
                    <Rival name={name} width={[58, 46, 52][i]} />
                  </li>
                ))}
              </ol>
              <Gap turn={4}>{chat.gap}</Gap>
              <You label={c.you} place={chat.place} turn={6} />
            </ChatPanel>
          </Window>
        </div>

        <div className="mt-8 flex justify-center md:mt-12">
          <Button cta={c.cta} tone="dark" />
        </div>
      </Section>
    </div>
  );
}

/** Whiter than in the hero: these stand on mountains, and grey patches would show through. */
export const whiter = "bg-white/90! backdrop-saturate-50";

/** `sent` sets when the list starts coming in, 1.6s later (hero.module.css): Google answers at once, ChatGPT thinks first. */
export function Window({ title, example, sent, children }: { title: string; example?: string; sent: string; children: React.ReactNode }) {
  return (
    <PlayInView threshold={0.3}>
      <div className={cn("flex h-full flex-col", css.play)} style={vars({ "--letter": "25ms", "--sent": sent })}>
        <div className="flex items-baseline justify-between gap-3 px-1">
          <h3 className="text-body-lg font-medium">{title}</h3>
          {example ? <span className="text-[0.875rem] text-text/80">{example}</span> : null}
        </div>
        <div className="tone-light mt-3 flex grow flex-col text-light-text">{children}</div>
      </div>
    </PlayInView>
  );
}

/** What sits between them and you. `turn` is its place in the queue. */
export function Gap({ children, turn }: { children: React.ReactNode; turn: number }) {
  return (
    <p
      className={cn(
        "my-1.5 flex items-center gap-3 px-3 text-center text-[0.875rem] before:flex-1 before:border-t before:border-dashed before:border-light-text/30 after:flex-1 after:border-t after:border-dashed after:border-light-text/30",
        glassMuted,
        css.listed,
      )}
      style={vars({ "--i": turn })}
    >
      {children}
    </p>
  );
}

function You({ label, place, turn }: { label: string; place: string; turn: number }) {
  return (
    <p className={cn("gap-3 border border-negative py-2 md:gap-3.5", glassRow, glassSolid, css.listed)} style={vars({ "--i": turn })}>
      <span className={cn(chip, "bg-negative/10 text-negative-ink")}>
        <FeatureIcon name="globe" className="h-5 w-5" />
      </span>
      <span className="font-display text-body font-medium">{keepLast(label)}</span>
      <span className="ml-auto pr-1 font-medium text-negative-ink">{place}</span>
    </p>
  );
}
