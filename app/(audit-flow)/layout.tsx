import type { Metadata } from "next";
import Link from "next/link";

import { CopyrightText } from "@/components/layout/Copyright";
import { AUDIT_PATHS, auditMeta, auditShell as c } from "@/content/free-website-audit";
import { auditShareImages } from "@/lib/shareImage";

/** Someone who shares step 2 or 3 is sharing the audit, so its preview leads back to step 1. */
export const metadata: Metadata = {
  openGraph: { type: "website", url: AUDIT_PATHS.landing, ...auditMeta, images: auditShareImages.openGraph },
  twitter: { card: "summary_large_image", ...auditMeta, images: auditShareImages.twitter },
};

/**
 * Steps 2 and 3 of the free audit (/free-website-audit/details and
 * /free-website-audit/thank-you) sit outside the (site) group, the way
 * /project-request does, so the main nav can't pull anyone out of the form.
 * A route group, so the URLs are untouched. The chrome is the wordmark, one
 * way out ("Book a call instead") and a small footer, all inside the frame's
 * rails. The cookie banner and analytics come from the root layout.
 */
export default function AuditFlowLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tone-light flex min-h-dvh flex-col bg-light-bg text-light-text">
      <header className="frame relative z-10 flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-body-lg font-medium lowercase tracking-tight"
          aria-label="Zenith Digital home"
        >
          zenith digital
        </Link>
        <Link
          href={c.bookCall.href}
          className="inline-flex min-h-11 items-center font-medium underline-offset-4 transition hover:text-accent hover:underline"
        >
          {c.bookCall.label}
        </Link>
      </header>
      <main id="main" className="flex flex-1 flex-col">
        {children}
      </main>
      <footer className="frame frame-divide flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-[0.875rem] text-light-muted">
        <span>
          <CopyrightText text={c.footer} builtYear={new Date().getFullYear()} />
        </span>
        <Link href={c.privacy.href} className="underline underline-offset-4 transition hover:text-light-text">
          {c.privacy.label}
        </Link>
      </footer>
    </div>
  );
}
