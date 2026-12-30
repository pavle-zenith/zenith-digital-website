import Image from "next/image";

import { glassMuted, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import css from "@/components/sections/search-ascent/hero.module.css";
import { chip, Named, Typed, vars } from "@/components/sections/search-ascent/SearchPieces";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";

/**
 * The four scenes in the hero's window on /services/website-in-a-week, one
 * website from the form to its first enquiry. Same rules as The Search Ascent's
 * (HeroScenes.tsx): the base style is the finished picture, and the motion is in
 * search-ascent/hero.module.css. `in`, `on` and `off` wait for --d.
 */
const c = websiteInAWeek.tabs;

const at = (seconds: number) => vars({ "--d": `${seconds}s` });

function Scene({ alt, children }: { alt: string; children: React.ReactNode }) {
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 isolate">
      <div aria-hidden className="absolute inset-0">
        <div className={cn("absolute inset-x-3 inset-y-0 mx-auto grid max-w-[60rem] content-center text-light-text max-md:pb-13 md:inset-x-[6cqw]", css.panel)}>
          {children}
        </div>
      </div>
    </div>
  );
}

const Tick = ({ className }: { className?: string }) => (
  <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full bg-positive-ink text-white md:h-6 md:w-6", className)}>
    <FeatureIcon name="check" className="h-3 w-3 md:h-3.5 md:w-3.5" />
  </span>
);

