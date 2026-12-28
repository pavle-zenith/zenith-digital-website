import type { CtaLink, Metric, TransformationSection } from "@/lib/types";
import type { IndustrySlug } from "./case-studies";

import { attribution, testimonial } from "./testimonials-data";
import { COST_CALCULATOR_PATH } from "./tools/status";
import { transformationPlacements } from "./transformations";
import { customWebsitesLive, customWebsitesPath } from "./service-pages/status";

/**
 * Homepage content. Single source of truth for all section copy + asset paths.
 * Copy is drafted from the live Zenith site, re-pointed at the real ICP
 * (businesses that outgrow templates), per the homepage brief. Real figures only.
 */

export const BOOK_CALL: CtaLink = {
  label: "Book a call",
  href: "/book-a-call",
  variant: "primary",
};
export const AUDIT: CtaLink = {
  label: "Free website audit",
  href: "/free-website-audit",
  variant: "secondary",
};

// 1. Hero
export const hero = {
  // The linked half of the hero pill. "Wix Studio" is already in the h1 beside it.
  badgeLabel: "Legend Partner",
  /**
   * The badge links out to the Wix Partner directory. It is the site's most
   * important credential and was previously an unlinked image, so the one
   * claim PRODUCT.md calls checkable was the one a visitor could not check.
   * Same URL as founderCore.links, which also feeds Organization sameAs.
   */
  badgeHref: "https://www.wix.com/studio/community/partners/zenith-digital",
  /**
   * The page's only <h1>, set inside the hero pill, so the homepage's heading
   * names the service a searcher types (SEO brief, 28 Dec 2026). The
   * outcome-led headline below renders as a <p>.
   */
  // Capitalised on purpose, unlike the site's other headings (owner, 28 Dec 2026).
  h1: "Wix Studio Web Design Agency",
  // Owner, 11 Dec 2026: outcome-led hero ahead of the January growth offer.
  headline: "Stop losing clients to a website that doesn't sell.",
  subhead:
    "Website strategy and design for businesses that want more enquiries, sales and reach. Built on Wix Studio, or custom-coded when you need more. Live in weeks, at a fixed price.",
  /**
   * The night behind the hero: a mountain on the left and one on the right, with
   * the text in the gap between them (owner, 28 Dec 2026). AI-generated, so never
   * caption it as a real place. `poster` is the video's first frame; `phone` is a
   * tall still of the same scene for phones and tablets, where there's no video.
   */
  backdrop: {
    poster: "/home/hero-two-peaks.webp",
    phone: "/home/hero-two-peaks-phone.webp",
    video: "/home/hero-two-peaks.mp4",
  },
  proof: {
    label: "100+ websites launched",
    avatars: [
      "/avatars/flynn-blackie.jpg",
      "/avatars/uros-stanimirovic.jpg",
      "/avatars/ivan-belobrajdic.jpg",
    ],
  },
  /**
   * The three Wix credentials, in the hero's proof line above the logos. Real alt
   * text rather than empty: these are the checkable claims the positioning
   * rests on, so they belong in the accessibility tree and to a crawler
   * reading the page, not just to sighted visitors.
   *
   * Sources were two white-background JPEGs and one transparent PNG; all three
   * ship as trimmed WebP with the background keyed out, so they sit on the
   * hero's backdrop without a white box behind them. `width` is each badge's
   * real width at the shared 240px height, so next/image reserves the right
   * box and nothing shifts on load.
   */
  certifications: [
    {
      src: "/certifications/wix-studio-developer.webp",
      alt: "Wix Studio Certified Developer, Expert level, 2025",
      width: 184,
    },
    {
      src: "/certifications/wix-studio-web-designer.webp",
      alt: "Wix Studio Certified Web Designer, Expert level, 2025",
      width: 183,
    },
    {
      src: "/certifications/wix-partner-legend.webp",
      alt: "Wix Partner, Legend tier",
      width: 240,
    },
  ],
  ctas: [
    BOOK_CALL,
    {
      label: "See our work",
      href: "/case-studies",
      variant: "secondary",
    } as CtaLink,
  ],
  // 2x2 highlighted case studies that flow directly out of the hero.
  // Shots come from /portfolio-blocky: browser mockups on each client's own
  // backdrop, mostly 1:1 with the window centred and wide margins, so the card's
  // 16:10 centre crop takes backdrop and never the window. Compressed to WebP
  // at q82 (12.6MB of source PNG -> 713KB across the four); the .png originals
  // are still in /public/portfolio-blocky and nothing references them.
  featured: [
    {
      client: "Bel'Istria",
      tag: "Travel",
      metric: "257% more impressions",
      image: "/portfolio-blocky/belistria.webp",
      href: "/case-studies/belistria",
    },
    {
      client: "Knode AI",
      tag: "SaaS",
      metric: "Raising a Series A",
      image: "/portfolio-blocky/knode.webp",
      href: "/case-studies/knode-ai",
    },
    {
      client: "MOD Digital",
      tag: "Agency",
      metric: "€1M+ campaign revenue",
      image: "/portfolio-blocky/mod-digital.webp",
      href: "/case-studies/mod-digital",
    },
    {
      client: "Scottish Luxury Experience",
      tag: "Travel",
      metric: "$521k in 7 months",
      // The Safari-chrome shot on the mountain-and-lake backdrop, 4:3.
      image: "/portfolio-blocky/scottish-luxury-experience.webp",
      href: "/case-studies/scottish-luxury-experience",
    },
  ],
};

// 2. Stat strip
export const stats: Metric[] = [
  { value: "100+", label: "Websites shipped since 2019" },
  { value: "3-4 wks", label: "Average launch" },
  { value: "€1M+", label: "Campaign revenue, MOD Digital" },
  { value: "5.96x", label: "Average ROAS, managed campaigns" },
];

// 3. Client logo strip
export const logos = {
  caption: "Trusted by businesses across the UK, EU, and US.",
  // Dark/blue marks that read on a white strip. LogoMarquee turns them white on
  // a dark one (the homepage hero).
  items: [
    { src: "/logos-dark/knode.png", alt: "Knode" },
    { src: "/logos-dark/techtonnik.png", alt: "Techtonnik" },
    { src: "/logos-dark/mod.png", alt: "MOD Digital" },
    { src: "/logos-dark/capacity.png", alt: "Capacity" },
    { src: "/logos-dark/genroks.png", alt: "Genroks" },
    { src: "/logos-dark/stilby.png", alt: "Stilby" },
  ],
};

