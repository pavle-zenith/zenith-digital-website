import { CaseStudies } from "@/components/sections/CaseStudies";
import { searchAscent } from "@/content/search-ascent";

/**
 * "Real clients. Real numbers." The homepage's own case study cards with this
 * page's three clients in them (owner's call), then three more results in one
 * ruled row, and where Bel'Istria's figures come from.
 */
export function Results() {
  const { more, source, ...data } = searchAscent.results;
  return (
    <CaseStudies data={data} centered>
      <ul className="mt-10 grid gap-px overflow-hidden rounded-card border border-light-border bg-light-border md:grid-cols-3 lg:mt-8">
        {more.map((r) => (
          <li key={r.by} className="flex flex-col bg-light-bg p-5 md:p-7">
            <span className="font-display text-[2rem] leading-none font-medium tracking-tight md:text-[2.5rem]">{r.value}</span>
            <span className="mt-3 mb-4 text-body leading-snug">{r.label}</span>
            <span className="mt-auto text-[0.875rem] leading-snug text-light-muted">{r.by}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-[0.875rem] leading-snug text-balance text-light-muted">{source}</p>
    </CaseStudies>
  );
}
