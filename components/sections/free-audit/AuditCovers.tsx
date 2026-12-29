import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { Icon, ICONS } from "@/components/sections/free-audit/icons";
import { CoversChecklist } from "@/components/sections/free-audit/LookingPanels";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditCovers as c } from "@/content/free-website-audit";

/**
 * "What does a free website audit cover?": what the cards above show, in
 * plain words. The heading runs across the section; under it, two halves split
 * by a rule: the list, and a photo exactly as tall as the list with the
 * checklist in its middle (owner, 29 Dec 2026). On phones the photo closes the
 * section, as tall as the checklist needs.
 */
export function AuditCovers() {
  return (
    <Section tone="light" frameClassName="!pb-0 !pt-16 md:!pt-20">
      <h2 className="font-display text-h2 font-medium tracking-tight text-balance max-sm:max-w-[18ch]">{c.heading}</h2>
      <div className="frame-bleed mt-8 grid border-t border-light-border md:mt-12 md:grid-cols-2">
        {/* Rows of one height, stretched if the checklist is ever the taller half */}
        <ul className="divide-y divide-light-border md:grid md:auto-rows-fr">
          {c.items.map((item) => (
            // Little space on the right: from 1280px every description fits on one line
            <li
              key={item.title}
              className="flex gap-3.5 py-5 pl-[clamp(20px,4vw,64px)] pr-5 md:py-6 xl:py-8 xl:pr-4"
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
        <div className="relative isolate flex items-center justify-center px-5 py-16 md:border-l md:border-light-border md:p-5 xl:p-8">
          <Image
            src={c.image}
            alt=""
            fill
            sizes="(min-width: 1440px) 720px, (min-width: 768px) 50vw, 100vw"
            className="-z-10 object-cover object-top"
          />
          <CoversChecklist />
        </div>
      </div>
    </Section>
  );
}
