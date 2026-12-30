import { glassMuted, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { come, GuaranteeCard } from "@/components/sections/search-ascent/PageOneGuarantee";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";

/** The deadline promise, in The Search Ascent's guarantee card. The window shows the day we'd have missed it. */
export function WeekGuarantee() {
  const { window: w, ...copy } = websiteInAWeek.guarantee;
  return (
    <GuaranteeCard {...copy}>
      <div role="img" aria-label={w.alt} className={cn("tone-light p-1.5 text-light-text", glassRimNight, "bg-white/90! backdrop-saturate-50")}>
        <p className="flex items-baseline justify-between gap-3 px-3 pt-2.5 pb-3 font-display font-medium md:text-body-lg xl:px-3.5">
          {w.title}
          <span className={cn("font-sans text-[0.875rem] font-normal", glassMuted)}>{w.example}</span>
        </p>
        <ul className="grid gap-1.5">
          {w.rows.map(({ icon, what, state, done }, i) => (
            <li key={what} className={cn("min-h-13 justify-between", glassRow, glassSolid)} style={come(i)}>
              <span className="flex min-w-0 items-center gap-2.5">
                <FeatureIcon name={icon} className="h-[18px] w-[18px] shrink-0 text-light-text/60" />
                {what}
              </span>
              <span className={cn("flex items-center gap-2 whitespace-nowrap", done ? "font-medium" : glassMuted)}>
                {state}
                {done ? <VerifiedCheck className="text-positive-ink" /> : <span className="w-[18px] max-sm:hidden" />}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-1.5 flex items-center justify-between gap-4 rounded-btn bg-accent px-3 py-4 text-accent-ink xl:px-3.5" style={come(w.rows.length + 1)}>
          <span>
            <span className="block font-medium">{w.total}</span>
            <span className="block text-[0.875rem] text-white/80">{w.why}</span>
          </span>
          <span className="flex items-baseline gap-3 font-display font-medium">
            <s className="text-body-lg text-white/70">{w.price}</s>
            <span className="text-[2.25rem] leading-none tracking-tight md:text-[2.75rem]">{w.free}</span>
          </span>
        </div>
      </div>
    </GuaranteeCard>
  );
}
