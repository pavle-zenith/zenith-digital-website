import { auditDemo } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";
import css from "./demo.module.css";

/** Pavle's cursor. With nothing left to point at (the verdict), it fades in place. */
export function Cursor({ at, shown }: { at: { x: number; y: number }; shown: boolean }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute left-0 top-0 z-20 flex items-start", css.cursor)}
      style={{ transform: `translate(${Math.round(at.x)}px, ${Math.round(at.y)}px)`, opacity: shown ? 1 : 0 }}
    >
      <svg viewBox="0 0 20 22" className="h-[22px] w-5 fill-accent stroke-white">
        <path d="M2 1l16 8.6-7 2L7.3 19z" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="-ml-0.5 mt-4 rounded-btn bg-accent px-2 py-0.5 text-label font-medium tracking-normal text-accent-ink">
        {auditDemo.cursor}
      </span>
    </div>
  );
}
