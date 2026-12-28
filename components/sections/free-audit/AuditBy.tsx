import Image from "next/image";
import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { AUDIT_SECTION_PY } from "@/components/sections/free-audit/rhythm";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditBy as c } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * "Audit performed by Zenith Digital": one inset panel on snow ridges at dusk
 * (owner's reference, 28 Dec 2026). Left, the studio, a way to book a call,
 * and Pavle as a small photo with the verified tick. Right, the Wix partner
 * badge over three columns of client logos that drift past each other and fade
 * out at both ends. Hovering stops them; with reduced motion they never start.
 */
export function AuditBy() {
  return (
    <Section tone="light" frameClassName={AUDIT_SECTION_PY}>
      <div className="tone-dark relative isolate grid overflow-hidden rounded-card bg-bg lg:grid-cols-2">
        <Image src={c.image} alt="" fill sizes="(min-width: 1440px) 1320px, 100vw" className="-z-10 object-cover" />
        {/* Keeps white text readable where the snow catches the light */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-bg/45" />

        <div className="flex flex-col justify-center p-6 pt-8 sm:p-10 lg:py-16 lg:pl-14 lg:pr-0 xl:pl-20">
          <Image src={c.mark} alt="" width={c.markSize.width} height={c.markSize.height} className="h-10 w-auto self-start md:h-14" />
          <h2 className="mt-5 md:mt-6 font-display text-h2 font-medium tracking-tight text-balance text-white">{c.heading}</h2>
          <p className="mt-3 max-w-[46ch] text-body font-medium max-sm:leading-normal text-white/80 md:mt-4 md:text-body-lg">{keepLast(c.body)}</p>
          {/* Button and photo are the same height (owner). Phones: Pavle signs the text, then the button at full width */}
          <div className="mt-6 flex flex-col-reverse gap-5 sm:mt-8 sm:flex-row sm:items-center sm:gap-6 lg:gap-5 xl:gap-7">
            <Link
              href={c.cta.href}
              className="group inline-flex h-13 w-full shrink-0 items-center justify-center gap-2 rounded-[6px] bg-white px-6 text-body font-medium text-bg transition hover:bg-white/90 active:scale-[.99] sm:w-auto"
            >
              {c.cta.label}
              <span aria-hidden className="btn-arrow">
                &rarr;
              </span>
            </Link>
            <div className="flex items-center gap-3.5">
              <Image
                src={c.person.photo}
                alt=""
                width={52}
                height={52}
                className="h-13 w-13 shrink-0 rounded-btn border-2 border-white object-cover"
              />
              <p className="leading-snug">
                <span className="flex items-center gap-1.5 font-medium text-white">
                  {c.person.name}
                  <VerifiedCheck className="text-white" />
                </span>
                <span className="mt-0.5 block text-white/80">{c.person.role}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="group/logos flex flex-col items-center p-6 pt-2 sm:p-10 lg:py-14 lg:pr-14 xl:pr-20">
          <p className="flex items-center gap-2.5 rounded-card bg-white py-2 pl-2 pr-4 font-medium text-light-text">
            <Image src={c.badge.src} alt="" width={240} height={240} unoptimized className="h-8 w-8" />
            {c.badge.label}
          </p>
          <div className="mt-6 grid h-[240px] w-full max-w-[520px] grid-cols-3 gap-2.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_24%,black_76%,transparent)] sm:h-[360px] sm:gap-3.5">
            {c.clients.map((column, i) => (
              // Four sets of the column's logos: it moves by two of them, so the loop has no seam
              <ul
                key={i}
                className={cn(
                  "flex flex-col self-start group-hover/logos:[animation-play-state:paused]",
                  i === 1 ? "-mt-14 animate-drift-down" : "animate-drift-up",
                  // Different starting heights, so the rows never line up, moving or not
                  i === 2 && "-mt-6",
                )}
              >
                {[0, 1, 2, 3].flatMap((set) =>
                  column.map((logo) => (
                    <li key={`${set}-${logo.alt}`} aria-hidden={set > 0 || undefined} className="pb-2.5 sm:pb-3.5">
                      <span className="flex h-20 items-center justify-center rounded-card border border-white/15 bg-bg/35 px-2 sm:h-24">
                        <Image
                          src={logo.src}
                          alt={set > 0 ? "" : logo.alt}
                          width={logo.width}
                          height={logo.height}
                          sizes="160px"
                          className={cn("w-auto max-w-full object-contain", logo.className)}
                        />
                      </span>
                    </li>
                  )),
                )}
              </ul>
            ))}
          </div>
          <p className="mt-6 max-w-[34ch] text-center font-medium text-balance text-white">{c.caption}</p>
        </div>
      </div>
    </Section>
  );
}