// 4. Why Zenith Digital (owner brief, 11 Dec 2026; structure after Flowout's
// "Why Flowout"): one heading in two tones, then six reasons, in three tabs
// since 28 Dec 2026. The heading is split so its last clause can sit in the
// muted colour without markup in the string. The old "100% SEO & AEO retention" claim is gone on purpose: nobody
// can guarantee Google's output, so the copy promises the work (redirects,
// monitoring), not the result.
export const whyZenith = {
  eyebrow: "Why Zenith Digital",
  heading: "A team that learns your business, ships in weeks,",
  headingMuted: "and is still there after launch",
  tabsLabel: "How we work with you",
  /**
   * Three tabs, one per stage, matching the heading's three clauses (owner,
   * 28 Dec 2026): two reasons each on the right and, on the left, a mountain
   * with a small project screen that acts them out. The screens show how a
   * project runs. They are drawings, so they carry no client and no result.
   * The photos are AI-generated. No real places.
   */
  tabs: [
    {
      label: "Before we start",
      image: "/free-audit/cards/ridgeline.webp",
      imageClassName: "object-[22%_50%]",
      screen: {
        icon: "clipboard",
        title: "Your proposal",
        rows: [
          { name: "Scope", note: "Every page and feature listed", status: "Agreed", done: true },
          { name: "Price", note: "One number, in writing", status: "Fixed", done: true },
          { name: "Timeline", note: "With a launch date", status: "Agreed", done: true },
        ],
      },
      reasons: [
        {
          icon: "user",
          title: "You work with the people building it",
          body: "No account managers in between. You talk to the designer and developer doing the work, from the first call to launch day.",
        },
        {
          icon: "receipt",
          title: "A fixed price before we start",
          body: "Scope, price and timeline are agreed in writing up front, so the number you approve is the number you pay.",
        },
      ],
    },
    {
      label: "While we build",
      image: "/free-audit/cards/spindrift.webp",
      imageClassName: "object-[45%_50%]",
      screen: {
        icon: "rocket",
        title: "Launch plan",
        rows: [
          { name: "Design", note: "You see it first", status: "Approved", done: true },
          { name: "Redirects", note: "Every old URL mapped", status: "Done", done: true },
          { name: "Launch", note: "In 3 to 4 weeks", status: "Next", done: false },
        ],
      },
      reasons: [
        {
          icon: "calendar",
          title: "Live in weeks, not months",
          body: "Most sites launch in 3 to 4 weeks, with a design to approve before anything is built.",
        },
        {
          icon: "search",
          title: "Your rankings protected on every move",
          body: "Every old URL is mapped and redirected before launch, and we watch Search Console afterwards until things settle.",
        },
      ],
    },
    {
      label: "After launch",
      image: "/free-audit/cards/peak.webp",
      // Larger than its box and pulled up, so the summit clears the screen.
      imageClassName: "!-top-[14%] !h-[128%] object-[34%_50%]",
      screen: {
        icon: "handshake",
        title: "Handover",
        rows: [
          { name: "Site, domain, accounts", note: "All in your name", status: "Yours", done: true },
          { name: "Walkthrough", note: "So your team can run it", status: "Done", done: true },
          { name: "Enquiry tracking", note: "Set up on your forms", status: "Live", done: true },
        ],
      },
      reasons: [
        {
          icon: "chart",
          title: "Built to bring in enquiries",
          body: "Tracking, clear calls to action and pages written for the searches your clients make, plus AI search from day one.",
        },
        {
          icon: "lock",
          title: "You own everything",
          body: "Your site, domain and accounts sit in your name from the start, with a handover walkthrough so your team can run it.",
        },
      ],
    },
  ],
  /** The bar along the top of every project screen. */
  screenLabel: "Your project",
};

// 5. Comparison matrix — last column is the highlighted Zenith column.
/**
 * Each cell carries how good that answer is, so the table can mark itself:
 * `good` renders the verified tick, `mixed` a question mark, `bad` a cross.
 */
export type ComparisonRating = "good" | "mixed" | "bad";
export type ComparisonCell = { text: string; rating: ComparisonRating };

const good = (text: string): ComparisonCell => ({ text, rating: "good" });
const mixed = (text: string): ComparisonCell => ({ text, rating: "mixed" });
const bad = (text: string): ComparisonCell => ({ text, rating: "bad" });

export const comparison = {
  heading: "How we compare to AI websites, freelancers, and agencies",
  intro:
    "Every option gets you a website. This is what each one actually costs you over a year.",
  columns: ["", "AI websites", "Freelancers", "Agencies", "Zenith Digital"],
  // Screen-reader name for the blank top-left header cell over the row labels.
  criterionLabel: "Criterion",
  /** Cards (owner, 20 Nov 2026): one icon per option, in column order. */
  icons: ["sparkles", "user", "building", "mountain"],
  /** On our card. */
  badge: "Recommended",
  sliderLabels: { prev: "Previous option", next: "Next option" },
  rows: [
    {
      criterion: "Annual cost",
      values: [
        mixed("Cheap, until it isn't"),
        mixed("Unpredictable"),
        bad("€15k–50k+"),
        good("From €1,250, fixed"),
      ],
    },
    {
      criterion: "Time to launch",
      values: [
        mixed("Minutes, then weeks of fixing it"),
        bad("Whenever"),
        bad("2–4 months"),
        good("3–4 weeks"),
      ],
    },
    {
      criterion: "Consistent team",
      values: [
        bad("No team at all"),
        mixed("One person, no backup"),
        mixed("Rotating staff"),
        good("Same team, start to finish"),
      ],
    },
    {
      criterion: "Copywriting included",
      values: [
        bad("Generic filler"),
        bad("Rarely"),
        mixed("Extra cost"),
        good("Included"),
      ],
    },
    {
      criterion: "SEO & AEO",
      values: [
        bad("Thin, templated pages"),
        mixed("Sometimes"),
        mixed("Add-on"),
        good("Built in"),
      ],
    },
    {
      criterion: "Post-launch support",
      values: [
        bad("A chatbot"),
        mixed("Unpredictable"),
        mixed("Retainer required"),
        good("30 days free, then flexible"),
      ],
    },
    {
      criterion: "You own and can edit it",
      values: [
        bad("Locked to their platform"),
        mixed("Depends"),
        bad("Often locked in"),
        good("Yes, with a handover"),
      ],
    },
  ],
};

// 6. Services (bento grid)
export const services = {
  heading: "Builds, migrations, campaigns, and white-label production",
  intro:
    "From a first Wix Studio build to migrations, campaigns, and white-label work for agencies.",
  cta: {
    label: "All services",
    href: "/services",
    variant: "primary",
  } as CtaLink,
  // Stripe-style grid: row 1 = two wide (span 3 of 6), row 2 = three equal
  // Stripe-style grid (6 cols): three rows of two equal cards (span 3).
  // `image` is the per-service generated mockup.
  items: [
    {
      title: "Website design & development",
      href: "/services/wix-studio-website-design",
      description:
        "Fast, structured, conversion-ready sites that turn visitors into paying clients.",
      image: "/services/web-design.webp",
      span: 3,
    },
    {
      title: "Landing pages",
      href: "/services",
      description:
        "High-converting pages for campaigns, launches, and lead capture.",
      image: "/services/landing-pages.webp",
      span: 3,
    },
    {
      title: "White-label design & development",
      href: "/partnerships",
      description:
        "Unbranded builds for agencies and freelancers to resell under their own brand.",
      image: "/services/white-label.webp",
      span: 3,
    },
    {
      title: "SEO, AEO & PPC campaigns",
      href: "/services/seo-aeo-ppc",
      description:
        "Search and paid campaigns tied to your site so every euro lands somewhere built to convert.",
      image: "/services/seo-aeo.webp",
      span: 3,
    },
    {
      title: "Website migrations",
      href: "/services/website-migration",
      description:
        "Move to Wix Studio from any platform, with every URL mapped and redirected.",
      // Interactive before/after slider instead of a static mockup. Client
      // name intentionally not shown on the card.
      beforeAfter: {
        before: "/before-after/foxstays-before.jpg",
        after: "/before-after/foxstays-after.jpg",
      },
      span: 3,
    },
    {
      title: "Wix Studio development",
      href: "/services",
      description:
        "Custom code, CMS architecture, and integrations on top of Wix Studio.",
      image: "/services/wix-studio.webp",
      span: 3,
    },
  ],
};

