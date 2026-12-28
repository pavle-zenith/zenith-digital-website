import type { Metadata } from "next";

import { AuditThanks } from "@/components/sections/free-audit/AuditThanks";
import { auditThanks as c } from "@/content/free-website-audit";

/**
 * Step 3 of the free audit. Out of search the same three ways as step 2:
 * robots metadata, the `X-Robots-Tag` header, no sitemap entry.
 */
export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: null },
};

export default function AuditThankYouPage() {
  return <AuditThanks />;
}
