"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";

import { sendAuditFollowUp } from "@/app/(site)/free-website-audit/actions";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { AuditPerson } from "@/components/sections/free-audit/AuditPerson";
import { FlowBackdrop } from "@/components/sections/free-audit/FlowBackdrop";
import { keepLast, keepLastPlain } from "@/components/sections/free-audit/keepLast";
import { glassMuted, glassRim, glassRimNight } from "@/components/sections/free-audit/ShowcaseCard";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MorphPanels } from "@/components/ui/Morph";
import { ProjectReel, ReelButton } from "@/components/ui/ProjectReel";
import { Section } from "@/components/ui/Section";
import { auditPeople, auditThanks as c, type AuditChannel } from "@/content/free-website-audit";
import { writeFlow, type AuditFlow } from "@/lib/auditFlow";
import { cn } from "@/lib/utils";

export type Submitted = NonNullable<AuditFlow["submitted"]>;

const CHANNELS = Object.keys(c.question.replies) as AuditChannel[];

/** Fills `{site}` and `{due}`. `strong` sets the date in full ink, on one line. */
function fill(text: string, s: Submitted, strong = false) {
  return text.split(/(\{site\}|\{due\})/).map((part, i) => {
    if (part === "{site}") return <span key={i} className="[overflow-wrap:anywhere]">{s.domain}</span>;
    if (part === "{due}") {
      return strong ? (
        <strong key={i} className="font-medium whitespace-nowrap text-light-text">{s.due}</strong>
      ) : (
        <Fragment key={i}>{s.due}</Fragment>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/**
 * Step 3, after a successful submission (owner's order, 28 Dec 2026): a
 * signed thank-you on the mountain with the domain and the delivery date
 * (fixed when the request went in), the one follow-up question under it,
 * websites drifting past, what happens next, and the site's closing call to
 * action. Shown by the thank-you page, or in place on step 2 when
 * sessionStorage can't carry it across.
 */
export function AuditThanksView({ submitted }: { submitted: Submitted }) {
  return (
    <>
      <div className="relative isolate">
        <FlowBackdrop step="thanks" />
        <div className="frame !pb-14 !pt-5 sm:!pt-8 md:!pb-24 md:!pt-12">
          <div className="mx-auto grid max-w-3xl gap-3 md:gap-4">
            <Letter submitted={submitted} />
            <Question submitted={submitted} />
          </div>
        </div>
      </div>
      <Work />
      <Next submitted={submitted} />
      <ClosingCta data={{ ...c.call, paragraph: c.call.paragraph.replace("{site}", submitted.domain) }} />
    </>
  );
}

/** A short note from Pavle, signed with his photo, name and role. His hello video sits on top once there is one. */
function Letter({ submitted }: { submitted: Submitted }) {
  return (
    <section aria-labelledby="thanks-heading" className={cn("p-5 text-light-text sm:p-7 lg:p-8", glassRim)}>
      {c.helloVideo.src ? (
        <video
          src={c.helloVideo.src}
          poster={auditPeople.portrait}
          controls
          playsInline
          preload="none"
          aria-label={c.helloVideo.label}
          className="mb-5 aspect-video w-full rounded-btn bg-bg object-cover md:mb-7"
        />
      ) : null}
      <h1 id="thanks-heading" className="font-display text-statement font-medium tracking-tight text-balance">
        {fill(c.heading, submitted)}
      </h1>
      <p className={cn("mt-3 text-body-lg font-medium md:mt-4", glassMuted)}>{fill(keepLastPlain(c.subhead.replace("{verb}", submitted.verb)), submitted, true)}</p>
      <p className={cn("mt-3 text-body md:mt-4", glassMuted)}>{keepLast(c.note)}</p>
      <AuditPerson tone="light" className="mt-5 border-t border-light-text/10 pt-5 md:mt-7 md:pt-6" />
    </section>
  );
}

/** One question, answered with one tap. The reply takes the place of the line under it. */
function Question({ submitted }: { submitted: Submitted }) {
  const [channel, setChannel] = useState<AuditChannel | undefined>(submitted.channel as AuditChannel | undefined);

  function answer(next: AuditChannel) {
    if (channel) return;
    setChannel(next);
    writeFlow({ submitted: { ...submitted, channel: next } });
    // The reply shows whatever happens; a failed email is logged server-side.
    sendAuditFollowUp({ site: submitted.site, email: submitted.email, channel: next }).catch(() => {});
  }

  return (
    <section
      aria-labelledby="thanks-question"
      className={cn("type-card p-5 text-light-text sm:p-7 lg:p-8", glassRim)}
    >
      <h2 id="thanks-question" className="font-display text-h3 font-medium leading-tight tracking-tight text-balance">
        {c.question.heading}
      </h2>
      <MorphPanels active={channel ?? null} className={cn("mt-1.5 md:mt-2", glassMuted)}>
        <p role="status">{keepLast(channel ? c.question.replies[channel] : c.question.body)}</p>
      </MorphPanels>

      <div role="group" aria-labelledby="thanks-question" className="mt-4 flex flex-wrap gap-2 md:mt-5">
        {CHANNELS.map((ch) => {
          const chosen = ch === channel;
          return (
            <button
              key={ch}
              type="button"
              onClick={() => answer(ch)}
              aria-pressed={chosen}
              // Not `disabled`, which would drop the keyboard's place in the page.
              aria-disabled={channel ? true : undefined}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-btn border px-4 py-2 font-medium transition md:min-h-12 lg:px-[18px]",
                chosen ? "border-accent bg-accent text-accent-ink" : "border-light-text/15 bg-white",
                !channel && "hover:border-light-text/40",
                channel && "cursor-default",
                channel && !chosen && "opacity-50",
              )}
            >
              {chosen ? <FeatureIcon name="check" className="h-4 w-4" /> : null}
              {ch}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** Websites we've made, drifting past while they wait. */
function Work() {
  const [paused, setPaused] = useState(false);
  const socials = socialLinks();

  return (
    <Section tone="light" frameClassName="!py-10 md:!py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <h2 className="font-display text-h2 font-medium tracking-tight text-balance">{c.work.heading}</h2>
        <div className="flex shrink-0 items-center justify-between gap-6">
          <Link
            href={c.work.link.href}
            className="group inline-flex min-h-11 items-center gap-1.5 font-medium transition hover:text-accent"
          >
            {c.work.link.label}{" "}
            <span aria-hidden className="btn-arrow">
              &rarr;
            </span>
          </Link>
          <ReelButton paused={paused} onClick={() => setPaused((p) => !p)} labels={c.work.controls} />
        </div>
      </div>
      <ProjectReel rows={[c.work.items]} paused={paused} label={c.work.label} className="mt-5 md:mt-8" />

      {socials.length > 0 ? (
        <div className="mt-8 flex flex-col gap-5 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-12">
          <div>
            <h3 className="font-display text-h3 font-medium tracking-tight text-balance">{c.follow.heading}</h3>
            <p className="mt-1.5 text-light-muted">{keepLast(c.follow.body)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center rounded-btn border border-light-border px-[18px] py-2.5 font-medium transition hover:bg-light-surface"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  );
}

/** A handle to its profile link, or none while it's empty. */
function socialLinks() {
  const links: { label: string; href: string }[] = [];
  if (c.follow.instagram) links.push({ label: `Instagram @${c.follow.instagram}`, href: `https://www.instagram.com/${c.follow.instagram}/` });
  if (c.follow.youtube) links.push({ label: `YouTube @${c.follow.youtube}`, href: `https://www.youtube.com/@${c.follow.youtube}` });
  return links;
}

/** Three steps on glass, over a sea of cloud at night, rail to rail. */
function Next({ submitted }: { submitted: Submitted }) {
  return (
    <Section tone="light" frameClassName="!py-0">
      <div className="frame-bleed relative isolate overflow-hidden bg-night px-[clamp(20px,4vw,64px)] py-14 md:py-24">
        <Image
          src={c.next.image}
          alt=""
          fill
          sizes="(max-width: 767px) 300vw, (min-width: 1440px) 1440px, 100vw"
          className="-z-10 object-cover"
        />
        <h2 className="text-center font-display text-h2 font-medium tracking-tight text-balance text-white">
          {c.next.heading}
        </h2>
        <ol className="mt-8 grid gap-3 md:mt-12 lg:grid-cols-3 lg:gap-4">
          {c.next.steps.map((step) => (
            // The sky is close to black: whiter glass, lifted further, or the cards turn grey.
            <li
              key={step.title}
              className={cn(
                "type-card flex gap-4 bg-white/90! p-4 text-light-text backdrop-brightness-[6]! backdrop-saturate-[.3] sm:gap-5 sm:p-5 lg:block lg:p-7",
                glassRimNight,
              )}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[6px] bg-accent text-accent-ink">
                <FeatureIcon name={step.icon} />
              </span>
              <div className="min-w-0 lg:mt-10">
                <h3 className="font-display text-[1rem] font-medium leading-snug tracking-tight text-balance md:text-body-lg lg:text-[1.25rem]">
                  {step.title}
                </h3>
                <p className={cn("mt-1 text-body leading-relaxed [overflow-wrap:anywhere] lg:mt-2", glassMuted)}>
                  {fill(keepLastPlain(step.text), submitted)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