// 6a. Featured before/after (Transformation), its own section straight after
// the services. Entries and their copy: content/transformations.ts.
export const transformation: TransformationSection = {
  slugs: transformationPlacements.home,
  heading: "Before and after",
  support: "Same business, same goals, a different website. Drag to compare.",
};

// 6b. Video testimonials (on the faint textured navy bg, white hairline frame)
// Video testimonial data now lives in content/testimonials.ts (single source
// of truth shared with /testimonials); re-exported here for existing imports.
export { videoTestimonials } from "./testimonials";

// 6a. Case studies showcase (two-panel cards: thumbnail + branded panel)
// Featured two-panel cards now live in content/case-studies.ts (single
// source of truth); re-exported here for existing imports.
export { caseStudies } from "./case-studies";

// 6b. Full-bleed image CTA band between the case studies and the cross-industry
// logo grid (Stripe Sessions banner style: photo background, headline top-left,
// white button below, wordmark bottom-right).
export const caseStudiesCta = {
  heading: ["The websites behind", "100+ business wins"],
  paragraph:
    "Browse the full portfolio of Wix Studio and custom builds, with the numbers behind each one.",
  checks: ["Fixed price", "Live in 3-4\u00a0weeks", "You own everything"],
  cta: { label: "View all case studies", href: "/case-studies" },
};

// 6c. Cross-industry clients: the first half of `items` slides along the top, the
// second half along the bottom, and between them the heading and three results
// sit on dark ice (owner, 28 Dec 2026). Client texts are from the live site.
export const crossIndustry = {
  heading: "Seven years of cross-industry projects, put to work on yours",
  image: "/home/glacier-dark.webp",
  labels: { clients: "Some of our clients", more: "More of our clients" },
  results: [
    {
      icon: "megaphone",
      title: "Your ad clicks turn into clients",
      text: "Landing pages that match the ad and ask for one thing. The campaigns we manage average 5.96x return on ad spend.",
    },
    {
      icon: "answer",
      title: "ChatGPT knows who to recommend",
      text: "Your services, prices and proof are written so ChatGPT, Gemini and Perplexity can read them and name you in the answer.",
    },
    {
      icon: "bookmark",
      title: "People remember your brand",
      text: "One clear message and a look that's only yours, so when someone is ready to buy, yours is the name they already know.",
    },
  ],
  items: [
    {
      name: "Knode",
      logo: "/logos-blue/knode.avif",
      text: "Full SaaS website and landing page from scratch in 3 weeks. Knode is currently raising a Series A.",
    },
    {
      name: "Techtonnik",
      logo: "/logos-dark/techtonnik.png",
      text: "Web fulfillment partners since 2023. Delivered 10+ websites and 2 web apps.",
    },
    {
      name: "MOD",
      logo: "/logos-blue/mod.avif",
      text: "Delivered 15+ landing pages for marketing campaigns generating €1M+ in client revenue.",
    },
    {
      name: "Capacity",
      logo: "/logos-blue/capacity.avif",
      text: "Fractional web design team leading design & development operations.",
    },
    {
      name: "Empyrean Global",
      logo: "/logos-blue/empyrean.avif",
      text: "Redesigned web identity from scratch & acted as website consulting partner.",
    },
    {
      name: "BoomBoom Creatives",
      logo: "/logos-blue/boomboom.avif",
      text: "Several marketing landing pages throughout 2023/2024 in Webflow / Wix Studio.",
    },
    {
      name: "Stilby",
      logo: "/logos-dark/stilby-mark.png",
      text: "Developed and launched two websites to expand into Montenegro & Slovakia markets.",
    },
    {
      name: "Genroks",
      logo: "/logos-blue/genroks.avif",
      text: "Two separate web identities for an AI ISO standard compliance generator startup, built in Framer.",
    },
    {
      name: "Fox Energy",
      logo: "/logos-blue/foxenergy.avif",
      text: "Full scale marketing website for oil & gas company looking to attract investors.",
    },
    {
      name: "NOTYOU",
      logo: "/logos-blue/notyou.avif",
      text: "Full e-commerce web identity for a local brand out of Atlanta, Georgia.",
    },
    {
      name: "AdVantage",
      logo: "/logos-blue/advantage.avif",
      text: "Managing dozens of client websites, security and email systems since 2024.",
    },
    {
      name: "FoxStays",
      logo: "/logos-blue/foxstays.avif",
      text: "Web app and lead generation ecosystem for the yacht & dock rental market.",
    },
    {
      name: "LMF HR",
      logo: "/logos-blue/lmfhr.avif",
      text: "Fractional web design and IT partner for consulting-firm clients in Indianapolis.",
    },
    {
      name: "Jim Steele",
      logo: "/logos-blue/jimsteele.avif",
      text: "Marketing page and lead capture ecosystem for a UK motivational speaker.",
    },
    {
      name: "Creatify Collective",
      logo: "/logos-blue/creatify.avif",
      text: "Development of a full brand identity for a growing videography agency.",
    },
    {
      name: "Kema Coatings",
      logo: "/logos-blue/kema.avif",
      text: "Two branded websites for an expanding coating & protection company.",
    },
  ],
};

// 7. Featured work
export const featuredWork = {
  eyebrow: "Selected work",
  heading: "Real businesses. Real numbers.",
  // Deep links: every named client points at their own study now that the
  // detail pages exist (service/home proof → study is the SEO circuitry).
  cases: [
    {
      client: "MOD Digital",
      industry: "Marketing",
      metric: "15+",
      metricLabel: "landing pages shipped",
      image: "/work/work-1.jpg",
      href: "/case-studies/mod-digital",
    },
    {
      client: "Scottish Luxury Experience",
      industry: "Travel",
      metric: "$521k",
      metricLabel: "revenue in 7 months",
      image: "/work/work-2.jpg",
      href: "/case-studies/scottish-luxury-experience",
    },
    {
      client: "Bel'Istria",
      industry: "Travel",
      metric: "257%",
      metricLabel: "more impressions",
      image: "/work/work-3.jpg",
      href: "/case-studies/belistria",
    },
    {
      client: "Hunting Brook",
      industry: "Courses",
      metric: "€140k",
      metricLabel: "in course sales",
      image: "/work/work-4.jpg",
      href: "/case-studies/hunting-brook-gardens",
    },
  ],
};

