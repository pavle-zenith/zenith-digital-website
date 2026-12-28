import Image from "next/image";

import { auditDemo, type DemoTarget } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";
import css from "./demo.module.css";

const c = auditDemo.site;

/**
 * An element with a before and an after in one cell. Each is wrapped twice:
 * the outer box fills the cell and carries the wipe, the inner one is only as
 * big as its words and is what gets measured, so the marks fit either version.
 */
function Swap({
  target,
  end,
  fixed,
  before,
  after,
  className,
}: {
  /** Measured as `<target>-problem` and `<target>-fix`. */
  target?: string;
  /** Sits at the right of its cell. */
  end?: boolean;
  fixed: boolean;
  before: React.ReactNode;
  after: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(css.swap, fixed && css.fixed, className)}>
      <div className={cn("flex", css.before, end ? "items-center justify-end" : "items-start")}>
        <div data-demo-target={target && `${target}-problem`}>{before}</div>
      </div>
      <div className={cn("flex", css.after, end ? "items-center justify-end" : "items-start")}>
        <div data-demo-target={target && `${target}-fix`}>{after}</div>
      </div>
    </div>
  );
}

function Reviews({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 whitespace-nowrap", className)}>
      <span className="flex gap-0.5 text-[var(--example-accent)]">
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M12 2.2l3 6.3 6.9.9-5.1 4.7 1.3 6.9L12 17.6 5.9 21l1.3-6.9L2.1 9.4l6.9-.9z" />
          </svg>
        ))}
      </span>
      {c.reviews}
    </span>
  );
}

const solid = "rounded-[3px] bg-[var(--example-accent)] text-white whitespace-nowrap";

/**
 * The made-up website: a small accounting firm's homepage, drawn in HTML at
 * its real length, so the reviews really are at the bottom of it. Ordinary on
 * purpose, and nothing in it is ours.
 *
 * `done` says which fixes are in place; a fix stays in place as the audit
 * moves on. Sized by the window it sits in, which is a container.
 *
 * The homepage's audit section fixes two more things: a photo that takes too
 * long to load, and services without a price. Left out, the photo is simply
 * there and the services are only names.
 */
