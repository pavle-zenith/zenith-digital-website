/**
 * content/legal.ts — /privacy and /terms.
 *
 * DRAFTED, NOT LAWYERED (17 Aug 2026). Every statement here was written
 * against what this codebase actually does, so it is accurate rather than
 * generic: the processors listed are the ones the site really calls, the
 * retention periods match the code, and nothing claims a practice we don't
 * have. It still needs a review by someone qualified in Serbian and EU/UK data
 * law before launch.
 *
 * KEEP IN SYNC. If any of these change, this file changes with them:
 *   - a new form field                → §"What we collect"
 *   - a new third-party service       → the processors table
 *   - PostHog switched on             → processors table + analytics section
 *   - the Supabase project or region  → "Where your data is held"
 *   - the rate-limit window           → the anti-spam row (currently 1 hour,
 *                                       lib/forms.ts WINDOW_MS)
 *   - the document-view beacon, or    → §"Anonymous view counting on
 *     what a view stores                proposals and audits"
 *                                       (lib/proposalViews.ts,
 *                                       public.document_views)
 *   - the currency cookie            → §"Cookies and analytics"
 *                                       (lib/currency.ts, middleware.ts)
 *   - Vercel Web Analytics, or the    → "You view a page" row, §"Cookies and
 *     routes it skips                   analytics", Vercel row, basis and
 *                                       retention (components/analytics/
 *                                       VercelAnalytics.tsx)
 */

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalSection = { heading: string; blocks: LegalBlock[] };

export type LegalDocument = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const ENTITY =
  "MILORAD MAODUS PR RACUNARSKO PROGRAMIRANJE ZENITH DIGITAL KANJIZA";
const EMAIL = "hello@thezenithdigital.com";