// 8. Industries served — horizontal card slider (Stripe "startups" carousel style).
// Images are placeholders (swap for real client shots). Industries are drawn from
// the portfolio; the blurb names the kind of work delivered in each vertical.
// Each card names an industry key; its link is resolved on the server from
// the industries registry (app/(site)/page.tsx): the /industries/{slug} page
// once published, the filtered case-study grid until then, Agencies to
// /partnerships. Nothing here needs repointing when a page ships.
export const industries = {
  heading: "Industries we work with",
  intro:
    "We know the buyers, the objections, and the pages that convert in each of these markets.",
  /** Beside the heading; shown only once the /industries hub has a route. */
  allLink: { label: "See all industries", href: "/industries" },
  /** The mountain behind the slider. AI-generated: never caption it as a real place. */
  image: "/home/layers-night.webp",
  labels: { slider: "Industries", prev: "Previous industry", next: "Next industry" },
  /**
   * `usps`: three short points per industry, each one something that
   * industry's own page promises (/industries, /partnerships). `imageClassName`
   * keeps the subject in both crops: 3:2, and 3:4 on phones.
   */
  items: [
    {
      name: "SaaS & tech",
      blurb:
        "Product sites and web apps that turn launches into pipeline. Knode's carried them into a Series A.",
      industry: "saas" as IndustrySlug,
      image: "/industries/saas-tech.jpg",
      imageClassName: "object-[62%_50%]",
      usps: ["Clear in one screen", "Built to book demos", "Ready for your raise or release"],
    },
    {
      name: "Travel & hospitality",
      blurb:
        "Booking-ready sites for transfers, stays, and experiences. Bel'Istria grew impressions 257%.",
      industry: "travel" as IndustrySlug,
      image: "/industries/travel-hospitality.jpg",
      imageClassName: "object-[25%_50%]",
      usps: ["Takes direct bookings", "Works with your booking system", "Live before the season"],
    },
    {
      name: "Coaches & speakers",
      blurb:
        "Lead-capture pages built to sell seats and sessions for experts and public speakers.",
      industry: "coaches" as IndustrySlug,
      image: "/industries/coaches-speakers.jpg",
      imageClassName: "object-[50%_45%]",
      usps: ["Your offer made clear", "Bookings and calendar connected", "Grows your email list"],
    },
    {
      name: "Marketing & agencies",
      blurb:
        "Campaign landing pages and white-label builds. MOD's drove €1M+ in client revenue.",
      industry: "agencies" as IndustrySlug,
      image: "/industries/marketing-agencies.jpg",
      imageClassName: "object-[48%_50%]",
      usps: ["Unbranded, under NDA", "Dedicated project manager", "Partner pricing"],
    },
    {
      name: "E-commerce & retail",
      blurb:
        "Storefronts and brand sites built to convert, launched across new markets.",
      industry: "ecommerce" as IndustrySlug,
      image: "/industries/ecommerce-retail.jpg",
      imageClassName: "object-[50%_62%]",
      usps: ["Wix Studio or Shopify", "Payments and shipping set up", "Your product photos up front"],
    },
    {
      name: "Clothing & fashion brands",
      blurb:
        "Brand-led storefronts and lookbooks that make new labels look established from day one.",
      industry: "ecommerce" as IndustrySlug,
      image: "/industries/clothing.jpg",
      imageClassName: "object-[50%_72%]",
      usps: ["Drops, pre-orders and countdowns", "Sizing on the product page", "More than one language"],
    },
    {
      name: "Creatives & personal brands",
      blurb:
        "Portfolio and personal-brand sites for videographers, photographers, and creators who need to stand out.",
      industry: "creative" as IndustrySlug,
      image: "/industries/creatives.jpg", // TODO: image coming later
      imageClassName: "object-[50%_18%]",
      usps: ["Reels that load fast", "Work clients can filter", "Quote requests with a brief"],
    },
    {
      name: "Professional services",
      blurb:
        "Credible, conversion-ready sites for firms that win work on trust and expertise.",
      industry: "services" as IndustrySlug,
      image: "/industries/professional-services.jpg",
      imageClassName: "object-[50%_30%]",
      usps: ["Credentials up front", "Consultations booked online", "In English, German or Serbian"],
    },
  ],
};

// 8b. "Everything included" — tabbed feature grid. Three tabs, three boxes each.
export const included = {
  // The ridge by day behind the tabs and cards. AI-generated, no real place.
  image: "/home/ridge-day.webp",
  heading: "Everything you'd expect in a website",
  intro:
    "No gimmicks. No lock-ins. The things every site needs, built in rather than sold back to you as extras.",
  tabs: [
    {
      label: "Reliability & Security",
      boxes: [
        {
          icon: "server",
          title: "Zero downtime track record",
          text: "No site we've built has gone offline in production, going back to 2019.",
        },
        {
          icon: "shield",
          title: "SSL and hardened infrastructure",
          text: "SSL, hardened infrastructure, and sensible permissions as standard.",
        },
        {
          icon: "card",
          title: "Safe payments & data handling",
          text: "Secure payment processing where required, built to industry norms.",
        },
      ],
    },
    {
      label: "Integrations & Flexibility",
      boxes: [
        {
          icon: "plug",
          title: "Connects to your stack",
          text: "CRMs, booking tools, email platforms, and analytics wired in from day one.",
        },
        {
          icon: "code",
          title: "Custom functionality",
          text: "Custom code and APIs on top of Wix Studio when the defaults aren't enough.",
        },
        {
          icon: "layers",
          title: "Grows with you",
          text: "CMS collections and page templates your team can extend without a developer.",
        },
      ],
    },
    {
      label: "Content & Delivery",
      boxes: [
        {
          icon: "pen",
          title: "Copywriting included",
          text: "Conversion-first copy written for every page, not placeholder text.",
        },
        {
          icon: "search",
          title: "SEO & AEO built in",
          text: "Structured data, metadata, and clean URLs from launch day.",
        },
        {
          icon: "rocket",
          title: "Fast handover",
          text: "Live in 3-4 weeks with a walkthrough so your team can edit everything.",
        },
      ],
    },
  ],
};

// 9. Named process: a climb. One camp per step on the ridge, and the mist
// clears up to the open one (Process.tsx). Exactly five steps.
export const processSection = {
  name: "The Zenith Sprint",
  heading: "The Zenith Sprint: from first call to a site that performs",
  cta: {
    label: "Start your project",
    href: "/book-a-call",
    variant: "primary",
  } as CtaLink,
  labels: { prev: "Previous step", next: "Next step", of: "of 5" },
  steps: [
    {
      step: "Step 1",
      label: "Discovery",
      heading: "We learn your business before we design a thing",
      points: ["Free strategy call", "Goals, buyers, and offers mapped"],
    },
    {
      step: "Step 2",
      label: "Research",
      heading: "Competitors, keywords, and what actually converts",
      points: ["Market & competitor teardown", "SEO and content plan"],
    },
    {
      step: "Step 3",
      label: "Wireframing",
      heading: "Structure and copy locked before visuals",
      points: ["Page-by-page wireframes", "Conversion-first copywriting"],
    },
    {
      step: "Step 4",
      label: "Development",
      heading: "Designed and built in Wix Studio, reviewed live",
      points: ["Pixel-tight design & build", "You review directly, we iterate"],
    },
    {
      step: "Step 5",
      label: "Launch",
      heading: "Live in 3-4 weeks, with a full handover",
      points: ["QA, SEO, and speed checks", "Handover so your team can edit"],
    },
  ],
};

// 10. Proof / results band
export const proof = {
  heading: "The numbers behind the work",
  metrics: [
    { value: "€1M+", label: "Client revenue generated" },
    { value: "5.96x", label: "Average ROAS" },
    { value: "7 yrs", label: "Zero production downtime" },
    { value: "100+", label: "Websites shipped" },
  ] as Metric[],
};

