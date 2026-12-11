import type { GlossaryCategory, GlossaryTerm } from "./types";
import { redirect301 } from "./terms/301-redirect";
import { aeo } from "./terms/aeo";
import { editorX } from "./terms/editor-x";
import { headlessCms } from "./terms/headless-cms";
import { landingPage } from "./terms/landing-page";
import { llmsTxt } from "./terms/llms-txt";
import { schemaMarkup } from "./terms/schema-markup";
import { velo } from "./terms/velo";
import { websiteAudit } from "./terms/website-audit";
import { websiteMigration } from "./terms/website-migration";
import { whiteLabelWebDevelopment } from "./terms/white-label-web-development";
import { wixEditor } from "./terms/wix-editor";
import { wixHarmony } from "./terms/wix-harmony";
import { wixPremiumPlans } from "./terms/wix-premium-plans";
import { wixStudio } from "./terms/wix-studio";
import { wixStudioTwo } from "./terms/wix-studio-two";
import { error404 } from "./terms/404-error";
import { aiOverviews } from "./terms/ai-overviews";
import { canonicalTag } from "./terms/canonical-tag";
import { conversionRateOptimization } from "./terms/conversion-rate-optimization";
import { coreWebVitals } from "./terms/core-web-vitals";
import { domainTransfer } from "./terms/domain-transfer";
import { googleBusinessProfile } from "./terms/google-business-profile";
import { googleIndexing } from "./terms/google-indexing";
import { googleSearchConsole } from "./terms/google-search-console";
import { responsiveDesign } from "./terms/responsive-design";
import { websiteMaintenance } from "./terms/website-maintenance";
import { wixAppMarket } from "./terms/wix-app-market";
import { wixCms } from "./terms/wix-cms";
import { wixHeadless } from "./terms/wix-headless";
import { wixMultilingual } from "./terms/wix-multilingual";
import { xmlSitemap } from "./terms/xml-sitemap";

export type * from "./types";

/**
 * Every glossary entry, in no particular order: the hub sorts A to Z.
 * Add a term here and it appears on /glossary once `publish` is true.
 */
export const allTerms: GlossaryTerm[] = [
  // Launch set (16).
  wixStudio,
  wixHarmony,
  editorX,
  redirect301,
  wixEditor,
  wixStudioTwo,
  wixPremiumPlans,
  velo,
  websiteMigration,
  websiteAudit,
  whiteLabelWebDevelopment,
  aeo,
  llmsTxt,
  schemaMarkup,
  headlessCms,
  landingPage,
  // Second batch (16), 11 Dec 2026.
  error404,
  aiOverviews,
  canonicalTag,
  conversionRateOptimization,
  coreWebVitals,
  domainTransfer,
  googleBusinessProfile,
  googleIndexing,
  googleSearchConsole,
  responsiveDesign,
  websiteMaintenance,
  wixAppMarket,
  wixCms,
  wixHeadless,
  wixMultilingual,
  xmlSitemap,
];

/** Today in UTC as YYYY-MM-DD, fixed when the site is built. */
const today = new Date().toISOString().slice(0, 10);

/** Live: approved by the owner, and its release date (if any) has come. */
export function isReleased(term: GlossaryTerm): boolean {
  return term.publish && (!term.releaseDate || term.releaseDate <= today);
}

export const publishedTerms = allTerms.filter(isReleased);

/** Approved but waiting for their date: what the next rebuilds will release. */
export const scheduledTerms = allTerms.filter((t) => t.publish && !isReleased(t));

export function getTerm(slug: string): GlossaryTerm | undefined {
  return publishedTerms.find((t) => t.slug === slug);
}

/** The hub itself. Off until at least the first entries are signed off. */
export const glossaryLive = true;

/**
 * The hub's filter. Adding a category? Add its key to the /glossary rewrite in
 * next.config.ts too, or its filter link shows the full list.
 */
export const glossaryCategories: Record<GlossaryCategory, string> = {
  wix: "Wix and Wix Studio",
  migration: "Moving a website",
  "seo-aeo": "SEO and AI search",
  build: "Building a website",
};

/** Hub copy. */
export const glossaryHub = {
  seo: {
    title: "Website glossary: Wix, migration and SEO terms | Zenith Digital",
    description:
      "Plain definitions of the Wix, website migration, SEO and AI search terms you'll meet when you build or move a site, and how Zenith Digital handles each one.",
  },
  eyebrow: "Glossary",
  h1: "Website terms, in plain English",
  intro:
    "The words that come up when you build a website, move one or try to get it found. Each entry gives the short answer first, then why it matters, how we handle it and the mistakes we see most.",
};
