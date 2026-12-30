"use client";

import { useAuditFlow } from "@/components/sections/free-audit/AuditFlowProvider";
import { Filled } from "@/components/sections/free-audit/Filled";
import { GoalStack } from "@/components/sections/free-audit/GoalStack";
import { Icon, ICONS } from "@/components/sections/free-audit/icons";
import { Glass, glassMuted, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import s from "@/components/sections/free-audit/panels.module.css";
import { usePanelPlay } from "@/components/sections/free-audit/usePanelPlay";
import { keepLast, keepLastPlain } from "@/components/sections/free-audit/keepLast";
import { auditCovers, auditGoals, lookingFor as c } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * The frosted panels on the four "What we'll be looking for" cards, and the
 * checklist on the photo after them. Each one acts out its text when it scrolls
 * into view and ends on the finished picture drawn here; the movement itself
 * is all in panels.module.css.
 */

/** How long each panel moves, so a replay never cuts one short. */
const PANEL_MS = { strangers: 5500, path: 3800, ai: 4700, loading: 4500, checklist: 3300 };

/** `--i` and friends: which letter, word or step this is. */
const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Their address, then a stranger's first five seconds, then what they want next. */
export function Strangers() {
  const { panel, run } = usePanelPlay(PANEL_MS.strangers);
  return (
    <>
      <Glass className="flex max-w-full items-center gap-2.5 px-4 py-2.5 font-medium">
        <Icon d={ICONS.globe} />
        <span className="truncate">
          <Filled text={c.strangers.url} />
        </span>
      </Glass>
      <Glass className="w-full p-1.5 font-medium">
        <div {...panel}>
          {/* Two equal rows; the highlight is one row tall and ends on the second */}
          <div key={run} className="relative isolate grid auto-rows-fr">
            <span aria-hidden className={cn("absolute inset-x-0 bottom-0 -z-10 h-1/2", glassSolid, s.walk2)} />
            <p className={cn("relative", glassRow, "py-3")}>
              <Icon d={ICONS.eye} className={cn("h-[18px] w-[18px]", s.eye)} />
              <span>{keepLast(c.strangers.question)}</span>
              <span
                aria-hidden
                className={cn("absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-accent xl:inset-x-3.5", s.timer)}
              />
            </p>
            <GoalStack
              render={(g) => (
                // Full height, so a short question sits centred in the longest one's room
                <p className={cn(glassRow, "h-full py-3")}>
                  <Icon d={ICONS.pointer} />
                  <span>{keepLast(auditGoals[g].note)}</span>
                </p>
              )}
            />
          </div>
        </div>
      </Glass>
    </>
  );
}

/**
 * The way to the goal, one step under another. The highlight and its filled
 * dot stop at each step, and what we'd ask there appears as they arrive.
 */
export function Path() {
  const { goal } = useAuditFlow();
  const { panel, run } = usePanelPlay(PANEL_MS.path, goal);
  const dot = "h-3 w-3 shrink-0 rounded-full border-2 border-accent";
  return (
    <Glass className="w-full p-1.5">
      <div {...panel}>
        <div key={run} className="relative isolate">
          <span aria-hidden className={cn("absolute inset-x-0 bottom-0 -z-10 h-1/4", glassSolid, s.walk4)} />
          {/* From the first dot to the last: half a row in from each end */}
          <span aria-hidden className="absolute inset-y-[12.5%] left-[17.5px] w-px bg-light-text/30 xl:left-[19.5px]" />
          <GoalStack
            render={(g) => (
              <ol className="grid h-full auto-rows-fr">
                {auditGoals[g].path.map((step, i) => (
                  <li key={step.text} className={cn("relative", glassRow, "py-2.5 xl:py-3")}>
                    <span aria-hidden className={cn(dot, "bg-white")} />
                    {/* One line, so the rows stay equal; the full address is on the first card */}
                    <span className="min-w-0 flex-1 truncate font-medium">
                      <Filled text={step.text} goal={g} />
                    </span>
                    <span className={cn("shrink-0", glassMuted, s.ask)} style={at(i)}>
                      {step.question}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          />
          <span
            aria-hidden
            className={cn("pointer-events-none absolute inset-x-0 bottom-0 flex h-1/4 items-center px-3 xl:px-3.5", s.walk4)}
          >
            <span className={cn(dot, "bg-accent")} />
          </span>
        </div>
      </div>
    </Glass>
  );
}

/** A made-up question to an AI, typed and sent, and the made-up answer it gives. */
export function AskedAbout() {
  const { panel, run } = usePanelPlay(PANEL_MS.ai);
  return (
    <Glass className="w-full p-1.5">
      <div {...panel}>
        <div key={run} className={cn(s.typed, s.answer)}>
          <p className={cn(glassRow, "justify-between py-2.5 !pr-2.5 font-medium", glassSolid)}>
            <span className="sr-only">
              {c.ai.exampleLabel} {c.ai.question}
            </span>
            <span aria-hidden>
              {[...c.ai.question].map((letter, i) => (
                <span key={i} className={s.letter} style={at(i)}>
                  {letter}
                </span>
              ))}
            </span>
            <span
              aria-hidden
              className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-btn bg-accent text-accent-ink", s.send)}
            >
              <Icon d={ICONS.send} className="h-4 w-4" />
            </span>
          </p>
          <div className={cn(glassRow, "!items-start py-3 xl:py-3.5")}>
            {/* As tall as a line of the answer, so the mark sits on its first line */}
            <span aria-hidden className={cn("flex h-[1lh] shrink-0 items-center", s.mark)}>
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
                <path d={CHATGPT} />
              </svg>
            </span>
            <p className="relative">
              <span aria-hidden className="absolute left-0 top-0 flex h-[1lh] items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={cn("h-1.5 w-1.5 rounded-full bg-light-text", s.dot)} style={at(i)} />
                ))}
              </span>
              {keepLastPlain(c.ai.answer).split(" ").map((word, i) => (
                <span key={i} className={s.word} style={at(i)}>
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </Glass>
  );
}

/** What a page has to load, all at once. The images are the ones that keep you waiting. */
export function Loading() {
  const { panel, run } = usePanelPlay(PANEL_MS.loading);
  return (
    <Glass className="w-full p-4 xl:p-5">
      <div {...panel}>
        <p className="text-center font-medium">{c.speed.label}</p>
        <ul key={run} className="mt-3.5 grid gap-1.5">
          {c.speed.bars.map((b, i) => (
            <li
              key={b.label}
              className="relative isolate px-3 py-1.5 font-medium xl:py-2"
              style={{ width: `${b.width}%`, "--w": b.width } as React.CSSProperties}
            >
              <span
                aria-hidden
                className={cn("absolute inset-0 -z-10 rounded-btn", i === 0 ? cn("bg-white", s.slow) : "bg-white/50", s.bar)}
              />
              {b.label}
            </li>
          ))}
        </ul>
      </div>
    </Glass>
  );
}

/**
 * What we go through, two real checks for each subject in the list beside it,
 * ticked off from the top. The icons are that list's own.
 */
export function CoversChecklist() {
  const { panel, run } = usePanelPlay(PANEL_MS.checklist);
  return (
    <div className="type-card w-full max-w-[29rem] text-light-text md:max-xl:text-[0.875rem]">
      <Glass className="p-1.5">
        <div {...panel}>
          <p className={cn(glassRow, "py-3.5 font-medium xl:py-4", glassSolid)}>
            <Icon d={ICONS.checklist} />
            {auditCovers.checklist}
          </p>
          <ul key={run}>
            {auditCovers.items.map((item, i) => (
              <li
                key={item.title}
                className={cn(glassRow, "!items-start py-2.5 xl:py-3", i > 0 && "border-t border-light-text/10")}
              >
                {/* As tall as a check's line, so the icon sits on the first one */}
                <span className="flex h-7 shrink-0 items-center xl:h-8">
                  <Icon d={ICONS[item.icon]} />
                  <span className="sr-only">{item.title}</span>
                </span>
                <ul className="min-w-0 flex-1">
                  {item.checks.map((check, j) => (
                    <li
                      key={check}
                      className="flex min-h-7 items-center justify-between gap-3 leading-snug xl:min-h-8"
                      style={at(i * item.checks.length + j)}
                    >
                      {check}
                      {/* The page's check, over the empty circle it fills */}
                      <span aria-hidden className="relative h-5 w-5 shrink-0 rounded-full border border-light-text/35">
                        <span
                          className={cn(
                            "absolute -inset-px flex items-center justify-center rounded-full bg-accent text-accent-ink",
                            s.tick,
                          )}
                        >
                          <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-current" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 13l4 4 10-10" pathLength={1} className={s.stroke} />
                          </svg>
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Glass>
    </div>
  );
}

/** simple-icons: openai. */
export const CHATGPT =
  "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";