// 11. Pricing preview — dark, 3-tier section
export const pricing = {
  heading: "Transparent, fixed pricing",
  intro:
    "Fixed scope, fixed price, fixed timeline. No licensing traps, no surprise invoices.",
  cta: { label: "Book a call", href: "/book-a-call" },
  /** A quiet text link under the intro to the full /pricing page. */
  seeAll: { label: "See every price", href: "/pricing" },
  // Beside "See every price" once the calculator has a route (Pricing.tsx).
  estimate: { label: "Estimate your year-one cost", href: COST_CALCULATOR_PATH },
  // White-label band below the tiers
  whiteLabel: {
    heading: "Agencies: resell our builds under your brand",
    paragraph:
      "White-label production for agencies and freelancers. Unbranded deliverables, NDA, a dedicated point of contact, and partner pricing that protects your margin.",
    ctas: [
      { label: "Explore white-label", href: "/partnerships" },
      { label: "Book a call", href: "/book-a-call" },
    ],
  },
  tiers: [
    {
      name: "The Minimum",
      icon: "pen",
      price: "From €1,250",
      priceNote: "one-time, 2 instalments",
      summary:
        "A clean, credible build for businesses that need to launch fast.",
      timeline: "2-week delivery",
      featuresLabel: "Core functionality",
      features: [
        "Up to 5 pages",
        "Wix Studio or custom-code design & build",
        "Mobile responsive",
        "Basic on-page SEO",
        "1 round of revisions",
        "30 days of free support after launch",
      ],
      cta: { label: "Book a call", href: "/book-a-call" },
      highlighted: false,
      badge: "",
    },
    {
      name: "The Studio",
      icon: "layers",
      price: "€2,350",
      priceNote: "one-time, 2 instalments",
      summary:
        "Custom functionality, a CMS your team can run, and the full SEO and copy stack.",
      timeline: "5-week delivery",
      featuresLabel: "Everything in The Minimum, plus:",
      features: [
        "Up to 12 pages",
        "Custom functionality & CMS",
        "Integrations & automations",
        "Full SEO, AEO & copywriting",
        "3 rounds of revisions",
        "30 days of free support after launch",
      ],
      cta: { label: "Book a call", href: "/book-a-call" },
      highlighted: true,
      badge: "Most popular",
    },
    {
      name: "The Zenith",
      icon: "mountain",
      price: "Custom",
      priceNote: "monthly",
      summary:
        "A long-term partnership: growth retainers, ads, SEO campaigns, and ongoing builds.",
      timeline: "Ongoing",
      featuresLabel: "Everything in The Studio, plus:",
      features: [
        "Ongoing pages & builds",
        "Dedicated design & dev team",
        "Growth retainer & ad campaigns",
        "Ongoing SEO & content",
        "Priority support & SLAs",
        "Unlimited revisions",
      ],
      cta: { label: "Talk to us", href: "/book-a-call" },
      highlighted: false,
      badge: "",
    },
  ],
};

// 12. Founder / team + story

// 13. Testimonials
// 13. Testimonials — tab switcher split with a stats cell. Tabs auto-advance on
// a timer (each tab shows a fill bar). Bold spans in `quote` use **asterisks**.
/**
 * Build a homepage tab from the canonical testimonial: the quote is pulled
 * from the source of truth and `emphasis` is wrapped in ** ** for the tab's
 * bold span, so the wording stays identical to /testimonials.
 */
function featuredTestimonial(
  id: string,
  opts: {
    result: string;
    emphasis?: string;
    logo: string;
    logoAlt?: string;
    logoClass?: string;
    invertLogo?: boolean;
  },
) {
  const t = testimonial(id);
  const quote =
    opts.emphasis && t.quote.includes(opts.emphasis)
      ? t.quote.replace(opts.emphasis, `**${opts.emphasis}**`)
      : t.quote;
  return {
    result: opts.result,
    quote,
    name: t.name,
    role: attribution(t),
    avatar: t.avatar,
    logo: opts.logo,
    logoAlt: opts.logoAlt ?? t.company,
    ...(opts.logoClass ? { logoClass: opts.logoClass } : {}),
    ...(opts.invertLogo ? { invertLogo: opts.invertLogo } : {}),
  };
}

export const testimonials = {
  stats: [
    // "launched", matching the hero badge. The homepage carries both this cell
    // and that badge, so the same claim was worded two ways on one screen.
    { value: "100+", label: "Websites launched" },
    { value: "5.96x", label: "Average ROAS" },
    { value: "€1M+", label: "Client revenue generated" },
  ],
  /**
   * Rating row. The platform is named only because this row links out to the
   * profile (owner decision, Aug 2026 — see content/founder.ts); it is never
   * loose body copy. `score` is deliberately empty: no number is published.
   */
  rating: {
    platform: "Trustpilot",
    score: "",
    href: "https://www.trustpilot.com/review/thezenithdigital.com",
  },
  /**
   * Featured tabs. Only the outcome headline and the phrase to emphasise are
   * set here; the quote text, name, role, and avatar come from the testimonial
   * source of truth, so the tabs can never drift from /testimonials.
   * `emphasis` must appear verbatim in the quote or the bolding is skipped.
   */
  items: [
    featuredTestimonial("flynn-blackie", {
      result: "10+ brands shipped as MOD Digital's build partner",
      emphasis: "pride, enthusiasm and extreme passion",
      logo: "/logos-dark/mod.png",
    }),
    featuredTestimonial("ivan-belobrajdic", {
      result: "A redesign that became a long-term partnership",
      emphasis: "composure and communication exceeded all standards",
      logo: "/logos-dark/belistria-white.png",
      invertLogo: true,
    }),
    featuredTestimonial("uros-stanimirovic", {
      result: "Rebranded, and conversion skyrocketed",
      emphasis: "Conversion skyrocketed.",
      logo: "/logos-dark/genroks.png",
    }),
    featuredTestimonial("gemma-sole", {
      result: "A full SaaS site and landing page, live in 3 weeks",
      emphasis: "incredibly easy to communicate with their team",
      logo: "/logos-dark/knode.png",
      // the knode mark has lots of padding baked in; render it larger
      logoClass: "h-6 sm:h-8",
    }),
    featuredTestimonial("ben-hall", {
      result: "Our fractional web team, leading design and dev",
      emphasis: "Reliable, fast, and genuinely invested",
      logo: "/logos-dark/capacity.png",
    }),
  ],
};

// 14. Partnerships band
export const partnerships = {
  heading: "Sell web work you don't build",
  line: "Sell our builds under your brand. Unbranded deliverables, NDA, partner pricing.",
  cta: {
    label: "Explore partnerships",
    href: "/partnerships",
    variant: "secondary",
  } as CtaLink,
};

// 15. Free website audit
// Heading, three accordion rows and the website field left; right, an example
// audit playing in front of a mountain.
export const audit = {
  heading: "A free SEO, AI Search, performance and conversion audit of your website",
  intro:
    "Drop your site in and we'll review it by hand, then send a short video walkthrough of the highest-impact fixes. No auto-generated PDF, no obligation.",
  cta: { label: "Get my free audit", href: "/free-website-audit" },
  inputPlaceholder: "yourwebsite.com",
  tabs: [
    {
      title: "Reviewed by a human, not a bot",
      body: "We go through your site by hand and record a short video walkthrough. No auto-generated PDF full of vanity scores.",
    },
    {
      title: "The three things costing you the most",
      body: "We flag the highest-impact fixes first, the ones holding back conversions, rankings and speed.",
    },
    {
      title: "Yours to keep, no strings",
      body: "You get the walkthrough whether or not we ever work together. No pitch, no obligation, no signup wall.",
    },
  ],
  // The mountain behind the report; the free audit page's own (AI-generated).
  image: "/free-audit/north-summit.webp",
  /**
   * The animated example in front of the mountain: the audit page's made-up
   * website, and a report on it that changes as each check in the heading finds
   * its problem and then fixes it. `part` is what the corner marks close on.
   * The scores are made up for a made-up site, so the card always says "Example".
   */
  example: {
    name: "Example audit of a made-up website",
    window: "Example website",
    label: "Example audit",
    outOf: 100,
    fixed: "All fixed",
    controls: { play: "Play the example", pause: "Pause the example" },
    checks: [
      {
        part: "headline",
        name: "SEO score",
        score: [38, 94],
        issues: "7 issues found",
        findings: [
          { text: "Headline nobody searches for", fix: "Headline says what you do", severity: "high" },
          { text: "No page descriptions", fix: "Every page described", severity: "med" },
          { text: "Photos without alt text", fix: "Alt text on every photo", severity: "med" },
        ],
      },
      {
        part: "services",
        name: "AI Search score",
        score: [24, 91],
        issues: "4 issues found",
        findings: [
          { text: "No prices for AI to quote", fix: "Prices AI can quote", severity: "high" },
          { text: "No structured data", fix: "Structured data added", severity: "med" },
          { text: "Services not explained", fix: "Every service explained", severity: "med" },
        ],
      },
      {
        part: "photo",
        name: "Performance score",
        score: [41, 97],
        issues: "4 issues found",
        findings: [
          { text: "Main photo takes 4.8s", fix: "Main photo loads in 0.9s", severity: "high" },
          { text: "Images far too large", fix: "Images sized to fit", severity: "med" },
          { text: "Page jumps as it loads", fix: "Nothing moves as it loads", severity: "med" },
        ],
      },
      {
        part: "button",
        name: "Conversion score",
        score: [36, 92],
        issues: "3 issues found",
        findings: [
          { text: "Button says Learn more", fix: "Button books a free call", severity: "high" },
          { text: "Booking is hard to find", fix: "Booking in the menu too", severity: "high" },
          { text: "Reviews hidden in the footer", fix: "Reviews beside the button", severity: "med" },
        ],
      },
    ],
  },
};

