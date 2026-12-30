import { Faq } from "@/components/sections/Faq";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { CircleMark } from "@/components/ui/CircleMark";
import { searchAscent } from "@/content/search-ascent";

/** The site's FAQ, with what we promise and what nobody can under its heading. */
export function Questions({
  promise = searchAscent.promise,
  faq = searchAscent.faq,
}: {
  promise?: typeof searchAscent.promise;
  faq?: typeof searchAscent.faq;
}) {
  const { title, ours, nobody } = promise;
  return (
    <Faq data={faq} firstOpen pale frameClassName="!py-16 md:!py-24">
      <div className="mt-6 rounded-card border border-light-border bg-light-bg p-5 md:mt-8 md:p-7">
        <h3 className="font-display text-[1.25rem] leading-snug font-medium tracking-tight">{keepLast(title)}</h3>
        <ul className="mt-4 grid gap-3 text-body leading-normal">
          {ours.map((item) => (
            <li key={item} className="flex gap-2.5">
              <CircleMark good tick="var(--color-light-bg)" className="mt-0.5 text-accent" />
              <span>{keepLast(item)}</span>
            </li>
          ))}
          <li className="mt-1 flex gap-2.5 border-t border-light-border pt-4 text-light-muted">
            <CircleMark className="mt-0.5" />
            <span>{keepLast(nobody)}</span>
          </li>
        </ul>
      </div>
    </Faq>
  );
}
