import { keepLast } from "@/components/sections/free-audit/keepLast";
import { CoverIcon } from "@/components/ui/CoverIcon";
import { Section } from "@/components/ui/Section";
import { callCovers } from "@/content/book-a-call";

/** What the call covers: six boxes in one hairline grid, for people with a website and without. */
export function CallCovers() {
  return (
    <Section tone="light" frameClassName="!py-16 md:!py-20">
      <h2 className="mx-auto mb-8 max-w-3xl text-center font-display text-h2 font-medium leading-tight tracking-tight text-balance md:mb-12">
        {callCovers.heading}
      </h2>
      <div className="type-card grid gap-px overflow-hidden rounded-card border border-light-border bg-light-border md:grid-cols-2 lg:grid-cols-3">
        {callCovers.items.map((item) => (
          <article key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3.5 bg-light-bg px-5 py-6 md:block md:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-accent text-accent-ink md:h-12 md:w-12">
              <CoverIcon name={item.icon} />
            </span>
            <h3 className="font-display text-h3 font-medium leading-snug tracking-tight text-balance md:mt-14">{item.title}</h3>
            <p className="col-span-2 mt-3 text-body leading-relaxed text-light-muted">{keepLast(item.body)}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