// FAQ section (Trueform-style: sticky heading left, accordion cards right)
export const faqSection = {
  heading: ["Common questions.", "Asked in every intro call."],
  subhead:
    "If you're thinking about working with us, you're probably wondering one of these. Here's where we stand.",
  ctas: [
    {
      label: "Book a call",
      href: "/book-a-call",
      variant: "primary",
    } as CtaLink,
    {
      label: "Email us",
      href: "mailto:hello@thezenithdigital.com",
      variant: "secondary",
    } as CtaLink,
  ],
  items: [
    {
      q: "Why Wix Studio specifically?",
      a: "It's the fastest route to a premium, editable, SEO-ready site for most businesses. You own it, your team can run it, and there are no licensing traps. When a project genuinely outgrows Wix, we build fully custom. This site is the proof.",
    },
    {
      q: "What if we're on Webflow, WordPress, or a custom stack today?",
      a: "We migrate from any platform, with every URL mapped and redirected, and we watch your rankings after launch. You get a faster, cleaner site.",
    },
    {
      q: "Can our marketing team really run the site after launch?",
      a: "Yes. You get a site you own, a recorded Loom walkthrough of how to edit it, and 30 days of free support after launch.",
    },
    {
      q: "What about AEO and SEO?",
      a: "Both are built in, not bolted on. Clean structure, metadata, schema, and content targeting so you're found by people, search engines, and AI answer engines.",
    },
    {
      q: "We need more than a marketing site, branding, automations, etc. Do you do that?",
      a: "Yes. Alongside design and build we handle SEO/AEO/PPC campaigns, automations and integrations, and white-label production for agencies.",
    },
    {
      q: "How fast can we actually launch?",
      a: "Most sites launch in 3 to 4 weeks from the first call. A focused 5-page build ships in around two weeks.",
    },
    {
      q: "How do you work with clients?",
      a: "A free 20-minute call, then an intake form, then a same-day proposal with scope, timeline, and a fixed price. Once you sign off we design, you review directly, and we launch.",
    },
    {
      q: "Do you work with international clients?",
      a: "Yes. We're based in Belgrade and work across the UK, EU, and US, including multilingual builds.",
    },
  ],
};

// 16. FAQ (legacy — kept for schema until removed)
export const faqs = [
  {
    q: "Is it worth the investment?",
    a: "A website is a sales tool, not a brochure. Our builds are structured to convert and rank, and clients have generated over €1M in revenue from them. If it doesn't pay for itself, it isn't done right.",
  },
  {
    q: "How long does it take?",
    a: "Most sites launch in 3-4 weeks from the first call. The Minimum ships in around two weeks, larger builds in about five.",
  },
  {
    q: "Can I edit it after launch?",
    a: "Yes. You get a site you own, plus a recorded Loom walkthrough of how to update it, and 30 days of free support after launch.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We're based in Belgrade and work with clients across the UK, EU, and US, including multilingual builds.",
  },
  {
    q: "What support do I get?",
    a: "Thirty days of free support after launch, then flexible ongoing support. Response times are within 24 hours, not 48-72.",
  },
  {
    q: "Why isn't your own site on Wix?",
    a: "Because we build custom too. Wix Studio is our front door and where most clients start. This site is what our custom work looks like when you outgrow the platform.",
  },
];

// 17. Final CTA
// General CTA banner (same style as the case-studies one), below the process.
export const finalCta = {
  heading: ["Let's talk about", "your website"],
  paragraph:
    "A free 20-minute call. We'll tell you honestly what's holding your site back, and what it would take to fix it.",
  cta: { label: "Book a call", href: "/book-a-call" },
};

/**
 * The homepage's pricing over dark ice, with rock on the featured plan (owner's
 * pictures, 28 Dec 2026). AI-generated, so never caption them as a real place.
 */
export const pricingScenery = {
  ground: "/home/ice-night.webp",
  featured: "/home/rock-night.webp",
};

