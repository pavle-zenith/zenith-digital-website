import Image from "next/image";
import type { CSSProperties } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import type { searchAscent } from "@/content/search-ascent";
import { clientCard, PLACEHOLDER_AVATAR, testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";
import css from "./written.module.css";

const LOOPS = ["84s", "96s"];

/**
 * "And in writing": sixteen testimonials in two rows, under the videos and on
 * the same ice. The words come from content/testimonials-data.ts, cut only
 * at the end of a sentence.
 */
export function WrittenWall({ data }: { data: typeof searchAscent.clients.written }) {
  const { heading, label, rows } = data;
  return (
    <div className="mt-16 md:mt-24">
      <h3 className="text-center font-display text-h2 font-medium tracking-tight">{heading}</h3>
      <div className="frame-bleed mt-6 flex flex-col gap-3 md:mt-10 md:gap-4">
        {rows.map((row, r) => (
          // Focusable, so the keyboard can stop it, or scroll it when it stands still
          <div
            key={r}
            role="group"
            aria-label={`${label} ${r + 1}`}
            tabIndex={0}
            className={cn("focus-visible:-outline-offset-2", css.row, r % 2 === 1 && css.back)}
            style={{ "--loop": LOOPS[r % LOOPS.length] } as CSSProperties}
          >
            <div className={css.track}>
              <Cards row={row} />
              <Cards row={row} again />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cards({ row, again = false }: { row: { id: string; n?: number }[]; again?: boolean }) {
  return (
    <ul aria-hidden={again || undefined} className={cn("flex", again && css.again)}>
      {row.map(({ id, n }) => (
        <li key={id} className="mr-3 w-[18.75rem] shrink-0 md:mr-4 md:w-96">
          <Card id={id} sentences={n} />
        </li>
      ))}
    </ul>
  );
}

function Card({ id, sentences }: { id: string; sentences?: number }) {
  const { quote } = clientCard(id, sentences);
  const { name, role, company, avatar } = testimonial(id);
  return (
    <figure className="flex h-full flex-col justify-between gap-5 rounded-card border-3 border-white/35 bg-white bg-clip-padding p-5 text-light-text md:p-6">
      <blockquote className="text-body leading-relaxed">&ldquo;{keepLast(quote)}&rdquo;</blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-btn bg-light-surface font-display font-medium">
          {avatar === PLACEHOLDER_AVATAR ? (
            <span aria-hidden>{name.split(" ").map((w) => w[0]).join("")}</span>
          ) : (
            <Image src={avatar} alt="" fill sizes="44px" className="object-cover" />
          )}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-display leading-tight font-medium">
            {name}
            <VerifiedCheck className="text-accent" />
          </span>
          <span className="mt-1 block text-[0.875rem] leading-tight text-light-muted">
            {company ? `${role}, ${company}` : role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
