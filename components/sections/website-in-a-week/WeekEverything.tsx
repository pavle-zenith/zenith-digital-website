import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Card, Lines, NARROW, Panel, PanelTitle, rise, Rows, Site, SMALL, WIDE } from "@/components/sections/search-ascent/EverythingItTakes";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Section } from "@/components/ui/Section";
import { ZenithMark } from "@/components/ui/ZenithMark";
import { websiteInAWeek } from "@/content/website-in-a-week";

const c = websiteInAWeek.everything;

/**
 * What €750 buys, each part shown doing its job, in The Search Ascent's seven
 * picture cards (EverythingItTakes.tsx; owner, 30 Dec 2026: "really helpful for
 * conversions"). The websites are real clients'. Everything else is a made-up
 * bookkeeper and says "Example": never a real result there.
 */
export function WeekEverything() {
  const { website, words, edit, enquiries, profile, changes, support } = c.cards;

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="max-w-[62rem] font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
        </h2>
        <Button cta={c.cta} tone="light" className="shrink-0" />
      </div>

      <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-12">
        <Card {...words} className="h-[27rem] md:h-[31rem] lg:max-xl:h-[27rem] lg:col-span-5" sizes={NARROW} position="object-[50%_60%]">
          <div className="absolute top-3 right-0 bottom-0 left-5 rounded-tl-card border-3 border-r-0 border-b-0 border-white/50 bg-light-bg bg-clip-padding p-5 md:left-7 md:p-7">
            <p className="text-[0.875rem] text-light-muted">{words.kicker}</p>
            <p className="mt-2 max-w-[18rem] font-display text-[1.25rem] leading-snug font-medium tracking-tight md:text-[1.5rem]">
              {words.article}
              <span aria-hidden className="ml-0.5 inline-block h-[1em] w-0.5 bg-accent align-[-0.12em] [animation:wf-dot_1.1s_steps(1)_6_both]" />
            </p>
            <div aria-hidden className="mt-4 flex flex-col gap-2.5">
              {[94, 88, 91, 60, 90, 84, 72].map((w, i) => (
                <span
                  key={i}
                  className="h-2 origin-left rounded-[4px] bg-light-border"
                  style={{ width: `${w}%`, animation: `wf-grow .5s var(--ease-morph) ${0.3 + i * 0.12}s both` }}
                />
              ))}
            </div>
          </div>
          <Panel className="absolute right-4 bottom-4 w-[15rem] md:max-xl:[&_li:first-child]:hidden xl:right-6 xl:bottom-6 xl:w-[16rem]" delay={1.1}>
            <PanelTitle>{words.list.title}</PanelTitle>
            <Rows rows={words.list.rows} start={1.35} />
          </Panel>
        </Card>

        <Card {...website} className="h-[18rem] max-md:-order-1 md:col-span-2 md:h-[31rem] md:max-lg:-order-1 lg:max-xl:h-[27rem] lg:col-span-7" sizes={WIDE} position="object-[50%_70%]">
          <Site shot={website.shots[0]} className="top-[34%] -left-[14%] w-[58%] md:top-[26%]" delay={0.55} from="22%" />
          <Site shot={website.shots[1]} className="top-[34%] -right-[14%] w-[58%] md:top-[26%]" delay={0.55} from="-22%" />
          <Site shot={website.shots[2]} className="inset-x-[8%] top-3 md:inset-x-[14%] lg:max-xl:inset-x-[7%] xl:inset-x-[9.5%]" delay={0.1} />
          <p
            className="absolute bottom-4 left-4 rounded-btn bg-accent px-3.5 py-2 text-body leading-snug font-medium text-accent-ink md:bottom-6 md:left-6"
            style={{ animation: "wf-pop .45s var(--ease-morph) 1.2s both" }}
          >
            {website.worth}
          </p>
        </Card>

        <Card {...enquiries} className="h-[29rem] md:col-span-2 md:h-[31rem] md:max-lg:order-1 lg:col-span-7" sizes={WIDE} position="object-[60%_70%]">
          <div className="absolute inset-x-4 top-2 bottom-4 grid grid-cols-[minmax(0,1fr)_2rem_7rem] grid-rows-[1fr_auto] items-center gap-y-3 md:inset-x-7 md:max-lg:bottom-10 md:max-lg:grid-cols-[14rem_minmax(2rem,1fr)_11rem_minmax(1.5rem,.7fr)_9.5rem] md:max-lg:grid-rows-1 lg:bottom-6 lg:grid-cols-[14rem_minmax(2rem,1fr)_11rem] xl:bottom-10 xl:grid-cols-[14rem_minmax(2rem,1fr)_11rem_minmax(1.5rem,.7fr)_9.5rem] xl:grid-rows-1">
            <ul className="flex flex-col gap-3">
              {enquiries.sources.map(({ icon, text }, i) => (
                <li
                  key={text}
                  className="flex items-center gap-2.5 rounded-btn border-3 border-white/50 bg-light-bg bg-clip-padding px-3 py-2 text-body leading-snug"
                  style={rise(0.15 + i * 0.15)}
                >
                  <FeatureIcon name={icon} className="h-4 w-4 shrink-0 text-light-muted" />
                  {keepLast(text)}
                </li>
              ))}
            </ul>
            <Lines paths={enquiries.sources.map((_, i) => `M0 ${26 + i * 53} C50 ${26 + i * 53} 50 105 100 105`)} delay={0.85} />
            <Panel delay={1.25}>
              <p className="text-body leading-snug font-medium">{enquiries.site}</p>
              <span aria-hidden className="mt-3 flex flex-col gap-2">
                {[100, 82, 92].map((w) => (
                  <span key={w} className="h-[7px] rounded-[4px] bg-light-border" style={{ width: `${w}%` }} />
                ))}
                <span className="mt-1 h-6 w-3/5 rounded-[4px] bg-accent" />
              </span>
            </Panel>
            <Lines paths={["M0 105 L100 105"]} delay={1.6} className="max-md:hidden lg:max-xl:hidden" />
            <div className="rounded-card bg-accent p-4 text-body leading-snug text-accent-ink max-md:col-span-3 lg:max-xl:col-span-3" style={rise(1.95)}>
              <span className="block font-medium">{enquiries.enquiry}</span>
              {enquiries.from}
            </div>
          </div>
        </Card>

        <Card {...edit} night className="h-[27rem] md:h-[31rem] lg:col-span-5" sizes={NARROW} position="object-[60%_100%]">
          <Panel className="absolute inset-x-4 top-4 text-light-text md:inset-x-7 md:top-8" delay={0.15}>
            <PanelTitle>{edit.panel}</PanelTitle>
            <div className="mt-3 grid gap-2">
              {/* The old price goes, the new one is typed over it */}
              <div className="flex min-h-14 items-center justify-between gap-3 rounded-btn border-2 border-accent px-3.5">
                <span className="text-body">{edit.row.label}</span>
                <span className="grid justify-items-end font-display text-[1.375rem] font-medium *:[grid-area:1/1]">
                  <span style={{ animation: "wf-type .35s ease-out 1.3s both" }}>
                    {edit.row.to}
                    <span aria-hidden className="ml-0.5 inline-block h-[1em] w-0.5 bg-accent align-[-0.12em] [animation:wf-dot_1.1s_steps(1)_6_both]" />
                  </span>
                </span>
              </div>
              {edit.others.map(({ label, value }) => (
                <div key={label} className="flex min-h-12 items-center justify-between gap-3 rounded-btn bg-light-surface px-3.5 text-light-muted">
                  <span className="text-body">{label}</span>
                  <span className="font-display text-body-lg font-medium">{value}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel className="absolute right-4 bottom-4 flex items-center gap-3 text-light-text md:right-7 md:bottom-7" delay={2.1}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-accent text-accent-ink">
              <FeatureIcon name="check" />
            </span>
            <span className="text-body leading-snug font-medium">{edit.saved}</span>
          </Panel>
        </Card>

        <Card {...profile} night className="h-[25rem] md:h-[27rem] md:max-lg:order-1 lg:col-span-4" sizes={SMALL} position="object-[8%_100%]">
          <Panel className="absolute inset-x-4 top-3 text-light-text md:inset-x-6 md:top-5" delay={0.15}>
            <PanelTitle>{profile.panel}</PanelTitle>
            <Rows rows={profile.rows} start={0.5} />
          </Panel>
        </Card>

        <Card {...changes} className="h-[22rem] md:h-[27rem] md:max-lg:order-1 lg:col-span-4" sizes={SMALL} position="object-[50%_60%]">
          <Panel className="absolute inset-x-4 top-3 md:inset-x-6 md:top-5" delay={0.15}>
            <PanelTitle>{changes.panel}</PanelTitle>
            <Rows rows={changes.rows} start={0.6} />
          </Panel>
        </Card>

        <Card {...support} className="h-[20rem] md:col-span-2 md:h-[24rem] md:max-lg:order-1 lg:col-span-4 lg:h-[27rem]" sizes={SMALL} position="object-[90%_60%]">
          <div className="absolute inset-x-4 top-3 flex flex-col gap-3 md:inset-x-6 md:top-5">
            <p
              className="max-w-[88%] self-end rounded-card rounded-br-[2px] bg-accent px-4 py-3 text-body leading-snug text-accent-ink"
              style={rise(0.2)}
            >
              {keepLast(support.question)}
            </p>
            <div className="max-w-[88%] self-start rounded-card rounded-tl-[2px] border-3 border-white/50 bg-light-bg bg-clip-padding px-4 py-3 text-body leading-snug" style={rise(0.95)}>
              <p className="flex items-center gap-2 font-medium">
                <ZenithMark className="h-3.5 w-auto shrink-0" />
                {support.from}
                <span className="ml-auto pl-3 text-[0.875rem] font-normal text-light-muted">{websiteInAWeek.tabs.example}</span>
              </p>
              <p className="mt-1">{keepLast(support.answer)}</p>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}