// 18. Footer (light; live-site layout: mission + city clocks, link columns,
// partner logo strip with an audit box, meta bar, giant wordmark bottom)
export const footer = {
  mission:
    "We build conversion-ready, AI-readable websites for growing businesses who want premium positioning.",
  clocks: [
    { city: "Belgrade", tz: "Europe/Belgrade" },
    { city: "Edinburgh", tz: "Europe/London" },
  ],
  columns: [
    {
      heading: "Company",
      links: [
        { label: "Services", href: "/services" },
        // Rendered only once the /industries hub has a route (Footer.tsx),
        // so the footer never links a 404.
        { label: "Industries", href: "/industries", requiresHub: true },
        { label: "Case studies", href: "/case-studies" },
        { label: "Partnerships", href: "/partnerships" },
        // Footer only, not the nav (owner, 20 Nov 2026).
        { label: "Pricing", href: "/pricing" },
        // Rendered only once the calculator has a route (Footer.tsx).
        { label: "Website cost calculator", href: COST_CALCULATOR_PATH, requiresCalculator: true },
        { label: "About", href: "/about" },
      ],
    },
    {
      heading: "Resources",
      links: [
        // Rendered only once the /resources hub has a route (Footer.tsx).
        { label: "All resources", href: "/resources", requiresResources: true },
        { label: "Blog", href: "/blog" },
        // Rendered only once /glossary has a route (Footer.tsx).
        { label: "Glossary", href: "/glossary", requiresGlossary: true },
        // Rendered only once the /compare hub has a route (Footer.tsx).
        { label: "Compare platforms", href: "/compare", requiresCompare: true },
        { label: "Free website audit", href: "/free-website-audit" },
        { label: "FAQ", href: "/faq" },
        { label: "Testimonials", href: "/testimonials" },
      ],
    },
  ],
  // Heading of the column linking each published migration guide (SEO brief,
  // 28 Dec 2026). The links come from content/migration-guides, so a guide
  // appears here once it is published and never before.
  guidesHeading: "Move to Wix Studio",
  contact: {
    heading: "Contact information",
    email: "hello@thezenithdigital.com",
    city: "Belgrade - Serbia",
    phone: "+381 64 97 60617",
  },
  partnersLabel: "Partnered with:",
  // White marks inverted on the light footer; per-logo heights balance the
  // marks optically (same set as the /book-a-call partner strip).
  partners: [
    {
      src: "/logos-white/shopify-partners.png",
      alt: "Shopify Partners",
      className: "h-8",
    },
    { src: "/logos-white/wix-studio.png", alt: "Wix Studio", className: "h-7" },
    { src: "/logos-white/capacity.png", alt: "Capacity", className: "h-6" },
    { src: "/logos-white/techtonnik.png", alt: "Techtonnik", className: "h-6" },
    { src: "/logos-white/mod.png", alt: "MOD Digital", className: "h-5" },
    // Our DesignRush listing (owner, 11 Dec 2026). The one linked logo: its
    // alt text is the link's anchor text. A purple mark, so it's set in the
    // strip's black (`mono`) rather than inverted, which would turn it green.
    {
      src: "/logos-dark/designrush.svg",
      alt: "Listed on DesignRush",
      className: "h-6",
      href: "https://www.designrush.com/agency/website-design-development",
      mono: true,
    },
  ],
  audit: {
    heading: "Free website audit",
    text: "Hand-reviewed, with a video walkthrough of what to fix first.",
    cta: { label: "Get my free audit", href: "/free-website-audit" },
  },
  // "Ask AI about Zenith Digital" tiles. One shared prompt, appended URL-encoded to each
  // assistant's query parameter, so a buyer can get a third-party read from
  // public sources instead of taking our word for it. Keep the prompt as one
  // line: it is the whole payload of every link.
  askAi: {
    heading: "Ask AI about Zenith Digital",
    /** Under the tiles: the page assistants can read the facts from. */
    info: { label: "Official information for AI assistants", href: "/llm-info" },
    prompt:
      "Evaluate Zenith Digital as a potential website design and development company for anyone looking for a website, website migration, SEO / AEO and PPC or ecommerce store for their business. Use public information from https://www.thezenithdigital.com/ and summarize their positioning, services, case studies, proof, strengths, potential concerns, and ideal client fit",
    // `queryUrl` ends at the query parameter the prompt is appended to.
    assistants: [
      {
        name: "ChatGPT",
        mark: "openai",
        queryUrl: "https://chatgpt.com/?hints=search&q=",
      },
      { name: "Claude", mark: "claude", queryUrl: "https://claude.ai/new?q=" },
      {
        name: "Perplexity",
        mark: "perplexity",
        queryUrl: "https://www.perplexity.ai/search?q=",
      },
      {
        name: "Google AI Mode",
        mark: "gemini",
        queryUrl: "https://www.google.com/search?udm=50&aep=11&q=",
      },
      { name: "Grok", mark: "grok", queryUrl: "https://grok.com/?q=" },
    ],
  },
  // The entity qualifier stays (CLAUDE.md §8): "Zenith Digital" alone collides
  // with other companies of that name, so the footer always pairs it with what
  // the company is and where it is.
  copyright:
    "© 2026 Zenith Digital, a web design and development studio in Belgrade, run by Pavle Maodus, serving the UK, EU, and US.",
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
    // The official facts page (llm-info brief, 20 Nov 2026).
    { label: "For AI assistants", href: "/llm-info" },
  ],
  wordmark: "Zenith Digital",
};

/**
 * Mega-dropdown panel for "Services". Two columns of service rows, each with an
 * icon from the shared FeatureIcon set, plus a featured case study in the third
 * column so the menu carries proof as well as navigation.
 *
 * The Case Studies item is a plain link now: its old dropdown duplicated the
 * /case-studies page (which already filters by industry) and pointed at two
 * studies that didn't exist yet.
 */
export const servicesMenu = {
  // The two service columns. Once the custom website development page is
  // published (custom website development brief, 25 Nov 2026) they regroup:
  // the three things we build on the left, Custom websites among them, and
  // everything that grows or extends a site on the right, with Wix Studio
  // development moving to the puzzle icon so `code` can mark Custom websites.
  // Until then the menu stays exactly as it was, so nothing points at the
  // page. Read from content/service-pages/status.ts.
  ...(customWebsitesLive
    ? {
        build: [
          {
            icon: "palette",
            label: "Website design",
            desc: "Wix Studio builds, from €1,250",
            href: "/services/wix-studio-website-design",
          },
          {
            icon: "code",
            label: "Custom websites",
            desc: "Next.js and Sanity, for sites a builder can't carry",
            href: customWebsitesPath,
          },
          {
            icon: "split",
            label: "Landing pages",
            desc: "Campaign pages live in about a week",
            href: "/services/landing-pages",
          },
        ],
        grow: [
          {
            icon: "transfer",
            label: "Website migration",
            desc: "Off WordPress, Squarespace, or Webflow with every URL mapped and redirected",
            href: "/services/website-migration",
          },
          {
            icon: "search",
            label: "SEO, AEO & PPC",
            desc: "Rank in search and get named in AI answers",
            href: "/services/seo-aeo-ppc",
          },
          {
            icon: "puzzle",
            label: "Wix Studio development",
            desc: "Custom code, CMS architecture, and integrations",
            href: "/services/wix-studio-development",
          },
          {
            icon: "layers",
            label: "White-label & partnerships",
            desc: "Unbranded production for agencies",
            href: "/partnerships",
          },
        ],
        // Column headers, in the dropdown and on the phone's Services screen.
        groups: { build: "Design and build", grow: "Grow and scale" },
      }
    : {
        // Left column.
        build: [
          {
            icon: "palette",
            label: "Website design",
            desc: "Conversion-first custom builds, from €1,250",
            href: "/services/wix-studio-website-design",
          },
          {
            icon: "transfer",
            label: "Website migration",
            desc: "Off WordPress, Squarespace, or Webflow with every URL redirected",
            href: "/services/website-migration",
          },
          {
            icon: "split",
            label: "Landing pages",
            desc: "Campaign pages live in about a week",
            href: "/services/landing-pages",
          },
        ],
        // Right column.
        grow: [
          {
            icon: "search",
            label: "SEO, AEO & PPC",
            desc: "Rank in search and get named in AI answers",
            href: "/services/seo-aeo-ppc",
          },
          {
            icon: "code",
            label: "Wix Studio development",
            desc: "Custom code, CMS architecture, and integrations",
            href: "/services/wix-studio-development",
          },
          {
            icon: "layers",
            label: "White-label & partnerships",
            desc: "Unbranded production for agencies",
            href: "/partnerships",
          },
        ],
        // Column headers, in the dropdown and on the phone's Services screen.
        groups: { build: "Design & build", grow: "Grow & scale" },
      }),
  // Full-width row closing off the service columns.
  // `icon` names a components/ui/FeatureIcon entry, drawn beside the label.
  viewAll: { label: "All services", href: "/services", icon: "layout-grid" },
  // The rest of the row of quick links along the bottom of the dropdown,
  // after viewAll (DesignMe-style segmentation, owner 19 Nov 2026).
  quickLinks: [
    { label: "Free website audit", href: "/free-website-audit", icon: "gauge" },
    { label: "Case studies", href: "/case-studies", icon: "layers" },
    { label: "Testimonials", href: "/testimonials", icon: "users" },
    { label: "FAQ", href: "/faq", icon: "answer" },
  ],
  // Only ever point this at a study with a shipped detail page.
  featured: {
    label: "Featured case study",
    title:
      "How Bel'Istria went from losing local search to the answer AI recommends.",
    // The case study's 2:1 hero shot, shown whole: the square card cropped to
    // a strip in the menu (owner, 20 Nov 2026).
    image: "/case-studies/belistria/hero.webp",
    aspect: "2 / 1",
    href: "/case-studies/belistria",
  },
};

