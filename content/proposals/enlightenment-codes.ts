import { founderCore } from "../founder";
import type { AuditProposalPage } from "./types";

/**
 * Enlightenment Codes (enlightenmentcodes.com), the spiritual guidance
 * practice of Sabrina Di Nitto: Venus Light Technology and five more
 * modules, €185 sessions, a book, webinars and pilgrimages. Formal offer
 * after the call on 14 Dec 2026. Owner's brief: €1,250, later €1,500 (never called "the
 * Minimum" on the page), Katie Hailey as the similar project, built around
 * her four problems: unclear customer journey, unclear offer, a site that's
 * hard to maintain, outdated design.
 *
 * A proposal, not an audit (SalesWings shape): `hideSeverity`, no score.
 * The four findings map one to one to the four problems.
 *
 * PRICE (owner, 14 Dec 2026, second pass). €1,500, struck against €2,350
 * (The Studio's price), called an early-client rate; two payments of €750.
 * Four weeks, up from three, because the member area and checkout now move
 * too. Delete `wasPrice` and the first note to show €1,500 alone.
 *
 * PLATFORM. A custom-coded front end, our usual way (VS Code, Claude and
 * impeccable), on Wix's backend: members, digital products, checkout and
 * content (owner: "handled with wix backend", the SalesWings model). Wix is
 * named; the front-end framework and host never are. Her member portal
 * (SureCart customer dashboard plus the Divine Remembrance week pages), her
 * 5 SureCart products and the three Dutch pages are now IN scope. Every
 * client, member and purchase is carried over, and every existing URL kept
 * (owner). Passwords can't move between systems, so the FAQ says members set
 * a new one on first login: OWNER, keep that, it's true of any move.
 *
 * Owner's additions: AI visibility (finding 5) and promoting the book
 * (finding 6). She is also hiring someone for her brand: the page says we
 * work alongside them and the site doesn't wait (finding 4, timeline, needs,
 * FAQ). OWNER: the FAQ promises the new logo, colours and fonts are applied
 * at no extra cost up to the end of the 30 days of support.
 *
 * CHECKED AGAINST THE LIVE SITE, 14 Dec 2026 (built-in browser, 1440 wide and
 * 375 phone):
 *   - On load, the "Divine Daily" gift pop-up and the cookie banner open
 *     together; on a phone the pop-up fills the screen. Screenshot taken
 *     after declining cookies.
 *   - Hero: "Beyond Seeking" is text inside an image, then a "Click me"
 *     button whose link is javascript:void(0). The homepage's only booking
 *     link (TidyCal exploration call) is near the end, after the
 *     testimonials.
 *   - 14 YouTube embeds show "Click to accept marketing cookies and enable
 *     this content" until marketing cookies are accepted (Complianz).
 *   - One offer, three names: homepage card "Heal Core Relational Wounds",
 *     menu "Inner Union & Sacred Connection", page /twin-flame/ "Twin Flame
 *     Soul Union". Same for Cosmic Moon ("Accelerated Transformation" /
 *     "Cosmic Moon Codes" / page title "Cosmic Moon Cycle"). Cosmic Heart is
 *     on The Work page but not in the menu.
 *   - Prices: none on The Work, Venus Light, Twin Flame, Cosmic Moon or
 *     Cosmic Light Network pages; €185 on the sessions page.
 *   - WordPress 6.8.3 REST API and sitemap: 60 pages, 20 posts (newest
 *     11 Aug 2025), 37 testimonial pages, 5 SureCart products. Pages in
 *     English and Dutch. Duplicates: 3 Venus Light webinar pages, 3 Divine
 *     Daily pages, 2 Cosmic Buddha pages, member portal weeks 1-3 as pages.
 *     Homepage: 75 script tags. Booking on TidyCal, checkout on SureCart,
 *     consent on Complianz.
 *   - No main heading (h1) on the About, sessions and Cosmic Moon pages. The
 *     Venus Light page is about 4,300 words.
 *   - AI visibility: the homepage's Organization structured data has
 *     name, url, email, telephone and image all set to false; no Person,
 *     Book or Service markup; /llms.txt is a 404.
 *   - Book: "The Enlightenment Codes for Cosmic Ascension". On the homepage
 *     the word only appears as the menu item "Book" (and in "book your
 *     Call"). The homepage's long "All expressions are the creations of
 *     their creator..." passage is a reader review (testimonial category
 *     "Book", 20 items on its archive page), shown without naming the book.
 *     Two book pages: /spiritual-enlightenment-book/ (Amazon "Purchase"
 *     link, three h1s, one empty) and /enlightenment-book/ ("Ebook", 275
 *     words, no buy link).
 */