export const privacyPolicy: LegalDocument = {
  title: "Privacy policy",
  updated: "30 December 2026",
  intro:
    "This policy explains what this website collects, why, and what you can do about it. It covers thezenithdigital.com and the enquiry forms on it. It is written to be read, not to be survived.",
  sections: [
    {
      heading: "Who is responsible for your data",
      blocks: [
        {
          type: "p",
          text: `Zenith Digital is the trading name of ${ENTITY}, registered in Serbia. We decide what happens to the personal data described here, which makes us the data controller for it.`,
        },
        {
          type: "p",
          text: `For anything in this policy, including any request about your own data, write to ${EMAIL} and a person will answer.`,
        },
      ],
    },
    {
      heading: "What we collect, and when",
      blocks: [
        {
          type: "p",
          text: "We collect the following, and nothing else. There is no account system, no newsletter, and no advertising or profiling on this site.",
        },
        {
          type: "table",
          head: ["When", "What", "Why"],
          rows: [
            [
              "You send the contact form",
              "Name, email, message, and optionally phone and website",
              "To answer your enquiry",
            ],
            [
              "You request a free website audit",
              "Website address, email, and an optional note",
              "To review your site and send you the audit",
            ],
            [
              "You apply to partner with us",
              "Agency name, your name, email, website, the track you want, and an optional note",
              "To assess and answer the application",
            ],
            [
              "You book a call",
              "The time you pick, your time zone, name and email, and optionally your website or what you need",
              "To book the call and prepare for it. We pass it straight to Cal.com, which keeps the booking and emails you the invite under its own policy",
            ],
            [
              "You submit any form",
              "Your IP address, held in memory for up to one hour, and the time you opened the form",
              "To rate-limit submissions and filter out spam",
            ],
            [
              "You view a page",
              "The page, the referring site, your country, your device type, browser and operating system. No cookies and no IP address",
              "Anonymous page view counts, so we know which pages get read",
            ],
            [
              "You accept analytics cookies",
              "Pages viewed, approximate location, device and browser, referring site",
              "To see which pages earn their place",
            ],
            [
              "You view a proposal or an audit we sent you",
              "Which document, the time, your country and your device type. No cookies, no IP address and no identifier",
              "Anonymous view counting, so we know the document was opened",
            ],
            [
              "Any visit",
              "Standard server logs, including IP address, kept by our host",
              "Security and keeping the site running",
            ],
          ],
        },
      ],
    },
    {
      heading: "Cookies and analytics",
      blocks: [
        {
          type: "p",
          text: "This site sets no analytics cookies until you accept them. Google Analytics loads with consent defaulted to denied, which means it sends anonymous, cookieless signals only. If you accept, it sets its usual cookies. If you decline, it never does.",
        },
        {
          type: "p",
          text: "One count runs whatever you answer, because it uses no cookies. Vercel Web Analytics records each page view: the page, the referring site, your country, your device type, browser and operating system. It stores nothing in your browser and keeps no IP address. It tells repeat views on the same day apart using a hash of the request that is discarded after 24 hours, and we only ever see totals, never individual visitors. Proposal and audit pages are left out of it.",
        },
        {
          type: "p",
          text: "If you accept, we also load Microsoft Clarity, which records your session on this site: the pages you view, where you move and click, and how far you scroll. It is how we find the parts of the site people get stuck on. It never runs before you accept, and it never runs if you decline.",
        },
        {
          type: "p",
          text: "Advertising and personalisation storage stay switched off permanently, whatever you choose, because this site runs no ad products.",
        },
        {
          type: "p",
          text: "Your answer is remembered in your browser's local storage under the key zd-analytics-consent. Clearing your browser storage for this site makes the banner ask again.",
        },
        {
          type: "p",
          text: "One small cookie, zd-currency, remembers whether to show you our prices in euros, pounds or dollars. We choose it from the country your connection comes from, which our host works out. It holds the currency and nothing else, it isn't used to follow you, and it goes when you close your browser.",
        },
      ],
    },
    {
      heading: "Anonymous view counting on proposals and audits",
      blocks: [
        {
          type: "p",
          text: "When we send a business a proposal or an audit, it is a private page on this site under /proposal/ or /audit/. If that page stays open and visible for five seconds, your browser sends us one request saying which document was opened. It is the only request those pages send about your visit.",
        },
        {
          type: "p",
          text: "From that request we store which document was opened, when, the country your connection comes from and whether you are on a phone, tablet or computer. Our host works out the country; we never see or store your IP address. We store no cookies and no identifier, nothing is saved in your browser, and nothing links one view to another or to you. We also email ourselves at most one notification per document per hour.",
        },
      ],
    },
    {
      heading: "Who else touches your data",
      blocks: [
        {
          type: "p",
          text: "We use a small number of established providers. They process data on our instructions and for no purpose of their own.",
        },
        {
          type: "table",
          head: ["Provider", "What it does", "Where"],
          rows: [
            [
              "Vercel",
              "Hosts the site, keeps server logs, counts page views without cookies, and tells us the country a proposal or audit view comes from",
              "Global edge network",
            ],
            [
              "Supabase",
              "Stores form submissions and proposal and audit view records in a Postgres database",
              "Frankfurt, Germany (EU)",
            ],
            [
              "Resend",
              "Delivers notification emails to us, for forms and for proposal and audit views",
              "EU and US",
            ],
            [
              "Google Analytics",
              "Website analytics, only after you accept",
              "Google infrastructure, EU and US",
            ],
            [
              "Microsoft Clarity",
              "Session recording and heatmaps, only after you accept",
              "Microsoft infrastructure, EU and US",
            ],
            [
              "Cal.com",
              "Our calendar: shows the open times, keeps your booking, and sends the invite and reminders",
              "EU and US",
            ],
          ],
        },
        {
          type: "p",
          text: "We do not sell your data, share it with advertisers, or pass it to anyone else. Serbia sits outside the EEA and the UK, so data reaching us is transferred to a third country. Where that happens we rely on the appropriate safeguards available under the relevant law, and the volume involved is limited to the enquiry data above.",
        },
      ],
    },
    {
      heading: "Why we are allowed to hold it",
      blocks: [
        {
          type: "list",
          items: [
            "Enquiry and application data: we process it to take steps at your request before entering a contract, and because we have a legitimate interest in answering people who contact us.",
            "Analytics cookies and session recording: your consent, given through the banner and withdrawable at any time.",
            "Cookieless page view counts: our legitimate interest in knowing which pages get read. They identify no one.",
            "Server logs and rate limiting: our legitimate interest in keeping the site available and free of spam.",
            "Proposal and audit view counting: our legitimate interest in knowing whether a document we sent has been read.",
          ],
        },
      ],
    },
    {
      heading: "How long we keep it",
      blocks: [
        {
          type: "list",
          items: [
            "Enquiries, audit requests and partner applications: kept while the conversation is live, and for up to 24 months afterwards so we can pick up where we left off. Ask us to delete yours sooner and we will.",
            "Rate-limiting records: up to one hour, and they are lost whenever the site redeploys.",
            "Proposal and audit view records: kept for up to 24 months, like enquiries, then deleted.",
            "Proposal and audit view emails: kept in our inbox for up to 24 months, like enquiries. Resend keeps its own delivery log under its own schedule.",
            "Analytics: retained by Google under the retention period set on the property.",
            "Page view counts: held by Vercel as totals, under the retention period of our plan.",
            "Server logs: retained by our host under its own schedule.",
          ],
        },
      ],
    },
    {
      heading: "Your rights",
      blocks: [
        {
          type: "p",
          text: "If you are in the UK or the EU, the GDPR gives you the rights below. If you are in Serbia, the Law on Personal Data Protection gives you equivalent ones. We apply them to everyone who asks, wherever you are, because maintaining two standards is not worth anyone's time.",
        },
        {
          type: "list",
          items: [
            "Ask what we hold about you, and get a copy.",
            "Have anything wrong corrected.",
            "Have it deleted.",
            "Object to processing, or ask us to restrict it.",
            "Receive your data in a portable format.",
            "Withdraw consent for analytics at any time, without affecting anything processed before.",
          ],
        },
        {
          type: "p",
          text: `Email ${EMAIL} and we will action it within 30 days. If you think we have handled your data badly, you can complain to your national data protection authority, or in Serbia to the Commissioner for Information of Public Importance and Personal Data Protection.`,
        },
      ],
    },
    {
      heading: "Children",
      blocks: [
        {
          type: "p",
          text: "This site sells business services and is not intended for children. We do not knowingly collect data from anyone under 16.",
        },
      ],
    },
    {
      heading: "Changes",
      blocks: [
        {
          type: "p",
          text: "If this policy changes, the date at the top changes with it. Material changes to how we use existing data will be told to anyone affected directly, not buried here.",
        },
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  title: "Terms of service",
  updated: "29 December 2026",
  intro:
    "These terms cover using this website. Client projects are governed by the written proposal you sign, which takes precedence over anything here.",
  sections: [
    {
      heading: "Who you are dealing with",
      blocks: [
        {
          type: "p",
          text: `Zenith Digital is the trading name of ${ENTITY}, registered in Serbia. In these terms, "we" and "us" mean that company, and "you" means anyone using this website.`,
        },
      ],
    },
    {
      heading: "Using this site",
      blocks: [
        {
          type: "p",
          text: "You may read, print and share this site freely. You may not scrape it at a volume that degrades it for other people, attempt to break into any part of it, or copy its design or written content to pass off as your own.",
        },
        {
          type: "p",
          text: "Automated agents and AI crawlers are welcome to read and cite this site. That is a deliberate choice and our robots.txt says so.",
        },
      ],
    },
    {
      heading: "What the content on this site is, and is not",
      blocks: [
        {
          type: "p",
          text: "Everything here is provided for information. Prices are starting points, timelines are typical rather than promised, and nothing on this site is an offer capable of acceptance. A binding engagement starts when we both sign a proposal.",
        },
        {
          type: "p",
          text: "The results shown in the case studies are real and belong to the named clients. They describe what happened for those businesses, in their markets, at that time. They are not a prediction or a guarantee of what will happen for you. Any figure on this site that we could not trace to a named client was cut rather than estimated.",
        },
      ],
    },
    {
      heading: "Intellectual property",
      blocks: [
        {
          type: "p",
          text: "The design, code, text and images on this site belong to us, except for client logos, client site screenshots and client testimonials, which belong to those clients and appear with their permission.",
        },
        {
          type: "p",
          text: "Work we produce for a client transfers to that client on full payment, as set out in their proposal. Unless we agree otherwise in writing, we keep the right to show that work publicly as a portfolio piece.",
        },
      ],
    },
    {
      heading: "Projects, quotes and payment",
      blocks: [
        {
          type: "p",
          text: "Every project is quoted individually with a fixed price and a fixed timeline before work starts. Scope, payment schedule, revision rounds, support window and everything else commercial live in that proposal, not on this page.",
        },
        {
          type: "p",
          text: "Timelines assume you come back to us on feedback within the windows the proposal sets. Where a project runs late because feedback did not arrive, the delivery date moves by the same amount.",
        },
      ],
    },
    {
      // Owner's wording, 29 Dec 2026.
      heading: "The Search Ascent",
      blocks: [
        {
          type: "p",
          text: "The Search Ascent is billed monthly, with a minimum term of 6 months. The website included in it becomes yours after month 6, once those payments are made. If you end it before month 6, the remaining months of the minimum term are due. After month 6 it continues month to month until either of us ends it with 30 days' notice.",
        },
        {
          type: "p",
          // The guarantee's numbers are pageOneGuarantee in content/packages.ts: keep them the same.
          text: "The Search Ascent comes with a guarantee. In the first month we agree 10 searches with you in writing, all of them searches that keyword data shows people make. After month 6 we check them on Google in the country we agreed on. If fewer than 3 are on the first page of the unpaid results, you pay no monthly fee from month 7, and we carry on with the monthly work until 3 of them are. The fee then starts again from the next month. You can still end it with 30 days' notice at any time after month 6. The guarantee applies when the first 6 monthly payments are made, and when you gave us what we needed and let us publish the work we planned. Time lost waiting for either is added before we check. It covers the monthly fee and does not include refunds of earlier payments or ad spend.",
        },
        {
          type: "p",
          text: "If you keep the website you have and take only the monthly work, it is billed monthly with a minimum term of 3 months. If you end it sooner, the remaining months of the minimum term are due. After month 3 it continues month to month until either of us ends it with 30 days' notice.",
        },
      ],
    },
    {
      // Owner's guarantee, 30 Dec 2026. Its numbers are weekGuarantee in content/packages.ts.
      heading: "Website in a week",
      blocks: [
        {
          type: "p",
          text: "Website in a week costs €750, paid upfront, for a website of up to 5 pages. We write the pages from the form you fill in. The 7 days start on the Monday we agree on, once you have paid and we have your completed form, your logo and photos, and access to your domain if you want the website on it.",
        },
        {
          type: "p",
          text: "If your website isn't live by the end of the 7 days, we refund the full €750 within 14 days and still finish the website, which stays yours. The clock stops while we wait for something from you, such as feedback, approval or a login, and while something outside our control holds us up, such as an outage at a hosting or domain provider. If the website is ready and you ask us to wait, or your domain isn't connected yet, it counts as live once it's ready on a temporary address. Work beyond the 5 pages, or added after the week starts, isn't covered.",
        },
      ],
    },
    {
      heading: "Third-party platforms",
      blocks: [
        {
          type: "p",
          text: "We build on platforms we do not control, including Wix Studio, Vercel and various hosting and analytics providers. Your use of those platforms is governed by their terms, and their availability and pricing are theirs to set. We will tell you plainly when a platform's limits affect what you asked for.",
        },
        {
          type: "p",
          text: "This site links to other sites. We are not responsible for what is on them.",
        },
      ],
    },
    {
      heading: "Liability",
      blocks: [
        {
          type: "p",
          text: "This website is provided as it is. We do not warrant that it will be uninterrupted or error-free, and we are not liable for any loss arising from relying on information published here.",
        },
        {
          type: "p",
          text: "For client work, our liability is limited to the fees paid for the project in question, and we are not liable for indirect or consequential losses such as lost profit or lost data. Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot lawfully be limited.",
        },
      ],
    },
    {
      heading: "Changes",
      blocks: [
        {
          type: "p",
          text: "We may update these terms. The date at the top shows when they last changed, and the version live at the time you use the site is the one that applies.",
        },
      ],
    },
    {
      heading: "Law and disputes",
      blocks: [
        {
          type: "p",
          text: "These terms are governed by the law of the Republic of Serbia, and the courts of Serbia have jurisdiction over any dispute about them. If you are a consumer in the UK or the EU, this does not remove protections you have under the law of the country you live in.",
        },
        {
          type: "p",
          text: `Before anything reaches a court, email ${EMAIL}. Most things resolve in a conversation.`,
        },
      ],
    },
  ],
};