/** 1. Three questions get their answers, the logo and photos go in, and it's sent. */
export function AnswerScene() {
  const { alt, title, questions, files, button, sent } = c.answer;
  return (
    <Scene alt={alt}>
      <div className={cn("mx-auto w-full max-w-[38rem] p-1.5", glassRimNight)}>
        <p className="px-3 pt-2 pb-2.5 font-display text-body-lg font-medium md:pt-2.5 md:pb-3 md:text-[1.25rem] xl:px-3.5">{title}</p>
        <div className="grid gap-1.5">
          {questions.map(({ q, a }, i) => (
            <div key={q} className={cn("px-3 py-2.5 md:py-3 xl:px-3.5", glassSolid)} style={vars({ "--from": `${0.5 + i * 1.35}s`, "--letter": "42ms" })}>
              <p className={cn("text-[0.875rem] leading-tight", glassMuted)}>{q}</p>
              <p className="mt-1 text-body leading-snug font-medium md:text-body-lg">
                <Typed text={a} />
              </p>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-1.5">
            {files.map((file, i) => (
              <div key={file} className={cn("h-12 justify-between font-medium md:h-14", glassRow, glassSolid)}>
                <span className="flex items-center gap-2.5">
                  <FeatureIcon name="image" className="h-5 w-5 shrink-0" />
                  {file}
                </span>
                <span className={css.on} style={at(4.6 + i * 0.35)}>
                  <Tick />
                </span>
              </div>
            ))}
          </div>
          <p className={cn("grid h-12 place-items-center rounded-btn bg-accent font-medium text-accent-ink md:h-14 *:[grid-area:1/1]", css["press-at"])} style={at(5.5)}>
            <span className={css.off} style={at(5.7)}>
              {button}
            </span>
            <span className={cn("flex items-center gap-2", css.on)} style={at(5.9)}>
              <FeatureIcon name="check" className="h-4 w-4" />
              {sent}
            </span>
          </p>
        </div>
      </div>
    </Scene>
  );
}

/** The made-up website, in a browser window. `typed` writes its words, `photo` is what stands beside them. */
function Site({ typed = false, short = false, photo, bar }: { typed?: boolean; /** Something else shares the window with it, so on phones its header and line go. */ short?: boolean; photo: React.ReactNode; bar?: React.ReactNode }) {
  const { address, name, title, line, button } = c.site;
  return (
    <div className={cn("overflow-hidden p-1.5", glassRimNight)}>
      <div className={cn("h-10 justify-between text-[0.875rem] md:h-12", glassRow)}>
        <span className="flex items-center gap-2 font-medium">
          <FeatureIcon name="lock" className="h-3.5 w-3.5" />
          {address}
        </span>
        {bar}
      </div>
      <div className={cn("overflow-hidden", glassSolid)}>
        <div className={cn("flex h-10 items-center justify-between gap-4 border-b border-light-border px-3.5 md:h-12 md:px-5", short && "max-md:hidden")}>
          <span className="font-display font-medium">{name}</span>
          <span className="flex gap-3 md:gap-4">
            {[28, 36, 24].map((w) => (
              <span key={w} className="h-2 rounded-[4px] bg-light-text/15" style={{ width: w }} />
            ))}
          </span>
        </div>
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className={cn("flex flex-col justify-center gap-2 p-3.5 md:min-h-[14.5rem] md:gap-3 md:p-6", short ? "min-h-[8.75rem]" : "min-h-[10rem]")}>
            <p className="font-display text-[1.25rem] leading-tight font-medium tracking-tight md:text-[1.75rem]" style={vars({ "--from": "0.5s", "--letter": "45ms" })}>
              {typed ? <Words text={title} /> : title}
            </p>
            <p className={cn("text-[0.875rem] leading-snug text-light-muted md:text-body", short && "max-md:hidden")} style={vars({ "--from": "1.8s", "--letter": "24ms" })}>
              {typed ? <Words text={line} /> : line}
            </p>
            <p className={cn("mt-1 w-fit rounded-btn bg-accent px-3.5 py-2 text-[0.875rem] leading-tight font-medium text-accent-ink md:px-5 md:py-3 md:text-body", typed && css.in)} style={at(3.4)}>
              {button}
            </p>
          </div>
          <div className="relative min-h-full overflow-hidden bg-light-text/10">{photo}</div>
        </div>
      </div>
    </div>
  );
}

/** Typed letter by letter, but it still breaks between words only. */
function Words({ text }: { text: string }) {
  let n = 0;
  return text.split(" ").map((word, i) => {
    const from = n;
    n += word.length + 1;
    return (
      <span key={i}>
        <span className="whitespace-nowrap">
          {[...word].map((letter, k) => (
            <span key={k} className={css.letter} style={vars({ "--i": from + k })}>
              {letter}
            </span>
          ))}
        </span>{" "}
      </span>
    );
  });
}

function Photo() {
  return <Image src={c.site.photo} alt="" fill sizes="420px" className="object-cover" />;
}

/** 2. The words appear on the homepage, and the five pages are ticked off one by one. */
export function WriteScene() {
  const { alt, title, pages, done } = c.write;
  return (
    <Scene alt={alt}>
      <div className="grid items-center gap-2.5 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <Site typed photo={<Photo />} />
        <div className={cn("p-1.5", glassRimNight)}>
          <p className="px-3 pt-1.5 pb-2 font-display text-body-lg font-medium max-md:hidden">{title}</p>
          <ul className="grid gap-1.5 max-md:grid-cols-5 max-md:gap-1">
            {pages.map((page, i) => (
              <li key={page} className={cn("justify-between md:h-11 md:pr-2.5!", glassRow, glassSolid, "max-md:h-14 max-md:flex-col max-md:justify-center max-md:gap-1 max-md:px-0")}>
                <span className="text-[0.75rem] font-medium md:text-body">{page}</span>
                <span className={cn("flex items-center gap-1.5 text-[0.875rem]", css.in)} style={at(1.6 + i * 0.85)}>
                  <span className={cn("max-lg:hidden", glassMuted)}>{done}</span>
                  <Tick />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Scene>
  );
}

/** 3. A note on the photo, the answer, and the photo swapped for theirs. */
export function CheckScene() {
  const { alt, you, ask, us, answer, round } = c.check;
  return (
    <Scene alt={alt}>
      <div className="relative mx-auto w-full max-w-[46rem] md:pb-14">
        <Site
          short
          bar={<span className={glassMuted}>{round}</span>}
          photo={
            <>
              <span className="absolute inset-0 grid place-items-center text-light-text/35">
                <FeatureIcon name="image" className="h-9 w-9 md:h-12 md:w-12" />
              </span>
              <span className={cn("absolute inset-0", css.on)} style={at(4.6)}>
                <Photo />
              </span>
              <span className={cn("absolute inset-2 rounded-btn border-2 border-accent", css.off)} style={at(4.6)} />
            </>
          }
        />
        {/* Under the page on phones, over its corner from md, so they never cover its words */}
        <div className="grid gap-1.5 max-md:mt-2 md:absolute md:right-[-1.5rem] md:bottom-0 md:w-[19rem] md:gap-2">
          <Bubble who={you} className={css.in} style={at(0.9)}>
            <span style={vars({ "--from": "1.2s", "--letter": "38ms" })}>
              <Words text={ask} />
            </span>
          </Bubble>
          <Bubble who={us} ours className={cn("ml-8", css.in)} style={at(4.9)}>
            {answer}
          </Bubble>
        </div>
      </div>
    </Scene>
  );
}

function Bubble({ who, ours = false, className, style, children }: { who: string; ours?: boolean; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-card border-3 border-white/35 bg-clip-padding px-3.5 py-2.5 md:px-4 md:py-3", ours ? "bg-accent text-accent-ink" : "bg-white", className)} style={style}>
      <p className={cn("text-[0.8125rem] leading-tight", ours ? "text-white/80" : "text-light-muted")}>{who}</p>
      <p className="mt-0.5 text-body leading-snug font-medium">{children}</p>
    </div>
  );
}

/** 4. Seven days tick off, the website is live, and its form does its job. */
export function LiveScene() {
  const { alt, days, state, enquiry, from } = c.live;
  return (
    <Scene alt={alt}>
      <div className="relative mx-auto grid w-full max-w-[46rem] gap-2.5 md:gap-3">
        <ul className={cn("grid grid-cols-7 gap-1 p-1.5 md:gap-1.5", glassRimNight)}>
          {days.map((day, i) => (
            <li key={day} className={cn("grid place-items-center content-center gap-1 text-[0.8125rem] leading-none font-medium max-md:h-12 md:h-16 md:text-body", glassSolid)}>
              {day}
              <span className={css.in} style={at(0.5 + i * 0.4)}>
                <Tick />
              </span>
            </li>
          ))}
        </ul>
        <Site
          short
          photo={<Photo />}
          bar={
            <span className={cn("flex items-center gap-1.5 font-medium text-positive-ink", css.in)} style={at(3.4)}>
              <span className="h-2 w-2 rounded-full bg-current" />
              {state}
            </span>
          }
        />
        <div className={cn("flex items-center gap-3 rounded-card border-3 border-white/35 bg-white bg-clip-padding p-2 pr-4 md:absolute md:right-[-1.5rem] md:bottom-4 md:p-3 md:pr-6", css.in)} style={at(4.6)}>
          <span className={cn(chip, "bg-accent text-accent-ink")}>
            <FeatureIcon name="mail" className="h-5 w-5" />
          </span>
          <Named name={enquiry} line={from} />
        </div>
      </div>
    </Scene>
  );
}