export function DemoSite({
  done,
  scroll,
  photo,
  priced,
}: {
  done: Record<DemoTarget, boolean>;
  scroll: number;
  /** Plays the photo loading, slowly or at once. */
  photo?: "slow" | "fast";
  /** Gives each service a second line: a brush-off, or its price. */
  priced?: boolean;
}) {
  return (
    <div
      aria-hidden
      data-demo-page
      className={cn("absolute inset-x-0 top-0 bg-white text-left text-[0.875rem] leading-normal", css.site, css.page)}
      style={{ transform: `translateY(${-Math.round(scroll)}px)` }}
    >
      {/* Header */}
      <div className="flex h-14 items-center justify-between gap-4 px-5 @xl:h-16 @xl:px-8 @4xl:px-10">
        <span className={cn("text-lg whitespace-nowrap @xl:text-xl", css.serif)}>
          {c.name[0]} <span className="text-[var(--example-accent)]">{c.name[1]}</span> {c.name[2]}
        </span>
        <Swap
          target="menu"
          fixed={done.menu}
          end
          before={<Menu items={c.menu.before} />}
          after={<Menu items={c.menu.after} button={c.menuButton} />}
        />
      </div>

      {/* Words on a pale panel, photo beside it (under it on phones) */}
      <div className="bg-[var(--example-tint)] @xl:grid @xl:h-[312px] @xl:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] @2xl:h-[348px] @4xl:h-[412px]">
        <div className="flex flex-col items-start justify-center px-5 pb-6 pt-9 @xl:px-8 @xl:py-0 @4xl:px-10">
          <Swap
            target="headline"
            fixed={done.headline}
            before={<Headline title={c.headline.before} line={c.line.before} />}
            after={<Headline title={c.headline.after} line={c.line.after} />}
          />
          <Swap
            target="button"
            fixed={done.menu}
            className="mt-5 @4xl:mt-7"
            before={
              <span className="block rounded-[3px] border border-[var(--example-soft)] px-4 py-2 whitespace-nowrap">
                {c.button.before}
              </span>
            }
            after={
              <span className={cn("block border border-[var(--example-accent)] px-4 py-2", solid)}>
                {c.button.after}
              </span>
            }
          />
          <div className={cn("mt-4", css.swap, done.reviews && css.fixed)}>
            <span className={css.after}>
              <span className="block w-fit" data-demo-target="reviews-fix">
                <Reviews />
              </span>
            </span>
          </div>
        </div>
        {/* Cropped to the meeting: the left of the photo has a branded can on
            the desk. The crop holds the same spot at every size. */}
        <div data-demo-target="photo" className={cn("relative h-[200px] overflow-hidden @xl:h-auto", photo && css[photo])}>
          <div className="absolute -top-[36%] left-1/2 aspect-[120/79] h-[230%] -translate-x-[66%] @xl:-top-[20%] @xl:h-[150%]">
            <Image src={c.photo} alt="" fill sizes="(min-width: 1024px) 850px, (min-width: 640px) 700px, 400px" className="object-cover" />
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="px-5 py-7 @xl:px-8 @4xl:px-10 @4xl:py-10">
        <p className={cn("text-xl @xl:text-2xl", css.serif)}>{c.servicesHeading}</p>
        <div data-demo-target="services" className="mt-5 grid gap-3 @xl:grid-cols-3 @xl:gap-5">
          {c.services.map((name, i) => (
            <div
              key={name}
              className="flex items-center gap-3 rounded-[3px] border border-[var(--example-line)] p-4 @xl:flex-col @xl:items-start @xl:p-5 @4xl:pb-7"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 shrink-0 fill-none stroke-[var(--example-accent)]"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={SERVICE_ICONS[i]} />
              </svg>
              <div className="@4xl:text-base">
                {name}
                {priced !== undefined ? (
                  <Swap
                    fixed={priced}
                    className="text-[var(--example-soft)] whitespace-nowrap"
                    before={c.prices.before}
                    after={<span className="text-[var(--example-accent)]">{c.prices.after[i]}</span>}
                  />
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer, where the reviews are */}
      <div className="flex flex-col items-start gap-5 bg-[var(--example-tint)] px-5 pb-12 pt-8 text-[0.8125rem] text-[var(--example-soft)] @xl:flex-row @xl:items-center @xl:justify-between @xl:px-8 @4xl:px-10 @4xl:pb-14 @4xl:pt-10">
        <span className="flex gap-5 whitespace-nowrap">
          {c.footer.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
        <div className={cn(css.swap, done.reviews && css.fixed)}>
          <span className={css.before}>
            <span className="block w-fit" data-demo-target="reviews-problem">
              <Reviews />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Lucide: book-open, file-text, users. In the order of `site.services`. */
const SERVICE_ICONS = [
  "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8",
  "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
];

/** Set in two fixed lines, so it breaks the same way in every serif. */
function Headline({ title, line }: { title: string[]; line: string }) {
  return (
    <>
      <p className={cn("text-[1.75rem] leading-[1.15] @xl:text-[1.875rem] @4xl:text-[2.75rem]", css.serif)}>
        {title.map((t) => (
          <span key={t} className="block whitespace-nowrap">
            {t}
          </span>
        ))}
      </p>
      <p className="mt-2 max-w-[26ch] text-balance text-[var(--example-soft)] @xl:max-w-none @4xl:mt-3 @4xl:text-base">
        {line}
      </p>
    </>
  );
}

function Menu({ items, button }: { items: string[]; button?: string }) {
  return (
    <span className="flex items-center gap-4 whitespace-nowrap @4xl:gap-5">
      {items.map((item) => (
        <span key={item} className="hidden @xl:inline">
          {item}
        </span>
      ))}
      {button ? <span className={cn("block px-3 py-1.5", solid)}>{button}</span> : null}
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 fill-none stroke-current @xl:hidden"
        strokeWidth="1.75"
        strokeLinecap="round"
      >
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </span>
  );
}
