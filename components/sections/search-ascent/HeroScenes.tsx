import Image from "next/image";

import { glassMuted, glassRim, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { ChatPanel, chip, GoogleBar, GoogleKinds, GoogleResult, Named, Rival, Typed, vars } from "@/components/sections/search-ascent/SearchPieces";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";
import css from "./hero.module.css";

const c = searchAscent.tabs;

/** What the scene acts out in one sentence, and then the drawing, which only the eye needs. */
function Scene({ alt, children, className }: { alt: string; children: React.ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={alt} className={cn("absolute inset-0 isolate", className)}>
      <div aria-hidden className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}

/** 1. Sixteen websites we built, each in a soft glass frame, in four straight columns drifting past each other. */
export function WallScene() {
  const { alt, badge, columns } = c.website;
  const [count, ...what] = badge.split(" ");
  return (
    <Scene alt={alt}>
      <div className={css.wall}>
        {columns.map((sites, i) => (
          <div key={i} className={cn("min-w-0", css.column)} style={vars({ "--i": i })}>
            <div className={css.track}>
              {[...sites, ...sites].map((s, k) => (
                <div key={k} className="rounded-card border border-white/25 bg-white/20 p-1 md:p-1.5">
                  <div className="relative aspect-[840/563] overflow-hidden rounded-[4px] bg-light-surface">
                    <Image src={s.src} alt="" fill sizes="(min-width: 1440px) 320px, (min-width: 768px) 24vw, 46vw" className="object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p
        className={cn(
          "absolute bottom-3 left-3 flex items-center gap-3 px-4 py-3 font-display font-medium leading-tight text-light-text md:bottom-5 md:left-5 md:gap-3.5 md:px-5 md:py-4",
          glassRim,
          css.count,
        )}
      >
        <span className="text-[2.25rem] leading-none tracking-tight tabular-nums md:text-[3rem]">{count}</span>
        <span className="w-min">{what.join(" ")}</span>
      </p>
    </Scene>
  );
}

/**
 * 2. Your ad among the others gets its click, the page behind it says the same
 * thing, and the enquiries come in. A shape of how it works, never a number.
 */
export function AdsScene() {
  const { alt, tag, you, offer, price, photo, fields, button, sent, enquiry, from } = c.ads;
  return (
    <Scene alt={alt}>
      <div
        className={cn(
          "absolute inset-x-3 inset-y-0 mx-auto grid max-w-[62rem] content-center items-center gap-2 text-light-text max-md:pb-13 md:inset-x-[5cqw] md:grid-cols-[minmax(0,1fr)_15rem] md:gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-5",
          css.panel,
        )}
      >
        <div className={cn("relative flex flex-col overflow-hidden p-1.5", glassRimNight, css.feed)}>
          {[0, 1, 3, 4].map((slot) => (
            <div key={slot} className={cn("absolute inset-x-1.5 gap-3.5 md:gap-4", glassRow, css.other)} style={vars({ "--slot": slot })}>
              <Rival width={[62, 74, 0, 56, 68][slot]} />
            </div>
          ))}
          <div className={cn("relative z-10 h-14 shrink-0 gap-3.5 md:h-[4.5rem] md:gap-4", glassRow, glassSolid, css.ad)}>
            <span className={cn(chip, "bg-accent text-accent-ink")}>
              <FeatureIcon name="briefcase" className="h-5 w-5" />
            </span>
            <Named name={you} line={offer} />
            <span className={cn("absolute right-3 top-2 text-[0.875rem] leading-tight md:right-3.5 md:top-3.5", glassMuted)}>{tag}</span>
            <span className={cn("absolute right-10 top-1/2 h-7 w-7 md:right-16 md:h-9 md:w-9", css.tap)}>
              <Pointer />
            </span>
          </div>
          <div className={cn("mt-1.5 flex min-h-0 flex-1 overflow-hidden", glassSolid, css.page)}>
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-2.5 px-3.5 md:gap-5 md:px-6 lg:px-8">
              <div>
                <p className="font-display text-[1.25rem] leading-tight font-medium tracking-tight md:text-[1.625rem] lg:text-[2rem]">{offer}</p>
                <p className="mt-1 text-[0.875rem] leading-snug text-light-muted md:mt-2 md:text-body">{price}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                {fields.map((f, i) => (
                  <div key={f.label} className="min-w-0">
                    <p className="text-[0.875rem] leading-tight font-medium whitespace-nowrap max-md:hidden">{f.label}</p>
                    <p
                      className="flex h-9 items-center rounded-btn border border-light-border px-2.5 text-[0.875rem] whitespace-nowrap md:mt-1.5 md:h-11 md:px-3 md:text-body"
                      style={vars({ "--from": `${2.7 + i * 0.5}s` })}
                    >
                      <span>
                        <Typed text={f.typed} />
                      </span>
                    </p>
                  </div>
                ))}
              </div>
              <p className={cn("grid h-10 place-items-center rounded-btn bg-accent font-medium text-accent-ink md:h-12 *:[grid-area:1/1]", css.ask)}>
                <span className={css.asking}>{button}</span>
                <span className={cn("flex items-center gap-2", css.sent)}>
                  <FeatureIcon name="check" className="h-4 w-4" />
                  {sent}
                </span>
              </p>
            </div>
            <div className="relative w-[36%] shrink-0 max-lg:hidden">
              <Image src={photo} alt="" fill sizes="260px" className="object-cover" />
            </div>
          </div>
        </div>
        {/* A pile on phones, a list beside the page from md */}
        <div className="grid gap-3 max-md:mx-1 max-md:mb-3.5 max-md:*:[grid-area:1/1]">
          {from.map((source, i) => (
            <div key={source} className={css.pile} style={vars({ "--i": i })}>
              <div className={cn("flex items-center gap-3 rounded-card border-3 border-white/35 bg-white bg-clip-padding p-2 md:p-3", css.enquiry)}>
                <span className={cn(chip, "bg-accent text-accent-ink")}>
                  <FeatureIcon name="mail" className="h-5 w-5" />
                </span>
                <Named name={enquiry} line={source} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/**
 * 3. A search engine's home page, the search typed into it, and your business
 * climbing past three competitors until it's clicked. One panel all the way:
 * the search bar moves up and the results come in under it.
 */
export function GoogleScene() {
  const { alt, home, search, query, kinds, you, title, rivals } = c.google;
  const row = cn("h-full gap-3 md:gap-3.5", glassRow);
  return (
    <Scene alt={alt}>
      <div className={cn("absolute inset-x-3 inset-y-0 mx-auto grid max-w-[42rem] text-light-text max-md:pb-13 md:inset-x-[10cqw]", css.panel)}>
        <div className={cn("relative my-auto flex h-[80cqh] flex-col p-1.5 max-md:h-[74cqh]", glassRimNight)}>
          <p className={cn("absolute inset-x-0 text-center font-display font-medium tracking-tight", css.home)}>{home}</p>
          <GoogleBar query={query} className={cn("z-20", css.bar)} />
          <p className={cn("absolute inset-x-0 text-center", css.button)}>
            <span className={cn("inline-block rounded-btn bg-white/60 px-4 py-2.5 font-medium", css.press)}>{search}</span>
          </p>
          <GoogleKinds kinds={kinds} className={css.kinds} />
          <div className="relative mt-1.5 flex-1 overflow-hidden rounded-btn">
            <div className={cn("z-10", css.result)} style={vars({ "--at": 0 })}>
              <div className={cn("relative", row, glassSolid)}>
                <GoogleResult name={you} title={title} you />
                <span className={cn("absolute right-6 top-1/2 h-7 w-7 md:right-10 md:h-9 md:w-9", css.pointer)}>
                  <Pointer />
                </span>
              </div>
            </div>
            {rivals.map((r, i) => (
              <div key={r.name} className={css.result} style={vars({ "--at": i + 1 })}>
                <div className={row}>
                  <GoogleResult {...r} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}

/** 4. A question typed to ChatGPT, a pause to think, and an answer that names you first. */
export function ChatScene() {
  const { alt, question, answer, rival, you, site, where } = c.chat;
  const row = cn("gap-3 py-2 md:gap-3.5 md:py-2.5", glassRow);
  return (
    <Scene alt={alt}>
      <div
        className={cn(
          "absolute inset-x-3 inset-y-0 mx-auto flex max-w-[40rem] flex-col justify-center gap-3 text-light-text max-md:pb-13 md:inset-x-[10cqw] md:gap-4",
          css.panel,
        )}
      >
        <ChatPanel question={question} answer={answer}>
          <div className={cn(row, glassSolid, css.listed)} style={vars({ "--i": 0 })}>
            <span className={cn(chip, "bg-accent text-accent-ink")}>
              <FeatureIcon name="briefcase" className="h-5 w-5" />
            </span>
            <Named name={you} line={site} />
            <span className={cn("ml-auto grid h-7 w-7 shrink-0 place-items-center rounded-full bg-positive-ink text-white", css.tick)}>
              <FeatureIcon name="check" className="h-4 w-4" />
            </span>
          </div>
          {[58, 46].map((width, i) => (
            <div key={width} className={cn(row, css.listed)} style={vars({ "--i": i + 1 })}>
              <Rival name={`${rival} ${i + 1}`} width={width} />
            </div>
          ))}
        </ChatPanel>
        <div className={cn("flex justify-center gap-1.5 text-[0.875rem] leading-tight font-medium md:gap-2.5 md:text-body", css.where)}>
          {where.map((w, i) => (
            <div key={w.label} style={vars({ "--i": i })}>
              <div className={cn("flex items-center gap-1.5 rounded-btn bg-white/90 px-2.5 py-2 whitespace-nowrap md:px-3.5", !w.named && glassMuted)}>
                {w.named ? <FeatureIcon name="check" className="h-3.5 w-3.5 text-positive-ink md:h-4 md:w-4" /> : null}
                {w.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/** The visitor's mouse, and the ring its click leaves. */
function Pointer() {
  return (
    <>
      <span className={cn("absolute -left-3 -top-4 h-10 w-10 rounded-full border-3 border-accent", css.click)} />
      <svg viewBox="0 0 20 22" className="relative h-full w-full fill-accent stroke-white">
        <path d="M2 1l16 8.6-7 2L7.3 19z" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    </>
  );
}
