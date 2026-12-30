import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import { inter, saansMono, sfPro } from "./fonts";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/analytics/Analytics";
import { VercelAnalytics } from "@/components/analytics/VercelAnalytics";
import { currencyScript } from "@/lib/currency";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Sitewide metadata. Page files override `title`/`description`/`alternates`;
 * everything below is inherited unless a page sets it explicitly.
 *
 * Images come from the App Router file conventions in this folder, so there is
 * no `images` array here to drift out of sync:
 *   app/opengraph-image.jpg (+ .alt.txt)  → og:image
 *   app/twitter-image.jpg   (+ .alt.txt)  → twitter:image
 *   app/icon.png, app/apple-icon.png, app/favicon.ico → icons
 * Case-study pages override og:image with their own hero shot.
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://www.thezenithdigital.com"),
  title: "Wix Studio Web Design Agency | Zenith Digital",
  description:
    "Zenith Digital is a Wix Studio web design agency and Wix Legend Partner, serving the UK, EU, and US from Belgrade. 100+ websites shipped, from €750.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Zenith Digital",
    locale: "en_GB",
    url: "/",
    title: "Wix Studio Web Design Agency | Zenith Digital",
    description:
      "Wix Studio web design, migrations, and SEO from a Wix Legend Partner. 100+ websites shipped for businesses across the UK, EU, and US.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wix Studio Web Design Agency | Zenith Digital",
    description:
      "Wix Studio web design, migrations, and SEO from a Wix Legend Partner. 100+ websites shipped for businesses across the UK, EU, and US.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/**
 * The document shell only. The page chrome (nav, <main>, footer) belongs to
 * the next layout down: app/(site)/layout.tsx for every public route, and
 * app/partner-showcase/layout.tsx for the one route that must not carry the
 * site's navigation. app/not-found.tsx adds the site chrome itself, because an
 * unmatched URL renders under this layout alone.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sfPro.variable} ${saansMono.variable} ${inter.variable}`}
      // The line below sets data-currency before React starts.
      suppressHydrationWarning
    >
      <head>
        {/* The visitor's currency, before anything is drawn (lib/currency.ts). */}
        <script id="currency" dangerouslySetInnerHTML={{ __html: currencyScript }} />
        {/* Google Consent Mode v2 defaults. A plain inline script in <head>,
            not next/script: it has to execute synchronously in document order,
            before the GA tag mounts in the body below. Until the visitor
            accepts, GA sends cookieless pings and stores nothing. Ad storage
            stays denied outright, since the site runs no ad products. */}
        <script
          id="consent-defaults"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});`,
          }}
        />
      </head>

      <body>
        {/* Sitewide entity graph — one Organization and one WebSite node for
            the whole site, so page-level schema only adds what's page-specific. */}
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        {/* Skip link — first focusable element in the document, so a keyboard
            user can clear the sticky header and its mega-menu in one press.
            tone-dark because the pill's own ground is the near-black accent:
            the default accent-coloured focus ring would be invisible on it. */}
        <a
          href="#main"
          className="tone-dark sr-only rounded-[6px] font-medium focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-body focus:text-accent-ink"
        >
          Skip to content
        </a>
        {children}
        {/* Consent banner + route-change page views. */}
        <Analytics />
        {/* Loaded unconditionally: the Consent Mode defaults above decide what
            it may store. Absent env var means no tag at all (local/preview). */}
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
        {/* Cookieless page views for every visitor, outside the consent
            gate. Why, and which routes it skips: components/analytics/
            VercelAnalytics.tsx. */}
        <VercelAnalytics />
      </body>
    </html>
  );
}
