import type { Metadata } from "next";

import { AuditDetailsForm } from "@/components/sections/free-audit/AuditDetailsForm";
import { auditDetails as c } from "@/content/free-website-audit";

/**
 * Step 2 of the free audit: email, goal, optional details. Kept out of
 * search the /project-request way: this robots metadata, the
 * `X-Robots-Tag` header in next.config.ts, and absence from the sitemap.
 * No robots.txt Disallow (next.config.ts says why).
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
  // The root layout's canonical would point this at the homepage.
  alternates: { canonical: null },
};

export default function AuditDetailsPage() {
  return <AuditDetailsForm />;
}
