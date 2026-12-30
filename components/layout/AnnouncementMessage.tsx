"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { ResolvedAnnouncement } from "@/lib/announcement";

/** The bar's line: this page's own if it has one, or the site's. The path is known on the server too, so it's in the HTML. */
export function AnnouncementMessage({
  message,
  pages,
}: {
  message: ResolvedAnnouncement;
  pages: Record<string, ResolvedAnnouncement>;
}) {
  const { desktop, phone, href } = pages[usePathname()] ?? message;
  return (
    <Link href={href} className="group inline-flex h-9 min-w-0 items-center gap-2.5 text-[0.8125rem] font-medium">
      <span aria-hidden className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inset-0 rounded-full bg-white opacity-70 motion-safe:animate-ping motion-safe:[animation-duration:1.8s]" />
        <span className="relative h-2 w-2 rounded-full bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.65)]" />
      </span>
      {/* leading-5, not leading-none: `truncate` clips to the line box,
          and a 1.0 line box cut off the descenders. */}
      <span className="truncate leading-5 sm:hidden">{phone}</span>
      <span className="hidden truncate leading-5 sm:inline">{desktop}</span>
      <span aria-hidden className="btn-arrow -ml-1 shrink-0 leading-5">
        &rarr;
      </span>
    </Link>
  );
}
