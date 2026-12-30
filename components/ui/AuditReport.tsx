import { Glass, glassMuted, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { cn } from "@/lib/utils";

type Report = {
  label: string;
  score: string;
  scoreLabel: string;
  delta: string;
  findings: { text: string; severity: string }[];
};

/**
 * Severity dots. The -ink variants, not the base feedback colours: these are
 * meaningful graphics on a white card, and the base values (#e5484d 3.91:1,
 * #f5a623 2.03:1, #35c88c 2.14:1) do not all clear the 3:1 floor. The -ink
 * tokens exist for exactly this case.
 */
const SEVERITY: Record<string, string> = {
  high: "bg-negative-ink",
  med: "bg-warning-ink",
  low: "bg-positive-ink",
};

/**
 * The same report as one frosted panel over a photo, after the panels on the
 * free audit page: the score is the solid part, the findings sit on the glass.
 */
export function GlassAuditReport({ report }: { report: Report }) {
  const label = "font-mono text-label uppercase track-label";
  return (
    <Glass rim className="type-card w-full max-w-md p-1.5 text-light-text">
      <div className={cn("flex flex-wrap items-center justify-between gap-x-4 gap-y-3 p-4 sm:p-5", glassSolid)}>
        <div>
          <p className={cn(label, "text-light-muted")}>{report.label}</p>
          <p className="mt-3 font-display text-display font-medium leading-none tracking-tight">
            {report.score}
            <span className="text-h3 text-light-muted">/100</span>
          </p>
          <p className="mt-2 text-body text-light-muted">{keepLast(report.scoreLabel)}</p>
        </div>
        <span className={cn(label, "whitespace-nowrap rounded-btn bg-negative-ink/10 px-2.5 py-1 text-negative-ink")}>
          {report.delta}
        </span>
      </div>
      <div className="px-4 pb-1.5 pt-5 sm:px-5">
        <p className={cn(label, glassMuted)}>Top findings</p>
        <ul className="mt-2">
          {report.findings.map((f, i) => (
            <li
              key={f.text}
              className={cn("flex items-center gap-3 py-3 text-body leading-snug", i > 0 && "border-t border-light-text/10")}
            >
              <span aria-hidden className={cn("h-2 w-2 shrink-0 rounded-full", SEVERITY[f.severity])} />
              {keepLast(f.text)}
            </li>
          ))}
        </ul>
      </div>
    </Glass>
  );
}

/**
 * Mock audit-report card: score card + top-findings list with severity dots.
 * Light-styled surfaces, so it reads as a white card on dark sections too.
 * Shared between the homepage Audit section and /free-website-audit.
 */
export function AuditReport({ report }: { report: Report }) {
  return (
    <div className="w-full max-w-md">
      {/* Score card — the head stacks on phones: side by side there isn't room
          for the score block and the issues pill, and both wrap mid-phrase. */}
      <div className="type-card flex flex-col items-start gap-4 rounded-[8px] border border-light-border bg-light-bg p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="font-mono text-label uppercase track-label text-light-muted">
            {report.label}
          </p>
          <p className="mt-3 font-display text-display font-medium leading-none tracking-tight text-light-text">
            {report.score}
            <span className="text-h3 text-light-muted">/100</span>
          </p>
          <p className="mt-2 text-body text-light-muted">{keepLast(report.scoreLabel)}</p>
        </div>
        <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-negative-ink/10 px-3 py-1 font-mono text-label uppercase track-label text-negative-ink">
          {report.delta}
        </span>
      </div>

      {/* Findings list */}
      <div className="type-card mt-3 rounded-[8px] border border-light-border bg-light-bg p-6">
        <p className="mb-4 font-mono text-label uppercase track-label text-light-muted">
          Top findings
        </p>
        <ul className="flex flex-col gap-4">
          {report.findings.map((f) => (
            <li key={f.text} className="flex items-start gap-3">
              <span
                className={cn(
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                  SEVERITY[f.severity],
                )}
              />
              <span className="text-body text-light-text">{keepLast(f.text)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
