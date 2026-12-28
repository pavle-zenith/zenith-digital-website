"use client";

import Image from "next/image";

import { cn, servesRaw } from "@/lib/utils";

export type ReelItem = { client: string; image: string };

/** Time each picture takes to pass: about 60px/s on desktop, 37px/s on a phone. */
const SECONDS_PER_SHOT = 7;

/**
 * Rows of project screenshots drifting past on their own, edge to edge of the
 * frame, every other row the opposite way. Each row renders its set twice so
 * the -50% marquee loops without a seam; the second copy is hidden from
 * assistive tech. The loop's length follows the number of pictures, so adding
 * projects makes a row longer, never faster.
 *
 * Moving content needs a way to stop it (WCAG 2.2.2): put a ReelButton beside
 * it. The pointer holds it still too, and with reduced motion it never moves.
 */
export function ProjectReel({
  rows,
  paused,
  label,
  siteAlt = (client) => `${client} website`,
  className,
}: {
  rows: ReelItem[][];
  paused: boolean;
  label: string;
  siteAlt?: (client: string) => string;
  className?: string;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      className={cn("group frame-bleed flex flex-col gap-4 overflow-hidden", className)}
    >
      {rows.map((row, r) => (
        <ul
          key={r}
          className={cn(
            "flex w-max gap-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
            r % 2 === 0 ? "animate-marquee-slow" : "animate-marquee-slow-reverse",
          )}
          style={{
            animationDuration: `${row.length * SECONDS_PER_SHOT}s`,
            ...(paused ? { animationPlayState: "paused" } : null),
          }}
        >
          {[...row, ...row].map((item, i) => {
            const copy = i >= row.length;
            return (
              <li
                key={`${item.image}-${i}`}
                aria-hidden={copy || undefined}
                className="relative aspect-[4/3] w-[240px] shrink-0 overflow-hidden rounded-[6px] border border-light-border bg-light-surface sm:w-[320px] lg:w-[400px]"
              >
                <Image
                  src={item.image}
                  unoptimized={servesRaw(item.image)}
                  alt={copy ? "" : siteAlt(item.client)}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 320px, 240px"
                  className="object-cover"
                />
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}

/** Stops and starts a reel. */
export function ReelButton({
  paused,
  onClick,
  labels,
}: {
  paused: boolean;
  onClick: () => void;
  labels: { play: string; pause: string };
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={paused ? labels.play : labels.pause}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-light-border bg-light-bg text-light-text transition hover:bg-light-surface"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {paused ? (
          // lucide:play
          <path d="M6 3v18l15-9z" />
        ) : (
          // lucide:pause
          <>
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </>
        )}
      </svg>
    </button>
  );
}
