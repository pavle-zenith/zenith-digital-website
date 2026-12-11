import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const wixAppMarket: GlossaryTerm = {
  slug: "wix-app-market",
  publish: true,
  term: "Wix App Market",
  alsoCalled: ["Wix apps", "Third-party Wix apps"],
  category: "wix",
  topics: ["platform", "running"],
  updated: "2026-12-11",
  seo: {
    title: "What is the Wix App Market? Adding features to a Wix site",
    description:
      "The Wix App Market lists over 800 apps, from Wix Stores to third-party tools, that add features to a Wix site. Free and paid apps, and when an app is the wrong answer.",
  },
  short:
    "The Wix App Market is Wix's store of add-ons that bring extra features to a Wix site. It lists over 800 apps, some made by Wix, such as Wix Stores and Wix Blog, and many by third parties. Most are free to install; others have premium versions or need a paid upgrade.",
  summary: "Wix's store of over 800 add-ons, from Wix's own apps to third-party tools.",
  whyItMatters: [
    "Apps are the quickest way to add a feature to a Wix site: reviews, forms, chat, booking tools. They're also how a site quietly fills up with monthly subscriptions and scripts that nobody remembers installing.",
    "Every app you add is another company's code on your site, another bill and another thing that can change without you. Choosing them deliberately keeps the site fast and the costs predictable.",
  ],
  howWeHandle: [
    "We check whether Wix itself, the CMS or a few lines of Velo can do the job before adding a paid app.",
    "When an app is the right answer, we pick one that's maintained and reviewed, and note its monthly cost in the handover.",
    "On site audits we list every installed app, what it does and what it costs, so you can remove the ones you don't use.",
  ],
  mistakes: [
    "Installing several apps that do overlapping jobs, each with its own subscription.",
    "Removing an app from a page but not from the site, so you keep paying for it.",
    "Choosing an app for one feature when Wix's built-in tools or Velo already cover it.",
  ],
  faq: [
    {
      q: "Are Wix App Market apps free?",
      a: "Most Wix App Market apps are free to use, according to Wix. Some have both free and premium versions, and others need a premium upgrade.",
    },
    {
      q: "Who makes the apps in the Wix App Market?",
      a: "Both Wix and outside developers. Wix makes apps such as Wix Stores and Wix Blog, and many others come from third-party companies.",
    },
    {
      q: "Can I use Velo instead of a Wix App Market app?",
      a: "Often, yes. Velo lets you add custom code to a Wix site, which can replace a paid app for a single feature you'd otherwise pay for monthly.",
    },
  ],
  related: ["velo", "wix-premium-plans", "wix-studio", "website-maintenance"],
  audit: {
    heading: "Paying for apps you don't use?",
    paragraph:
      "We'll review your Wix site by hand and show you on video which apps earn their place and which don't.",
  },
  next: [
    {
      label: "Wix Studio development",
      href: "/services/wix-studio-development",
      desc: "Custom features in code instead of another monthly app.",
    },
    {
      label: "Wix Studio pricing",
      href: "/blog/wix-studio-pricing",
      desc: "What a Wix Studio site really costs per month.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: About the Wix App Market",
      href: "https://support.wix.com/en/article/about-the-wix-app-market",
      note: "Over 800 apps; apps by Wix and third parties; most free, some premium",
      checked: "2026-12-11",
    },
  ],
};
