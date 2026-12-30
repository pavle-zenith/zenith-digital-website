import type { CSSProperties } from "react";

import { Section } from "@/components/ui/Section";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";
import css from "./goodbye.module.css";

/** One rolling line between the climb and the price: what the package takes away. */
export function Goodbye({ data = searchAscent.goodbye }: { data?: typeof searchAscent.goodbye }) {
  const { lead, items } = data;
  const lines = [
    { text: items[items.length - 1], look: cn(css.copy, css.gone) },
    ...items.map((text) => ({ text, look: "" })),
    ...items.slice(0, 2).map((text) => ({ text, look: cn(css.copy, css.next) })),
  ];
  return (
    <Section tone="light" className="!bg-light-surface" frameClassName="!py-10 md:!py-16">
      <div className="flex flex-col items-center gap-1 font-display text-[1.75rem] font-medium tracking-tight sm:flex-row sm:justify-center sm:gap-3 md:text-[clamp(2.25rem,3.6vw,3.25rem)]">
        <p className="whitespace-nowrap text-light-muted">{lead}</p>
        <div className={css.window}>
          <ul className={cn("max-sm:text-center", css.list)}>
            {lines.map(({ text, look }, i) => (
              <li key={i} aria-hidden={look ? true : undefined} className={cn("whitespace-nowrap", look && css.copy)}>
                <span className={cn(css.line, look)} style={{ "--i": i - 1 } as CSSProperties}>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
