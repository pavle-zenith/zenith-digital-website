import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { Icon, ICONS } from "@/components/sections/free-audit/icons";
import { CoversChecklist } from "@/components/sections/free-audit/LookingPanels";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditCovers as c } from "@/content/free-website-audit";

/**
 * "What does a free website audit cover?": what the cards above show, in
 * plain words. Two halves split by a rule (owner, 28 Dec 2026): the list left,
 * its rules running from the rail to the split, and a photo that fills the
 * right half. The checklist on the photo stays centred on the screen while
 * the list scrolls past, and carries the list's icons. On phones the photo
 * closes the section, as tall as the checklist needs.
 */
export function AuditCovers() {
  return (
    <Section tone="light" frameClassName="!py-0">
      <div className="frame-bleed grid md:grid-cols-2">
        <div>
          <h2 className="max-w-[18ch] px-[clamp(20px,4vw,64px)] pb-6 pt-10 font-display text-h2 font-medium tracking-tight text-balance md:pb-14 md:pt-20 lg:max-w-none">
            {c.heading}
          </h2>
          <ul>
            {c.items.map((item) => (
              // Little space on the right: from 1280px every description fits on one line
              <li
                key={item.title}
                className="flex gap-3.5 border-t border-light-border py-4 pl-[clamp(20px,4vw,64px)] pr-5 md:py-7 xl:py-8 xl:pr-4"
              >
                {/* As tall as the title's line, so the icon sits on it */}
                <span className="flex h-[1lh] shrink-0 items-center text-body">
                  <Icon d={ICONS[item.icon]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-body font-medium">{item.title}</h3>
                  <p className="mt-1 text-[0.875rem] text-light-muted">{keepLast(item.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative isolate md:border-l md:border-light-border">
          <Image
            src={c.image}
            alt=""
            fill
            sizes="(min-width: 1440px) 720px, (min-width: 768px) 50vw, 100vw"
            className="-z-10 object-cover object-top"
          />
          {/* As tall as the screen under the nav, or as the photo if that's shorter */}
          <div className="flex h-full items-center justify-center px-5 py-16 md:sticky md:top-[calc(4rem+var(--announce-h))] md:h-[calc(100svh-4rem-var(--announce-h))] md:max-h-full md:min-h-fit md:p-5">
            <CoversChecklist />
          </div>
        </div>
      </div>
    </Section>
  );
}
