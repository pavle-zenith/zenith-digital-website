import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const googleSearchConsole: GlossaryTerm = {
  slug: "google-search-console",
  publish: true,
  term: "Google Search Console",
  alsoCalled: ["Search Console", "GSC", "Google Webmaster Tools"],
  category: "seo-aeo",
  topics: ["found", "running"],
  updated: "2026-12-11",
  seo: {
    title: "What is Google Search Console? The free tool every site needs",
    description:
      "Google Search Console is Google's free tool for monitoring how your site appears in search: which searches show it, which pages are indexed, and what's broken.",
  },
  short:
    "Google Search Console is a free tool from Google that shows how your website performs in Google Search. It reports which searches your pages appear for, how often people click, which pages are indexed and which have problems. You don't need it to appear in Google, but it's how you find out why a page isn't showing up.",
  summary: "Google's free tool for seeing how your site appears in search, and what's broken.",
  whyItMatters: [
    "It's the only place Google tells you directly how it sees your site: the searches you're shown for, the pages it has indexed and the ones it has dropped, and errors you'd never spot by browsing.",
    "For a business owner it answers the questions that matter before spending money on SEO: are people finding us, for what, and is anything stopping them?",
  ],
  howWeHandle: [
    "Every site we launch is verified in Search Console under the client's own Google account, with the sitemap submitted.",
    "We use it to plan content: searches where a page is shown often but rarely clicked are the first ones worth improving.",
    "After a migration we check it weekly for new errors until the old URLs have settled.",
  ],
  mistakes: [
    "Having Search Console set up only under an old agency's account, so nobody at the business can see the data.",
    "Ignoring the pages report, where indexing problems show up long before traffic drops.",
    "Judging a page by position alone. A page shown thousands of times with almost no clicks usually needs a better title, not more content.",
  ],
  faq: [
    {
      q: "Is Google Search Console free?",
      a: "Yes. Google Search Console is a free service from Google. You need a Google account and to verify that you own or manage the site.",
    },
    {
      q: "Do I need Google Search Console to appear in Google?",
      a: "No. Google says you don't have to sign up for Search Console to be included in its results. It shows you how your site performs and what's stopping pages appearing.",
    },
    {
      q: "What's the difference between Google Search Console and Google Analytics?",
      a: "Search Console shows what happens in Google Search before someone visits: searches, impressions, clicks and indexing. Analytics shows what visitors do once they're on your site.",
    },
  ],
  related: ["google-indexing", "xml-sitemap", "core-web-vitals", "404-error"],
  audit: {
    heading: "Never looked at your Search Console?",
    paragraph:
      "We'll review your site by hand and show you on video what Google sees, and what to fix first.",
  },
  next: [
    {
      label: "Why isn't your Wix website showing on Google?",
      href: "/blog/wix-website-not-showing-on-google",
      desc: "Using Search Console to find out why a site isn't appearing.",
    },
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Turning Search Console data into more enquiries.",
    },
  ],
  sources: [
    {
      label: "Search Console Help: About Search Console",
      href: "https://support.google.com/webmasters/answer/9128668",
      note: "Free service to monitor, maintain and troubleshoot presence in Google Search; not required to be included in results",
      checked: "2026-12-11",
    },
  ],
};