const EMAIL = { label: "Email us", href: "mailto:hello@thezenithdigital.com" };
const ASSETS = "/proposals/enlightenment-codes";

export const enlightenmentCodes: AuditProposalPage = {
  kind: "audit",
  slug: "enlightenment-codes-q4m8t",
  client: "Enlightenment Codes",
  lang: "en-GB",
  // The offer: €1,500, "valid until 31 December 2026" (owner).
  tracking: { value: 1500, currency: "EUR", expiresOn: "2026-12-31" },
  meta: {
    title: "Enlightenment Codes - Website proposal | Zenith Digital",
    description:
      "A calmer, clearer Enlightenment Codes website: one path from first visit to a Soul Conversation, every offering explained, and a site Sabrina runs herself.",
    ogTitle: "Enlightenment Codes: a clear path to your work",
    ogLocale: "en_GB",
  },
  hideSeverity: true,

  labels: {
    jump: "Contents",
    severity: { critical: "Critical", high: "High", medium: "Medium" },
    seen: "Today",
    why: "Why it matters",
    proposal: "What we'd do",
    duration: "Timeline",
    price: "Price",
    mobileBar: "See the proposal",
    missingImage: "[Image to follow]",
    readCaseStudy: "Read the case study",
  },

  hero: {
    eyebrow: "Website proposal",
    heading: "Enlightenment Codes: a clear path to your work",
    lead: "Your work goes deep, and the people who've done it say so. The website makes that harder to see than it should: it's hard to know where to start, what each offering is or how to book, your book barely gets a mention, and the site has become a lot for you to keep up to date. Here's what we saw, and the site we'd build in four weeks.",
    meta: [
      { label: "Prepared for", value: "Sabrina Di Nitto" },
      { label: "Date", value: "14 December 2026" },
      { label: "Prepared by", value: "Pavle Maodus, Zenith Digital" },
    ],
    primaryCta: { label: "See the proposal", href: "#proposal" },
    secondaryCta: EMAIL,
  },

  summary: {
    id: "summary",
    heading: "In short",
    body: [
      "You told us four things: visitors don't find their way, the offer isn't clear, the site is hard to maintain and the design feels dated. We looked at the site with fresh eyes and agree on all four, and found two more worth fixing: Google and AI assistants get almost nothing to go on about who you are, and your book is nearly invisible. They share one fix: a calmer site with one clear path, every offering named once, and fewer moving parts behind it.",
    ],
    points: [
      "Visitors meet a pop-up and a \"Click me\" button before your message",
      "Each offering goes by up to three different names, and most show no price",
      "60 pages, 37 testimonial pages and three separate tools to keep current",
      "Your words set inside images and long, unbroken pages",
      "Nothing in the site's code tells Google or AI assistants who you are",
      "Your book appears on the homepage only as a menu link",
    ],
    fixesHeading: "With the new site",
    fixes: [
      "One clear path from first visit to a Soul Conversation",
      "Every offering named once and explained side by side",
      "A site you update yourself, from one dashboard",
      "A calm, modern design built around your words",
      "Clear details Google and AI assistants can read and repeat",
      "Your book with its own place on the homepage",
    ],
  },

  stats: {
    id: "at-a-glance",
    heading: "What we found",
    items: [
      { value: "60", label: "published pages, plus 20 articles and 37 testimonial pages" },
      { value: "3", label: "names for the same offering, in the menu, on the homepage and on its page" },
      { value: "14", label: "testimonial videos hidden behind a cookie message" },
      { value: "1", label: "booking link on the homepage, near the very end" },
    ],
  },

  findings: {
    id: "findings",
    heading: "Today, and what we'd change",
    intro: "Your four concerns one at a time, then the two we'd add.",
    items: [
      {
        id: "finding-1",
        number: "Finding 1",
        title: "A clear path from first visit to booked call",
        tag: "Customer journey",
        seen: [
          "On arrival, a full-screen gift pop-up and the cookie banner open at the same time. On a phone, the pop-up fills the whole screen before the visitor has read a word about your work.",
          "Behind it, your opening message is part of an image, followed by a button labelled \"Click me\" that doesn't go anywhere. The homepage's only link to book a call sits near the very end, after the testimonials.",
        ],
        why: [
          "People decide within seconds whether a site is for them. When the first things they meet are a form, a cookie question and a button that doesn't say where it leads, many leave before they reach your words.",
        ],
        proposal: [
          [
            "A homepage that answers three questions in order: is this for me, what can change, and how do I begin",
            "One main next step on every page: book a Soul Conversation",
            "The Divine Daily gift offered once someone has read for a while, not over your first screen",
            "Video testimonials with a proper preview that play on tap",
          ],
        ],
        evidence: [
          {
            src: `${ASSETS}/popup-phone.webp`,
            alt: "The enlightenmentcodes.com homepage on a phone: the Divine Daily pop-up covers the whole screen, with its close link at the very bottom.",
            caption: "The homepage on a phone, 14 December 2026.",
            width: 750,
            height: 1624,
          },
          {
            src: `${ASSETS}/hero.webp`,
            alt: "The enlightenmentcodes.com homepage on a laptop: the 'Beyond Seeking' message set inside an image, an empty band, then a 'Click me' link.",
            caption: "The first screen on a laptop: the message is part of the image, then \"Click me\".",
            width: 800,
            height: 500,
          },
        ],
      },
      {
        id: "finding-2",
        number: "Finding 2",
        title: "One clear offer instead of many names",
        tag: "Your offer",
        seen: [
          "The same offering goes by three names. The homepage card says \"Heal Core Relational Wounds\", the menu says \"Inner Union & Sacred Connection\", and the page itself is \"Twin Flame Soul Union\". Cosmic Moon Codes is also \"Accelerated Transformation\" and \"Cosmic Moon Cycle\", and Cosmic Heart isn't in the menu at all.",
          "Around the six modules sit sessions, the book and audiobook, Divine Daily, a transmission series, webinars and pilgrimages, each on its own page. Of the module pages, none says what it costs; only the sessions page shows a price (€185).",
        ],
        why: [
          "Your clients buy from someone they trust, but they still need to know what they're saying yes to. A visitor who can't tell which path is theirs, how long it runs or what it involves usually books nothing and leaves to think about it.",
        ],
        proposal: [
          [
            "One name for each offering, used the same way in the menu, on its page and at checkout",
            "The Work: every path side by side, with who it's for, what it involves, how long it runs and the next step",
            "A short \"where to start\" guide for people who aren't sure yet, leading to a Soul Conversation",
            "Prices or a clear \"from\" price wherever you're happy to show them",
          ],
        ],
      },
      {
        id: "finding-3",
        number: "Finding 3",
        title: "A site you can keep up to date yourself",
        tag: "Maintenance",
        seen: [
          "The site has grown to 60 pages, 20 articles (the newest from August 2025), 37 separate testimonial pages and 5 products, in English and Dutch. Several pages do the same job: three Venus Light webinar pages, three Divine Daily pages, two Cosmic Buddha pages, and the member portal weeks published as pages of their own.",
          "Behind it, bookings run on TidyCal, checkout on SureCart and cookie consent on a plugin, each with its own settings, and the homepage loads 75 scripts.",
        ],
        why: [
          "Every extra page and tool is one more place to update when an offering changes. That's how sites drift out of date, and why making a change starts to feel like a job you need help with.",
        ],
        proposal: [
          [
            "A keep or merge list for every page, agreed with you: every current address stays, with redirects only where two pages become one",
            "Your members, products, checkout and content on Wix's backend, run from one Wix dashboard",
            "Offerings, testimonials, events and articles added once, shown everywhere they belong",
            "Your booking calendar right on the page, so visitors never feel they've left",
          ],
        ],
      },
      {
        id: "finding-4",
        number: "Finding 4",
        title: "A design as considered as your work",
        tag: "Design",
        seen: [
          "Key messages are set inside images, so they shrink on phones and Google can't read them. Long teachings run as unbroken text: the Venus Light page is about 4,300 words. Without cookies accepted, the 14 testimonial videos show a grey message instead of a face.",
          "The About, sessions and Cosmic Moon pages also have no main heading, the line Google reads first to understand what a page is about.",
        ],
        why: [
          "Your clients are choosing someone to trust with deep inner work. A calm, modern site that's easy to read tells them the work is careful before they've read a word.",
        ],
        proposal: [
          [
            "A visual direction built to carry your new brand, shared with your brand designer from the start and approved on the homepage first",
            "Real text over images, in readable type with room to breathe",
            "Long teachings broken into sections, with quotes and testimonials between them",
            "Designed for phones first, then laptops",
          ],
        ],
        evidence: [
          {
            src: `${ASSETS}/videos.webp`,
            alt: "A testimonial video on the enlightenmentcodes.com homepage showing only the message 'Click to accept marketing cookies and enable this content'.",
            caption: "One of 14 testimonial videos, as visitors who decline cookies see it.",
            width: 800,
            height: 500,
          },
        ],
      },
      {
        id: "finding-5",
        number: "Finding 5",
        title: "Found and described by Google and AI assistants",
        tag: "AI visibility",
        seen: [
          "Behind every page sits a short description, in code, that tells Google and AI assistants who a site belongs to. On your site it's empty: no name, no web address, no email. Nothing describes you, your offerings, your sessions or your book, and there's no summary file written for AI assistants.",
          "Your most important messages are inside images, which they can't read, and your 37 testimonials sit on separate pages rather than beside the offering each one is about.",
        ],
        why: [
          "More people now ask ChatGPT or Google's AI answers who can help them, before they ever click a website. Those answers come from sites that say clearly who they are, who they help and what people say about them. If yours doesn't, another practitioner's site answers instead.",
        ],
        proposal: [
          [
            "Clear, structured details about you, your offerings, your sessions and your book, the way Google and AI assistants read them",
            "A plain-language summary file for AI assistants, describing who you help and how",
            "Questions and answers on each offering page, in the words people actually search",
            "Every testimonial placed on the page it's about, so each offering carries its own proof",
          ],
        ],
      },
      {
        id: "finding-6",
        number: "Finding 6",
        title: "Your book, working for you",
        tag: "Your book",
        seen: [
          "The Enlightenment Codes for Cosmic Ascension has at least 20 reader reviews on your site. On the homepage, it appears only as \"Book\" in the menu, which visitors can easily read as \"book a session\".",
          "Long passages from those reviews do sit on the homepage, but nothing says they're about a book or where to get it. The book also has two pages: one links to Amazon, the other has no way to buy.",
        ],
        why: [
          "A book is often the easiest first yes. People who read your words and feel them land are the people who go on to book a session or a module. Right now readers' praise is on the page, but the path to the book isn't.",
        ],
        proposal: [
          [
            "A book section on the homepage: the cover, what it's about, a short excerpt and the best reader reviews",
            "One book page with every format side by side and clear links to buy",
            "The book suggested where it fits naturally: About, the offering pages and your articles",
            "A gentle next step for readers, from the book to a Soul Conversation",
          ],
        ],
      },
    ],
  },

  proof: {
    id: "similar-project",
    heading: "A similar project",
    client: "Katie Hailey",
    line: "A yoga and sound healing practitioner running classes, retreats and events. Her site went from design to live in a week and a half, with bookings built in, and she has run it herself ever since.",
    stats: [
      { value: "1.5 weeks", label: "from design to launch" },
      { value: "0", label: "developers needed to run it since" },
    ],
    href: "/case-studies/katie-hailey",
  },

  offer: {
    id: "proposal",
    heading: "Proposal",
    intro: "Everything above, in one project.",
    name: "A new Enlightenment Codes website",
    duration: "4 weeks",
    wasPrice: "€2,350",
    price: "€1,500",
    items: [
      "A homepage built around one clear path, from first visit to a Soul Conversation",
      "The Work: every offering side by side, with who it's for, what it involves and the next step",
      "A page for each of your six modules, from one template, each with its own testimonials",
      "Sessions, About and Contact pages, with your booking calendar on the page",
      "Your book on the homepage, and one book page with every format and where to buy",
      "Your member area, digital products and checkout on Wix's backend, with every client, member and purchase carried over",
      "Your Dutch pages, 20 articles and testimonials moved across",
      "Every page and article kept on its current address",
      "Structured details and an AI summary file, so Google and AI assistants can describe you",
      "A training session and 30 days of free support",
    ],
    notes: [
      "An early-client rate: this scope is normally €2,350.",
      "Payment in two parts: €750 to start, and €750 before the site goes live.",
      "By bank transfer, with a non-VAT invoice.",
      "Hosting, domain and any Wix plan or app fees aren't included.",
      "This offer is valid until 31 December 2026.",
    ],
  },

  handoff: {
    id: "handoff",
    heading: "After launch: you run the site",
    body: "Like Katie Hailey, you shouldn't need a developer to add a retreat date or a new testimonial. The site is built around the things you actually change, and we show you how.",
    points: [
      {
        lead: "One Wix dashboard.",
        text: "Members, orders, offerings, events, testimonials and articles, edited without touching code.",
      },
      {
        lead: "Add once, show everywhere.",
        text: "A new testimonial or event appears on every page it belongs to.",
      },
      {
        lead: "Bookings stay simple.",
        text: "Sessions still book through your calendar, now right on the page.",
      },
      {
        lead: "Trained, with a guide.",
        text: "A training session and a short guide for the changes you make most.",
      },
    ],
  },

  timeline: {
    id: "how-it-works",
    heading: "How the project runs",
    rows: [
      {
        what: "Kickoff and page plan",
        description: "Access to your site, a full export of your clients, members and products, and a plan for every page, agreed with you",
        when: "week 1",
      },
      {
        what: "Homepage design",
        description: "The homepage direction, shaped together with your brand designer and refined until you love it",
        when: "week 1",
      },
      {
        what: "Build",
        description: "The Work, your module pages, sessions, About, book and Dutch pages, with your content moved in",
        when: "weeks 2-3",
      },
      {
        what: "Members and checkout",
        description: "Members, products and purchases moved onto Wix's backend and tested end to end",
        when: "week 3",
      },
      {
        what: "Articles, addresses and checks",
        description: "Articles moved over, every address checked, search and AI details added, everything tested on phone and laptop",
        when: "week 4",
      },
      {
        what: "Training and launch",
        description: "A walkthrough of how to run the site, then we go live together",
        when: "week 4",
      },
    ],
  },

  needs: {
    id: "what-we-need",
    heading: "What we need from you",
    items: [
      "Admin access to your current website, and access to your domain settings",
      "Access to SureCart, so we can export your clients, members and orders",
      "A Wix account in your name, or we create one and transfer it to you",
      "Your book's cover, its formats and where each one is sold",
      "Your brand designer's contact, so we can work together from week 1",
      "Your current logo, colours and any photos you'd like to use, until the new brand is ready",
      "Which offerings matter most to you right now",
    ],
  },

  faq: {
    id: "questions",
    heading: "Questions",
    items: [
      {
        q: "Do I need to rewrite my content?",
        a: "No. We move your words across and break long pages into readable sections. If we suggest shortening anything, you approve it first.",
      },
      {
        q: "I'm getting a new brand made. Does the website have to wait?",
        a: "No. We'll work alongside your brand designer from week 1 and share the page layouts early, so the brand is designed with the site in mind. The structure, content, member area and data move don't depend on the brand, so they start straight away. Colours, fonts and logo are set in one place on the site, so your new brand flows through every page at once, and applying it is included whether it arrives before launch or during your 30 days of support.",
      },
      {
        q: "Will people still find me on Google?",
        a: "Yes. Every page and article keeps its current address, title and description. Where two pages become one, the old address redirects to the new page, so no link breaks.",
      },
      {
        q: "Can I keep TidyCal for bookings?",
        a: "Yes. Your TidyCal calendar opens right on the page, so visitors book without feeling they've left your site. If you'd rather, bookings can move to Wix with everything else.",
      },
      {
        q: "Will I be able to update the site myself?",
        a: "Yes. Offerings, events, testimonials and articles are edited from a simple dashboard, without touching code, and we train you before launch.",
      },
      {
        q: "What happens to my member area, products and client data?",
        a: "They move with the site onto Wix's backend. Every client, member and purchase is carried over, and members keep access to everything they've bought. Passwords can't be copied between systems, so members set a new one the first time they log in, and we'll prepare a short email you can send them explaining how.",
      },
      {
        q: "What happens after launch?",
        a: "You get 30 days of free support. After that, help is there when you need it at €25 an hour, with no monthly commitment.",
      },
    ],
  },

  close: {
    id: "next-step",
    heading: "Next step",
    body: "Reply with any questions. If there are none, we'll send the agreement and book your kickoff.",
    primaryCta: EMAIL,
    stats: [
      { value: "4 weeks", label: "from kickoff to launch" },
      { value: "€1,500", label: "fixed price, in two payments" },
      { value: "100+", label: "websites launched by Zenith Digital" },
      { value: "Legend", label: "certified Wix Partner, the program's top tier" },
    ],
    photo: { src: founderCore.image, alt: "Pavle Maodus, founder of Zenith Digital" },
    signature: ["Pavle Maodus", "Founder, Zenith Digital"],
  },
};
