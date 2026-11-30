import type { Metadata } from "next";

import { ProjectRequestForm } from "@/components/forms/ProjectRequestForm";
import { founderCore } from "@/content/founder";
import { projectRequest as c } from "@/content/project-request";
import { defaultShareImages } from "@/lib/shareImage";

/**
 * /project-request: a short intake form Pavle sends by hand to people who are
 * already warm, so he can reply with a price range and a timeline without a
 * discovery call. Built from Docs/Project_Request_Handoff.md.
 *
 * FOUR PRIVACY LAYERS, as on /partner-showcase:
 *   1. the robots metadata below;
 *   2. `X-Robots-Tag: noindex, nofollow` for `/project-request` in
 *      next.config.ts;
 *   3. absence from app/sitemap.ts, which is an explicit allowlist;
 *   4. no link to `/project-request` anywhere on the site.
 *
 * Deliberately NO robots.txt Disallow, for the reason given in next.config.ts,
 * and no JSON-LD. The share image stays: the link travels by WhatsApp and
 * email, where the preview card is the first thing the person sees.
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
  // The root layout's `canonical: "/"` would declare this page a duplicate of
  // the homepage. Null clears it.
  alternates: { canonical: null },
  openGraph: {
    title: c.meta.title,
    description: c.meta.description,
    images: defaultShareImages.openGraph,
  },
  twitter: {
    title: c.meta.title,
    description: c.meta.description,
    images: defaultShareImages.twitter,
  },
};

/**
 * The whole screen is the form (owner, 27 Nov 2026, after averlo.co/booking):
 * a header with the wordmark and the count, one question at a time in a
 * single column, and Back and Continue fixed at the foot of the screen. The
 * intro (heading, lead, Pavle's byline) is the flow's first screen.
 */
export default function ProjectRequestPage() {
  // The success screen's two contact links, from the founder content.
  const link = (label: string) => founderCore.links.find((l) => l.label === label)?.href ?? "";
  const contact = { email: link("Email"), whatsapp: link("WhatsApp") };

  return <ProjectRequestForm contact={contact} founderImage={founderCore.image} />;
}
