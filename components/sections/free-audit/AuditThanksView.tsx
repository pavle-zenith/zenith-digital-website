"use client";

import Image from "next/image";
import { Fragment, useState } from "react";

import { Button } from "@/components/ui/Button";
import { FlowBackdrop } from "@/components/sections/free-audit/FlowBackdrop";
import { sendAuditFollowUp } from "@/app/(site)/free-website-audit/actions";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { writeFlow, type AuditFlow } from "@/lib/auditFlow";
import { auditPeople, auditThanks as c, type AuditChannel } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

export type Submitted = NonNullable<AuditFlow["submitted"]>;

const CHANNELS = Object.keys(c.question.replies) as AuditChannel[];

/** Body copy on navy: lighter than text-muted, as on the landing page's founder band. */
const navyBody = "text-[color-mix(in_srgb,var(--color-text)_55%,var(--color-text-muted))]";
const leadInk = "text-[color-mix(in_srgb,var(--color-light-text)_30%,var(--color-light-muted))]";

/** Fills `{site}`, `{due}` and `{verb}`. `strong` sets the date in full ink, on one line. */
function fill(text: string, s: Submitted, strong = false) {
  return text.split(/(\{site\}|\{due\}|\{verb\})/).map((part, i) => {
    if (part === "{site}") return <span key={i} className="[overflow-wrap:anywhere]">{s.domain}</span>;
    if (part === "{due}") {
      return strong ? (
        <strong key={i} className="font-medium whitespace-nowrap text-light-text">{s.due}</strong>
      ) : (
        <Fragment key={i}>{s.due}</Fragment>
      );
    }
    if (part === "{verb}") return <Fragment key={i}>{s.verb}</Fragment>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** A handle to its profile link, or null while it's empty. */
function socialLinks() {
  const links: { label: string; href: string }[] = [];
  if (c.follow.instagram) links.push({ label: `Instagram @${c.follow.instagram}`, href: `https://www.instagram.com/${c.follow.instagram}/` });
  if (c.follow.youtube) links.push({ label: `YouTube @${c.follow.youtube}`, href: `https://www.youtube.com/@${c.follow.youtube}` });
  return links;
}

/**
 * Step 3, after a successful submission: the domain and the delivery date
 * (fixed when the request went in), Pavle's portrait (his hello video once
 * there is one), the one follow-up question, what happens next, and the way
 * to skip the wait. Shown by the thank-you page, or in place on step 2 when
 * sessionStorage can't carry it across.
 */
export function AuditThanksView({ submitted }: { submitted: Submitted }) {
  const [channel, setChannel] = useState<AuditChannel | undefined>(submitted.channel as AuditChannel | undefined);
  const socials = socialLinks();

  function answer(next: AuditChannel) {
    setChannel(next);
    writeFlow({ submitted: { ...submitted, channel: next } });
    // The reply shows whatever happens; a failed email is logged server-side.
    sendAuditFollowUp({ site: submitted.site, email: submitted.email, channel: next }).catch(() => {});
  }

  return (
    <>
      <div className="relative isolate">
        <FlowBackdrop step="thanks" />
        <div className="frame !pb-[clamp(48px,6vw,80px)] !pt-[clamp(40px,7vw,88px)]">
          <div className="mx-auto max-w-[760px] text-center">
            <h1 className="font-display text-h1 font-medium tracking-tight text-balance">{fill(c.heading, submitted)}</h1>
            <p className={cn("mx-auto mt-3.5 max-w-[560px] text-body-lg font-medium text-pretty sm:mt-5", leadInk)}>
              {fill(c.subhead, submitted, true)}
            </p>
            <div className="relative mx-auto mt-8 h-[clamp(250px,44vw,315px)] max-w-[560px] overflow-hidden rounded-card bg-bg">
              {c.helloVideo.src ? (
                <video
                  src={c.helloVideo.src}
                  poster={auditPeople.portrait}
                  controls
                  playsInline
                  preload="none"
                  aria-label={c.helloVideo.label}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={auditPeople.portrait}
                  alt={c.portraitAlt}
                  fill
                  sizes="(min-width: 640px) 560px, 100vw"
                  className="object-cover object-[50%_14%]"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="frame pb-[clamp(56px,8vw,112px)]">
        <div className="grid gap-4 lg:grid-cols-2">
          <section className="type-card rounded-card bg-bg p-[clamp(20px,3vw,40px)] text-text" aria-labelledby="thanks-question">
            <h2 id="thanks-question" className="font-display text-h3 font-medium tracking-tight text-balance">
              {c.question.heading}
            </h2>
            {channel ? (
              <p role="status" className={cn("mt-2.5", navyBody)}>
                {keepLast(c.question.replies[channel])}
              </p>
            ) : (
              <>
                <p className={cn("mt-2.5", navyBody)}>{keepLast(c.question.body)}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {CHANNELS.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => answer(ch)}
                      className="min-h-12 rounded-btn border border-white/30 px-[18px] py-2.5 font-medium transition hover:bg-surface-2"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>

          <section className="type-card rounded-card bg-light-surface p-[clamp(20px,3vw,40px)]" aria-labelledby="thanks-next">
            <h2 id="thanks-next" className="font-display text-h3 font-medium tracking-tight text-balance">
              {c.next.heading}
            </h2>
            <ol className="mt-4">
              {c.next.steps.map((step, i) => (
                <li
                  key={step.lead}
                  className={cn("border-t border-text-muted/40 py-3.5", i === c.next.steps.length - 1 && "pb-0")}
                >
                  <span className="font-medium">{step.lead}</span>{" "}
                  <span className="text-light-muted">{fill(keepLast(step.rest), submitted)}</span>
                </li>
              ))}
            </ol>
          </section>

          {socials.length > 0 ? (
            <section className="type-card flex flex-col items-start rounded-card border border-light-border p-[clamp(20px,3vw,40px)]" aria-labelledby="thanks-follow">
              <h2 id="thanks-follow" className="font-display text-h3 font-medium tracking-tight text-balance">
                {c.follow.heading}
              </h2>
              <p className="mt-2.5 text-light-muted">{keepLast(c.follow.body)}</p>
              <div className="mt-5 flex flex-wrap gap-2">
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
            </section>
          ) : null}

          <section
            className={cn(
              "type-card flex flex-col items-start rounded-card border border-light-border p-[clamp(20px,3vw,40px)]",
              // Alone on its row while the follow card is hidden: full width,
              // text left and the button right from lg.
              socials.length === 0 && "lg:col-span-2 lg:flex-row lg:items-center lg:justify-between lg:gap-12",
            )}
            aria-labelledby="thanks-call"
          >
            <div>
              <h2 id="thanks-call" className="font-display text-h3 font-medium tracking-tight text-balance">
                {c.call.heading}
              </h2>
              <p className="mt-2.5 text-light-muted">{fill(keepLast(c.call.body), submitted)}</p>
            </div>
            <div className={cn("mt-5 w-full sm:w-auto", socials.length === 0 && "lg:mt-0 lg:shrink-0")}>
              <Button cta={{ ...c.call.cta, variant: "primary" }} tone="light" />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