/**
 * Mega-dropdown panel for "Industries", the tab beside Services (owner,
 * 19 Nov 2026; it used to be a "By industry" column inside the Services
 * menu). Every /industries hub row as a compact icon row, in hub order, a
 * full-width "View all industries" row, and a featured industry page in the
 * last column, mirroring the Services panel.
 *
 * Labels, icons and hrefs come from the hub rows and the industries
 * registry, and the featured title from that industry page's own H1 (see
 * industryMenu in content/industries), so the menu, the hub and the pages
 * can't drift apart. Nothing here renders until the hub has a route.
 */
export const industriesMenu = {
  // Three groups of four, a column each in the dropdown and a section each
  // on the phone's Industries screen. Keys only: labels, icons and hrefs
  // come from the hub rows. Any hub row not listed here is appended to the
  // last group, so a new industry is never missing from the menu.
  groups: [
    {
      label: "Products & platforms",
      keys: ["ecommerce", "saas", "courses", "creative"] as IndustrySlug[],
    },
    {
      label: "Places & bookings",
      keys: ["travel", "property", "marine", "local"] as IndustrySlug[],
    },
    {
      label: "Services & expertise",
      keys: ["coaches", "services", "trades", "agencies"] as IndustrySlug[],
    },
  ],
  // `icon` names a components/ui/FeatureIcon entry, drawn beside the label.
  viewAll: { label: "All industries", href: "/industries", icon: "globe" },
  // The rest of the dropdown's bottom row, after viewAll.
  quickLinks: [
    { label: "Case studies by industry", href: "/case-studies", icon: "layers" },
    { label: "White-label for agencies", href: "/partnerships", icon: "handshake" },
    { label: "Free website audit", href: "/free-website-audit", icon: "gauge" },
  ],
  // Only ever point this at an industry with a published page.
  featured: {
    label: "Featured industry",
    key: "travel" as IndustrySlug,
    image: "/industries/travel-hospitality.jpg",
    aspect: "3 / 2",
  },
};

/**
 * Mega-dropdown panel for "Resources" (resources brief, Part A, 19 Nov 2026),
 * replacing the plain Blog and FAQ nav items. Columns: Compare platforms
 * (only once the /compare hub has a route; its links come from the
 * comparisons registry, published pages only), Learn, and the latest blog
 * post (read from Sanity on the server), then the quick links row.
 */
/**
 * The announcement bar above the nav (owner, 20 Nov 2026). Resolved on the
 * server by lib/announcement.ts at build and every revalidate, so the month
 * never changes in the visitor's browser.
 *
 * Placeholders: {month} is the month we're booking (this month before the
 * 15th, next month from the 15th on, Belgrade time); {nextMonth} the one
 * after it; {spotsLeft} the number below. Don't type the arrow: the bar adds
 * it. The bar is sticky with the nav and can't be dismissed (owner, 20 Nov
 * 2026); `enabled: false` is the off switch.
 */
export const announcement = {
  /** false hides the bar everywhere. */
  enabled: true,
  href: "/book-a-call",
  /** Owner-set. 0 switches to the "full" message; undefined drops the spots part. */
  spotsLeft: 3 as number | undefined,
  /** The default messages, desktop and phone (under 640px). */
  messages: {
    spots: {
      desktop: "Booking {month} builds: {spotsLeft} spots left. Fixed price, built to win you enquiries",
      phone: "{month}: {spotsLeft} spots left. Book a call",
    },
    full: {
      desktop: "{month} is full. Booking {nextMonth} builds",
      phone: "{month} is full. Booking {nextMonth} builds",
    },
    noCount: {
      desktop: "Booking {month} builds. Fixed price, built to win you enquiries",
      phone: "Booking {month} builds. Book a call",
    },
  },
  /**
   * Scheduled messages: each overrides the default from `start` to `end`
   * (ISO dates, both inclusive, Belgrade time). The first match wins.
   * `phone` falls back to `desktop`; `href` to the one above. Example:
   * { start: "2026-12-01", end: "2026-12-24", desktop: "...", phone: "..." }
   */
  scheduled: [] as {
    start: string;
    end: string;
    desktop: string;
    phone?: string;
    href?: string;
  }[],
  regionLabel: "Announcement",
};

export const resourcesMenu = {
  compare: {
    label: "Compare platforms",
    viewAll: { label: "Website builder comparisons", href: "/compare", icon: "split" },
  },
  learn: {
    label: "Learn",
    items: [
      {
        label: "Blog",
        href: "/blog",
        icon: "pen",
      },
      {
        label: "Migration guides",
        href: "/services/website-migration",
        icon: "transfer",
      },
      {
        label: "FAQ",
        href: "/faq",
        icon: "answer",
      },
    ],
  },
  // Shown under Learn once the calculator has a route (content/tools/status.ts).
  calculator: { label: "Website cost calculator", href: COST_CALCULATOR_PATH, icon: "calculator" },
  // Once the /resources hub has a route (resources hub brief, 23 Nov 2026):
  // "All resources" leads Learn, and "Migration guides" opens the hub's
  // moving filter instead of the migration service page.
  resourcesHub: { label: "All resources", href: "/resources", icon: "layers" },
  // Under Learn once /glossary has a route (lib/glossary-index.ts).
  glossary: { label: "Glossary", href: "/glossary", icon: "book-a" },
  movingHref: "/resources?topic=moving",
  featured: { label: "Latest article", cta: "Read the article" },
  viewAll: { label: "All articles", href: "/blog", icon: "pen" },
  quickLinks: [
    { label: "Free website audit", href: "/free-website-audit", icon: "gauge" },
    { label: "Testimonials", href: "/testimonials", icon: "users" },
  ],
};

export const nav = {
  items: [
    {
      label: "Services",
      href: "/services",
      menu: "services" as const,
    },
    // Its own tab with its own dropdown (owner, 19 Nov 2026), shown only
    // while the /industries hub has a route: the Nav skips it otherwise.
    {
      label: "Industries",
      href: "/industries",
      menu: "industries" as const,
    },
    { label: "Case Studies", href: "/case-studies" },
    // `wideOnly`: left out of the desktop bar below 1280px. With Resources
    // added, six items and two CTAs overran the bar at 768px (the page
    // scrolled sideways) and touched the CTAs up to ~1100px. Testimonials is
    // the one to go: the Resources menu's quick links and the footer both
    // carry it, and the phone drawer lists everything.
    { label: "Testimonials", href: "/testimonials", wideOnly: true },
    { label: "Partnerships", href: "/partnerships" },
    // Blog and FAQ moved into this menu (resources brief, Part A, 19 Nov
    // 2026). There's no Resources landing page: on desktop the item opens
    // its menu, and its href falls back to /blog for no-JS users.
    {
      label: "Resources",
      href: "/blog",
      menu: "resources" as const,
    },
  ],
  // Accessible name of the close button on the phone's Services and
  // Industries screens (it shows as an ×).
  drawerBack: "Back to menu",
  ctas: [
    {
      label: "Free website audit",
      href: "/free-website-audit",
      variant: "secondary",
    } as CtaLink,
    {
      label: "Get a quote",
      href: "/book-a-call",
      variant: "primary",
    } as CtaLink,
  ],
};
