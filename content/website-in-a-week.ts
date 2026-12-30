import { caseStudies, hero } from "./home";
import { fx } from "./fx";
import { euros, packageSentences, priceLine, websiteAndSeoPath, websiteInAWeekPath, websitePackage, weekGuarantee, weekRunningCost } from "./packages";
import { BOOK_ID, GUARANTEE_ID, HERO_ID, searchAscent } from "./search-ascent";
import { marketSources, whitoRanges } from "./tools/market";

/**
 * /services/website-in-a-week, the sales page of Website in a week (owner, 30 Dec
 * 2026: "same formula" as The Search Ascent's page). Judge it by calls booked.
 *
 * The idea behind it: small websites get stuck waiting for the client's words,
 * so we write them from one short form, build one website at a time, and give
 * the money back if we're late.
 *
 * NO PRICE, PAGE COUNT OR TERM IS TYPED HERE. They come from content/packages.ts.
 * The guarantee must say the same as content/legal.ts and content/llms.txt.
 * The refund is said four times and no more (owner, 30 Dec 2026): the hero's
 * headline, the link on the price card, its own section and one question.
 * The made-up business is the Search Ascent page's bookkeeper.
 */

const week = websitePackage("week");
const zenith = websitePackage("zenith");
const ascent = websitePackage("ascent");
const days = parseInt(week.delivery, 10);
const { refund, perMonth } = weekGuarantee;
/** "2 rounds of revisions" -> 2 */
const rounds = Number(week.list.find((l) => /revisions/.test(l))?.match(/\d+/)?.[0]);
const support = week.list.find((l) => /support/.test(l))?.match(/\d+ days/)?.[0];
if (refund !== week.price) throw new Error("website-in-a-week: the refund is no longer the whole price");
if (!rounds || !support) throw new Error("website-in-a-week: the package's list lost its revisions or its support line");

/** What a freelancer charges for 5 pages: UK prices in euros, to the nearest hundred. */
const inEuros = (pounds: number) => `€${(Math.round(pounds / fx.perEuro.GBP / 100) * 100).toLocaleString("en-GB")}`;
const freelancer = `${inEuros(whitoRanges.freelancer5.low)} to ${inEuros(whitoRanges.freelancer5.high)}`;

export { BOOK_ID, GUARANTEE_ID, HERO_ID };

const book = { label: "Book my free call", href: `#${BOOK_ID}` };
/** When the clock starts, the same words everywhere on the page. */
const starts = "Your week starts on the first free Monday after we have your answers and photos.";

/** AI-generated: never caption one as a real climb or place. A changed file needs a new name. */
const pictures = "/website-in-a-week";

export const websiteInAWeek = {
  path: websiteInAWeekPath,
  /** ISO date of the last change to this page's facts. */
  updated: "2026-12-30",

  seo: {
    title: `Website in a Week for Small Businesses, ${week.price} | Zenith Digital`,
    description: `A website of up to ${week.pages} pages, written, designed and live in ${week.delivery}, or you get your ${refund} back. ${week.price}, one time. You fill in one short form.`,
  },
  schema: {
    name: "Website in a week",
    description: `A small business website of up to ${week.pages} pages for ${week.price}, one time. Zenith Digital writes every page from one short form, designs and builds it, and puts it live in ${week.delivery}. The ${days} days start on an agreed Monday, once the client's answers and photos are in. If it isn't live in time, the client gets the full ${refund} back and keeps the website. A contact form, a Google Business Profile audit, ${rounds} rounds of changes and ${support} of support are included. The client pays for the domain and hosting, about ${weekRunningCost}.`,
    price: euros(week.price),
  },

  hero: {
    /** The page's only <h1>, in the small label, as on the homepage. */
    h1: "Website in a Week",
    /** One sentence a line when there's room. */
    headline: `Your new website, live in ${week.delivery}. Or it's free.`,
    /** What they get first, then who does what (owner, 30 Dec 2026). "Built to", never a promise of customers. */
    line: "Get a website built to bring in business. You answer a few questions, and we write, design and build the whole thing.",
    offer: `Up to ${week.pages} pages for ${week.price}, one time.`,
    cta: book,
    proof: hero.proof,
    /** One climber and a flag on a small summit. The video is the same picture with the flag waving and mist drifting. */
    still: `${pictures}/week-summit.webp`,
    video: `${pictures}/week-summit.mp4`,
  },

  /** The hero's window: four scenes from the form to the live website (WeekScenes.tsx). All made up, with no "Example" tag on this page (owner, 30 Dec 2026). */
  tabs: {
    label: "How it works, in four short scenes",
    pause: "Pause",
    play: "Play",
    ground: "/home/ice-night.webp",
    items: [
      { id: "answer", label: "You answer a short form", short: "You answer" },
      { id: "write", label: "We write every page", short: "We write" },
      { id: "check", label: "You ask for changes", short: "You check" },
      { id: "live", label: `It's live in ${week.delivery}`, short: "It's live" },
    ],
    /** The made-up website all four scenes build. */
    site: {
      address: "yourbusiness.com",
      name: "Your Business",
      title: "Bookkeeping for law firms",
      line: "One fixed monthly price, so you always know what you pay.",
      button: "Get a quote",
      photo: "/free-audit/example-office.webp",
    },
    answer: {
      alt: "An example form: three short questions are answered, a logo and photos are added, and it's sent",
      title: "Your answers",
      questions: [
        { q: "What do you do?", a: "Bookkeeping for law firms" },
        { q: "What does it cost?", a: "One fixed price a month" },
        { q: "What should people do next?", a: "Ask for a quote" },
      ],
      files: ["Logo", "Photos"],
      button: "Send",
      sent: "Sent. We take it from here.",
    },
    write: {
      alt: "An example website being written from those answers: the words appear on the homepage and five pages are ticked off",
      title: "Your pages",
      pages: ["Home", "Services", "Prices", "About", "Contact"],
      done: "Written",
    },
    check: {
      alt: "An example change: the client asks for their own photo on the homepage, and it's swapped",
      you: "You",
      ask: "Can we use our office photo here?",
      us: "Zenith Digital",
      answer: "Done. Have a look.",
      round: `Round 1 of ${rounds}`,
    },
    live: {
      alt: `An example week: seven days are ticked off, the website goes live and the first enquiry comes in`,
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      state: "Live",
      enquiry: "New enquiry",
      from: "From your contact form",
    },
  },

  trust: searchAscent.trust,

  /**
   * What the lack of a proper website costs (LookedUp.tsx): two examples that both
   * end with somebody else getting the call.
   */
  looked: {
    heading: ["People look you up before they call.", "What do they find today?"],
    line: "If your website is old, half-finished or missing, they call the next name on the list.",
    /** Mountain chains at night, AI-generated. */
    image: "/search-ascent/ranges-night.webp",
    google: {
      title: "When they find you on Google",
      query: "your business",
      name: "Your Business",
      kind: "Bookkeeper",
      rows: [
        { icon: "clock", what: "Opening hours", state: "Added", ok: true },
        { icon: "image", what: "Photos", state: "Added", ok: true },
        { icon: "globe", what: "Website", state: "Missing", ok: false },
      ],
      gap: "Nothing to click, so they go back",
    },
    website: {
      title: "When they open your website",
      address: "yourbusiness.com",
      headline: "Welcome to our new website",
      soon: "More coming soon",
      rows: [
        { icon: "calendar", what: "Last updated", state: "3 years ago" },
        { icon: "responsive", what: "On a phone", state: "Hard to read" },
        { icon: "mail", what: "Contact form", state: "Doesn't send" },
      ],
      gap: "Not sure you're still open, so they leave",
    },
    rival: { name: "Competitor 1", gets: "Gets the call" },
    cta: { label: "Fix this in a week", href: `#${BOOK_ID}` },
  },

  /**
   * Why the website never gets done, in the owner's own shoes (WhyItDrags.tsx; owner,
   * 30 Dec 2026: "you have a business to run, marketing seems like a big deal", the
   * elephant in the room). Each card is a little scene of its own: a year of
   * notifications, questions crashing into a pile, and one calm list.
   */
  drags: {
    heading: ["Your website shouldn't be", "the elephant in the room."],
    line: ["Everyone knows it needs doing.", "Nobody brings it up."],
    busy: {
      title: "You have a business to run",
      body: "Customers come first, as they should. The website waits for a quiet week that never comes.",
      image: "/home/glacier-dark.webp",
      caption: "Your phone",
      /** One for the reminder, then one for each thing that comes in: phone.module.css counts on five and four. */
      months: ["January", "March", "June", "September", "December"],
      reminder: { icon: "globe", title: "Sort out the website", text: "Reminder from January" },
      /** In the order they come in. */
      arrivals: [
        { icon: "mail", title: "New message", text: "Can you come Monday?" },
        { icon: "receipt", title: "Invoice due", text: "Pay the supplier" },
        { icon: "calendar", title: "Two new jobs", text: "Both need a quote" },
        { icon: "clock", title: "3 missed calls", text: "Call them back today" },
      ],
    },
    big: {
      title: "Marketing feels like a big deal",
      body: "SEO, hosting, ads, who to trust. The more you read, the bigger it gets, so you close the laptop.",
      image: "/book-a-call/snow-night.webp",
      caption: "Sunday, 11pm",
      /** The order they fall in. A changed question needs scripts/bake-pile.mjs. */
      questions: ["Do I need SEO?", "Which platform?", "Hosting?", "Who writes it all?", "Ads?", "Is my logo OK?", "How much?", "Who can I trust?", "A blog?"],
      last: "Where do I even start?",
    },
    ours: {
      title: "One form, and it's off your list",
      body: `You answer a few questions. We write, design and build it, and it's live in ${week.delivery}.`,
      image: "/home/ice-night.webp",
      caption: "With us",
      task: "Sort out the website",
      done: "Done",
      rows: [
        { who: "You", what: "Answer one short form" },
        { who: "Us", what: "Write every page" },
        { who: "Us", what: "Design it for you" },
        { who: "Us", what: "Build it and test it" },
      ],
      live: `Live in ${week.delivery}`,
    },
    /** content/testimonials-data.ts */
    quote: "cody-atherton",
  },

  /** What the price buys, shown (WeekEverything.tsx). The three websites are real clients'; the rest is the made-up bookkeeper. */
  everything: {
    heading: ["Everything a small business website needs,", "done for you in one week"],
    cta: book,
    cards: {
      website: {
        title: `Up to ${week.pages} pages, designed for you`,
        line: "In your colours, with your photos",
        worth: `${week.price}, one time`,
        image: "/search-ascent/ranges-day.webp",
        /** Left, right, front. */
        shots: [
          { src: "/search-ascent/sites/katie-hailey.webp", alt: "Katie Hailey's website" },
          { src: "/search-ascent/sites/tennilytics.webp", alt: "The Tennilytics website" },
          { src: "/search-ascent/sites/redwolf-electrical.webp", alt: "The Redwolf Electrical website" },
        ],
      },
      words: {
        title: "Every word written",
        line: "From one short form",
        image: "/search-ascent/ridge-ranges.webp",
        kicker: "Homepage",
        article: "Bookkeeping for law firms, at one fixed price",
        list: {
          title: "Your pages",
          rows: [
            { icon: "file-text", label: "Home", status: "Written", done: true },
            { icon: "file-text", label: "Services", status: "Written", done: true },
            { icon: "file-text", label: "Prices", status: "Written", done: true },
            { icon: "file-text", label: "About", status: "Writing" },
          ],
        },
      },
      edit: {
        title: "Easy to change yourself",
        line: "No developer needed",
        image: "/search-ascent/ranges-dusk.webp",
        panel: "Your prices",
        row: { label: "Monthly bookkeeping", to: "€280" },
        others: [
          { label: "Yearly accounts", value: "€600" },
          { label: "First call", value: "Free" },
        ],
        saved: "Saved. It's live.",
      },
      enquiries: {
        title: "One place to send everyone",
        line: "And every enquiry lands in your inbox",
        image: `${pictures}/week-route.webp`,
        sources: [
          { icon: "search", text: "Google" },
          { icon: "image", text: "Instagram" },
          { icon: "mail", text: "Your emails" },
          { icon: "card", text: "Your business card" },
        ],
        site: "Your website",
        enquiry: "New enquiry",
        from: "In your inbox",
      },
      profile: {
        title: "Google Business Profile audit",
        line: "What to fix so more people call",
        image: "/search-ascent/ranges-night.webp",
        panel: "Your profile",
        rows: [
          { icon: "clock", label: "Opening hours", status: "Good", done: true },
          { icon: "image", label: "Photos", status: "Good", done: true },
          { icon: "tags", label: "Categories", status: "Fix this" },
          { icon: "globe", label: "Website link", status: "Added", done: true },
        ],
      },
      changes: {
        title: `${rounds} rounds of changes`,
        line: "On the Thursday and the Friday",
        image: "/search-ascent/ranges-day.webp",
        panel: "Your notes",
        rows: [
          { icon: "image", label: "Use our office photo", status: "Done", done: true },
          { icon: "type", label: "Shorter heading", status: "Done", done: true },
          { icon: "palette", label: "Darker blue", status: "Done", done: true },
        ],
      },
      support: {
        title: `${support} of free support`,
        line: "Real people, so just ask",
        image: "/search-ascent/ridge-ranges.webp",
        question: "Can you add our new phone number?",
        from: "Zenith Digital",
        answer: "Done, it's live on every page.",
      },
    },
  },

  /**
   * Two rows of real client websites drifting past (WeekWebsites.tsx; owner, 30 Dec
   * 2026). The pictures are the case studies' own cards. None of them was this
   * package, so nothing here may say they took a week. Left out: the ones already on this
   * page, and Hunting Brook, whose picture still shows a 2026 start date.
   */
  websites: {
    heading: "Websites we've made",
    label: "Websites we've made",
    controls: { play: "Play the slider", pause: "Pause the slider" },
    rows: [
      [
        { client: "Ameci Pizza Kitchen", image: "/case-studies/ameci-pizza-culver/card.webp" },
        { client: "Highland Fling", image: "/case-studies/highland-fling/card.webp" },
        { client: "Sunny Side Scribbles", image: "/case-studies/sunny-side-scribbles/card.webp" },
        { client: "Pressure Test Scotland", image: "/case-studies/pressure-test-scotland/card.webp" },
        { client: "Villa Maria", image: "/case-studies/villa-maria/card.webp" },
        { client: "Jim Steele", image: "/case-studies/jim-steele/card.webp" },
        { client: "BW Kitchens", image: "/case-studies/bw-kitchens/card.webp" },
        { client: "Bradsells", image: "/case-studies/bradsells/card.webp" },
      ],
      [
        { client: "Scottish Luxury Experience", image: "/case-studies/scottish-luxury-experience/card.webp" },
        { client: "Mindful Productivity", image: "/case-studies/mindful-productivity/card.webp" },
        { client: "Bonnie Barbers", image: "/case-studies/bonnie-barbers/card.webp" },
        { client: "Kevan Christie", image: "/case-studies/kevan-christie/card.webp" },
        { client: "LMF HR", image: "/case-studies/lmf-hr/card.webp" },
        { client: "The House Painter's Encyclopedia", image: "/case-studies/house-painters-encyclopedia/card.webp" },
        { client: "ATW Trucking", image: "/case-studies/atw-trucking/card.webp" },
        { client: "Readmedial", image: "/case-studies/readmedial/card.webp" },
      ],
    ],
  },

  /**
   * The week in three phases, beside a real website of ours being rebuilt
   * (WeekRebuild.tsx). The phases say how we build yours. About Techtonnik's website say
   * only what content/case-studies.ts does: its refresh and move took one week.
   * "Yours" in the heading follows on from the websites above it.
   */
  days: {
    heading: ["How we build yours in\u00a0a\u00a0week,", "day by day"],
    alt: "Techtonnik's real homepage being rebuilt: first in outline, then the words, then its colours, then the graphics and projects, then on a phone, then live",
    you: "Your part",
    preview: "Private link",
    day: "Day {n} of 7",
    live: "Live",
    controls: { play: "Play the replay", pause: "Pause the replay", replay: "Play it again" },
    phases: [
      { days: "Days 1 and 2", title: "We write and design", body: "Your form becomes the words. Then your colours, your logo and your photos go in.", you: "Nothing at all" },
      { days: "Days 3 to 5", title: "We build, you check", body: `Every page gets built. You see it on Thursday, and get ${rounds}\u00a0rounds of changes.`, you: "Check Thursday, approve Friday" },
      { days: "Days 6 and 7", title: "We test and launch", body: "Checked on phones, on your own domain, and set up for Google and AI search.", you: "Send people the link" },
    ],
    site: {
      address: "techtonnik.com",
      href: "/case-studies/techtonnik",
      credit: "Techtonnik's real website.",
      fact: "Its refresh and move took us 1 week.",
      /** Its homepage as it went live, the same with its graphics taken out, on a phone, and its wallpaper. */
      page: `${pictures}/techtonnik-page.webp`,
      plain: `${pictures}/techtonnik-plain.webp`,
      phone: `${pictures}/techtonnik-phone.webp`,
      wallpaper: `${pictures}/techtonnik-wallpaper.webp`,
    },
    cta: book,
  },

  /**
   * Why a website at all (WhyWebsite.tsx). The scenes are made up. The numbers are
   * real, read on 30 Dec 2026, and say only what their source says:
   * - $521k: content/case-studies.ts, Scottish Luxury Experience. It took ads as well.
   * - 42%: citations in about 200,000 local searches on ChatGPT and Google's AI.
   * - 39% and 54%: surveys of people in the US. DreamHost sells hosting.
   * Never write that ads "convert more" with a website: we have no source for that.
   */
  why: {
    heading: ["Why get a website?", "It makes everything else you do pay off."],
    line: "Four things you may already be doing, with and without one.",
    day: "/search-ascent/ranges-day.webp",
    night: `${pictures}/ranges-after-dark.webp`,
    photo: `${pictures}/garden-bench.webp`,
    states: ["Without a website", "With a website"],
    items: [
      {
        kind: "ad",
        when: "You pay for an ad",
        example: "Garden design near you",
        without: { title: "It opens your Instagram", text: "They scroll a little, then leave." },
        with: { title: "It opens a page about just that", text: "They read it and ask for a quote." },
        stat: { value: "$521k", text: "in booked trips in 7 months, from ads to a website we built", by: "The Scottish Luxury Experience, with ads by MOD Digital", href: "/case-studies/scottish-luxury-experience" },
      },
      {
        kind: "ai",
        when: "Someone asks ChatGPT",
        example: "Who designs small gardens near me?",
        without: { title: "It has nothing of yours to read", text: "So it talks about somebody else." },
        with: { title: "It can learn from your website", text: "What you do, where, and what it costs." },
        stat: { value: "42%", text: "of the sources AI uses for local searches are businesses' own websites", by: "BrightLocal, 2026", href: "https://www.brightlocal.com/research/local-ai-visibility-study/" },
      },
      {
        kind: "friend",
        when: "A friend recommends you",
        example: "You should call them, they did our garden",
        without: { title: "They look you up and find nothing", text: "Now they're not so sure." },
        with: { title: "They see your work and your prices", text: "And a button to get in touch." },
        stat: { value: "39%", text: "of people have turned a local business down because it had no website", by: "DreamHost, US survey, 2026", href: "https://www.dreamhost.com/blog/dreamhost-2026-local-business-trust-index/" },
      },
      {
        kind: "review",
        when: "You get a great review",
        example: "New review",
        without: { title: "They look for your website", text: "There isn't one, so it ends there." },
        with: { title: "They click through to your website", text: "And the review has done its job." },
        stat: { value: "54%", text: "of people go to the business's website after reading good reviews", by: "BrightLocal, US survey, 2026", href: "https://www.brightlocal.com/research/local-consumer-review-survey/" },
      },
    ],
  },

  /** What goes on the five pages, for four kinds of business (FivePages.tsx). Plans, so no invented facts in them. */
  fivePages: {
    heading: [`Is ${week.pages} pages enough?`, "For most small businesses, yes."],
    line: "Pick what you do, and see how we'd use them.",
    pick: "What you do",
    sets: [
      {
        label: "Trades",
        pages: [
          { name: "Home", job: "What you do, where, and how to reach you", blocks: [{ kind: "photo", text: "Your best job" }, { kind: "line", icon: "map-pin", text: "The areas you cover" }, { kind: "quote", text: "What a customer says" }, { kind: "button", text: "Get a quote" }] },
          { name: "Services", job: "Every job you take on, in plain words", blocks: [{ kind: "rows", icon: "wrench", text: "What you do", rows: ["The big jobs", "The small jobs", "Emergencies"] }, { kind: "button", text: "Ask about a job" }] },
          { name: "Our work", job: "Photos that do the convincing", blocks: [{ kind: "grid", text: "Before and after" }, { kind: "line", icon: "clock", text: "How long each one took" }] },
          { name: "About", job: "Who turns up at the door", blocks: [{ kind: "person", text: "You and your team" }, { kind: "rows", text: "Why people trust you", rows: ["Insurance", "Qualifications", "Guarantee"] }] },
          { name: "Contact", job: "A form they can finish on a phone", blocks: [{ kind: "form", text: "Get a quote", rows: ["Name", "What's the job?", "Phone"] }, { kind: "button", text: "Send" }, { kind: "line", icon: "clock", text: "Opening hours" }] },
        ],
      },
      {
        label: "Lawyers and accountants",
        pages: [
          { name: "Home", job: "Who you help, and with what", blocks: [{ kind: "photo", icon: "users", text: "You with a client" }, { kind: "line", icon: "briefcase", text: "Who you work with" }, { kind: "quote", text: "What a client says" }, { kind: "button", text: "Ask a question" }] },
          { name: "Services", job: "What you handle, one by one", blocks: [{ kind: "rows", icon: "file-text", text: "What we handle", rows: ["Your main service", "The one after that", "One-off advice"] }, { kind: "button", text: "Tell us what you need" }] },
          { name: "Prices", job: "How you charge, so nobody has to guess", blocks: [{ kind: "rows", icon: "receipt", text: "What it costs", rows: ["Fixed prices", "Monthly plans", "First call"] }, { kind: "line", icon: "answer", text: "What's not included" }] },
          { name: "About", job: "The people they'll be talking to", blocks: [{ kind: "person", text: "You and your team" }, { kind: "rows", text: "Why people trust you", rows: ["Qualifications", "Memberships", "Experience"] }] },
          { name: "Contact", job: "An easy first step", blocks: [{ kind: "form", text: "Ask a question", rows: ["Name", "How can we help?", "Email"] }, { kind: "button", text: "Send" }, { kind: "line", icon: "map-pin", text: "Where your office is" }] },
        ],
      },
      {
        label: "Coaches and trainers",
        pages: [
          { name: "Home", job: "Who it's for, and what changes", blocks: [{ kind: "photo", icon: "users", text: "You with a client" }, { kind: "line", icon: "check", text: "Who you're right for" }, { kind: "quote", text: "What a client says" }, { kind: "button", text: "Ask about a session" }] },
          { name: "Sessions", job: "What a session is like", blocks: [{ kind: "rows", icon: "clock", text: "Ways to work with you", rows: ["One-to-one", "Small groups", "Online"] }, { kind: "button", text: "Which one suits me?" }] },
          { name: "Prices", job: "One look and they know", blocks: [{ kind: "rows", icon: "receipt", text: "What it costs", rows: ["Single session", "Monthly", "First session"] }, { kind: "line", icon: "calendar", text: "How to cancel or move" }] },
          { name: "About", job: "Your story, kept short", blocks: [{ kind: "person", text: "You" }, { kind: "rows", text: "Why people trust you", rows: ["Your training", "How you work", "Who you've helped"] }] },
          { name: "Contact", job: "The first message made easy", blocks: [{ kind: "form", text: "Say hello", rows: ["Name", "What's your goal?", "Email"] }, { kind: "button", text: "Send" }, { kind: "line", icon: "map-pin", text: "Where you train" }] },
        ],
      },
      {
        label: "Consultants",
        pages: [
          { name: "Home", job: "The problem you solve, in one line", blocks: [{ kind: "photo", icon: "user", text: "A good photo of you" }, { kind: "line", icon: "building", text: "Who you've worked with" }, { kind: "quote", text: "What a client says" }, { kind: "button", text: "Talk to me" }] },
          { name: "Services", job: "What they can hire you for", blocks: [{ kind: "rows", icon: "briefcase", text: "Ways to work together", rows: ["A project", "Every month", "One day"] }, { kind: "button", text: "Tell me about yours" }] },
          { name: "Results", job: "Work you can talk about", blocks: [{ kind: "rows", icon: "chart", text: "One project at a time", rows: ["What was wrong", "What you did", "What changed"] }, { kind: "quote", text: "The client, in their words" }] },
          { name: "About", job: "Why you, and not a bigger firm", blocks: [{ kind: "person", text: "You" }, { kind: "rows", text: "Why people trust you", rows: ["Where you've worked", "Talks and articles", "How you work"] }] },
          { name: "Contact", job: "A short way in", blocks: [{ kind: "form", text: "Start a project", rows: ["Name", "What do you need?", "Email"] }, { kind: "button", text: "Send" }, { kind: "line", icon: "clock", text: "When you'll reply" }] },
        ],
      },
    ],
    more: { text: `Need more? ${zenith.name} has up to ${zenith.pages} pages for ${zenith.price}, once.`, label: "Compare the packages", href: "/pricing" },
  },

  /**
   * This package beside the two other ways a small business gets a website
   * (WaysToGetOne.tsx). Keep it fair to both. The freelancer's price is Whito's UK
   * range, converted; the rest is how each one works, with no invented figures.
   */
  ways: {
    heading: ["Do it yourself, hire a freelancer,", "or have it done in a week?"],
    caption: `${week.name} compared with a website builder and a freelancer`,
    question: "Question",
    pick: "Compare with",
    image: "/search-ascent/ranges-night.webp",
    options: [week.name, "Website builder", "Freelancer"],
    rows: [
      { icon: "receipt", what: "What does it cost?", cells: [`${week.price}, once`, "The yearly plan, and your evenings", `Usually ${freelancer}`] },
      { icon: "pen", what: "Who writes it?", cells: ["We do, from one short form", "You do, or its AI does and you fix it", "Usually you"] },
      { icon: "palette", what: "Who designs it?", cells: ["We do, for your business", "You do, from a template", "They do"] },
      { icon: "calendar", what: "When is it live?", cells: [`In ${week.delivery}`, "When you find the time", "Depends on how busy they are"] },
      { icon: "support", what: "Who helps you after?", cells: [`We do, free for ${support}`, "Help articles and a support chat", "They do, if you agreed on it"] },
      { icon: "check", what: "Best if", cells: ["You want it done and off your list", "You have the time and enjoy it", "You want one person for years"] },
    ],
    note: `Domain and hosting are extra whichever you pick. With us they're about ${weekRunningCost}. Freelancer prices are for 5 pages in the UK, converted to euros.`,
    source: { label: `Source: ${marketSources.whito.name}, 2026`, href: marketSources.whito.href },
  },

  /** Real projects that were quick. None of them was this package, and the line under them says so. */
  results: {
    heading: "Quick is normal for us.",
    intro: "Real websites, and how long each one took.",
    panelImage: caseStudies.panelImage,
    items: [
      {
        client: "Techtonnik",
        slug: "techtonnik",
        logo: "/logos-white/techtonnik.png",
        thumb: "/portfolio-blocky/techtonnik.webp",
        liveUrl: "https://www.techtonnik.com",
        title: "A software company's website, refreshed and moved to custom code",
        stats: [
          { value: "1 week", label: "Refresh included" },
          { value: "Every URL", label: "Kept, with the same titles" },
        ],
      },
      {
        client: "Katie Hailey",
        slug: "katie-hailey",
        logo: "",
        thumb: "/portfolio-blocky/katie-hailey.webp",
        liveUrl: "https://www.katiehailey.com",
        title: "Yoga, sound healing and retreats, with event booking she runs herself",
        stats: [
          { value: "1.5 weeks", label: "From her design to a live website" },
          { value: "Built in", label: "Booking for classes and retreats" },
        ],
      },
      {
        client: "Pressure Test Scotland",
        slug: "pressure-test-scotland",
        logo: "",
        thumb: "/portfolio-blocky/pressure-test-scotland.webp",
        liveUrl: "https://www.pressuretestscotland.co.uk",
        title: "A water mains tester whose quote form is the first thing you see",
        detail: "Every service has its own page, and every quote request is stored, not just emailed. Built with Wellington Web Co.",
        stats: [
          { value: "3 weeks", label: "From brief to launch" },
          { value: "1 form", label: "On the first screen" },
        ],
      },
      {
        client: "Just Stay",
        slug: "just-stay",
        logo: "",
        thumb: "/portfolio-blocky/just-stay.webp",
        liveUrl: "https://www.juststaytoday.co.uk",
        title: "Short stays for guests, and a steady way to sign up landlords",
        detail: "Guests book direct, landlords leave their details, and the list of properties keeps itself up to date.",
        stats: [
          { value: "4 weeks", label: "Kickoff to launch" },
          { value: "2 in 1", label: "Guest bookings and landlord enquiries" },
        ],
      },
      {
        client: "STiLBY",
        slug: "stilby",
        logo: "/logos-white/stilby.png",
        thumb: "/portfolio-blocky/stilby.webp",
        liveUrl: "https://www.stilby.eu",
        title: "Made-to-measure facade pieces for architects, ready for two new markets",
        detail: "They make decorative elements for buildings, inside and out. A catalogue, their projects and a page for architects, built to take them into Montenegro and Slovakia.",
        stats: [
          { value: "2 weeks", label: "To launch" },
          { value: "3", label: "Languages" },
          { value: "2", label: "New markets" },
        ],
      },
    ],
    source: `These were custom projects, priced on their own. ${week.name} is the smaller version, at a fixed price.`,
  },

  clients: {
    ...searchAscent.clients,
    videos: [
      { id: "flynn-blackie", pick: 1 },
      { id: "jack-shorrock", pick: 1 },
      { id: "john-smyth", pick: 0 },
    ],
    written: {
      ...searchAscent.clients.written,
      /** One row: the ones about speed and being easy to work with come first. */
      rows: [
        [
          { id: "cody-atherton" },
          { id: "evy-hansen" },
          { id: "ben-hall" },
          { id: "marko-georgievski", n: 1 },
          { id: "anna-magyulan", n: 2 },
          { id: "bates-green", n: 1 },
          { id: "traci-alexander", n: 1 },
          { id: "erin-camp" },
        ],
      ],
    },
  },

  /** Who the client is, never how we work (owner, 30 Dec 2026: each line has to define his ideal client). */
  fit: {
    heading: "Is this for you?",
    image: "/home/rock-night.webp",
    good: {
      label: "You're a great fit if",
      points: [
        { icon: "briefcase", text: "You run a small business that sells a service" },
        { icon: "handshake", text: "Most of your work comes from word of mouth" },
        { icon: "globe", text: "You want to stop apologising for not having a website" },
        { icon: "clock", text: "You have no time to build one yourself" },
        { icon: "receipt", text: "One new client would pay for it" },
      ],
    },
    not: {
      label: "It's not for you if",
      points: [
        { text: "You need more pages, bookings or automations", instead: `That's ${zenith.name}, ${zenith.price} once` },
        { text: "You want to sell products online", instead: `Shops start at ${zenith.price}` },
        { text: "You want to climb on Google every month", instead: `That's ${ascent.name}, ${priceLine(ascent)}` },
        { text: "You need it by tomorrow" },
        { text: "You want to design it yourself" },
      ],
    },
  },

  goodbye: {
    lead: "Say goodbye to",
    items: ["chasing your designer", "writing it all yourself", "a half-finished website", "surprise invoices", "next month, maybe"],
  },

  pricing: {
    heading: ["One website.", "One price."],
    line: `${week.price} once. No monthly fee to us.`,
    image: "/home/glacier-dark.webp",
    /** Four starts a month, because we build one at a time (owner). */
    tag: `${perMonth} a month, one at a time`,
    /** Under the button, down to the guarantee. */
    guarantee: { label: "Late? You get your money back.", href: `#${GUARANTEE_ID}` },
    main: {
      name: week.name,
      line: "Written, designed, built and live.",
      price: week.price,
      per: week.per,
      under: "Paid upfront. The website is yours.",
      cta: book,
      lists: [
        { title: "Your website", points: [`Up to ${week.pages} pages`, "Every word written for you", `Live in ${week.delivery}`] },
        { title: "And with it", points: ["Google Business Profile audit", `${rounds} rounds of changes`, `${support} of free support`] },
      ],
      note: { title: "What you pay for yourself", body: `Your domain and hosting, about ${weekRunningCost}, in your own name.` },
    },
    side: {
      plan: undefined as string | undefined,
      name: "Want to be found on Google?",
      line: `${ascent.name}: a bigger website, then monthly work.`,
      price: ascent.price,
      per: ascent.per,
      under: "Website included. 6-month minimum.",
      cta: { label: "See how it works", href: websiteAndSeoPath },
      lists: [
        { title: "Everything here, plus", points: [`Up to ${ascent.pages} pages`, "4 new pages and articles a month", "Domain and hosting"] },
      ],
      note: { title: "Only need a bigger website?", body: `${zenith.name} has up to ${zenith.pages} pages for ${zenith.price}, once.` },
    },
    terms: [
      { title: "What we need from you", body: "One short form, your logo and a few photos." },
      { title: `When the ${days} days start`, body: "On a Monday we agree on, once your answers and photos are in." },
      { title: "After launch", body: `${support} of free support. You can edit it yourself, no developer needed.` },
    ],
  },

  included: {
    heading: ["All of this,", `for ${week.price}`],
    prev: "Previous cards",
    next: "Next cards",
    items: [
      { icon: "responsive", title: "A new website", body: `Up to ${week.pages} pages, on Wix Studio or custom built.` },
      { icon: "pen", title: "Every word written", body: "From one short form you fill in." },
      { icon: "form", title: "A contact form", body: "Every enquiry lands in your inbox." },
      { icon: "search", title: "Ready for Google and AI", body: "Page titles and descriptions, set up." },
      { icon: "map-pin", title: "Google Business Profile audit", body: "What to fix so more people call you." },
      { icon: "gauge", title: "Works on every phone", body: "Checked before it goes live." },
      { icon: "brush", title: "Easy to edit yourself", body: "Text and photos, no developer needed." },
      { icon: "refresh-cw", title: `${rounds} rounds of changes`, body: "On the Thursday and the Friday." },
      { icon: "support", title: `${support} of support`, body: "Free, from the day it's live." },
      { icon: "key-round", title: "It's all yours", body: "The website, the words and the domain." },
    ],
  },

  /** The deadline promise (WeekGuarantee.tsx). Its window shows the case where we miss. */
  guarantee: {
    heading: [`Not live in ${week.delivery}?`, "You get your money back."],
    line: `All ${refund} of it, and we still finish your website. ${starts}`,
    cta: book,
    image: "/book-a-call/snow-night.webp",
    window: {
      alt: `An example of a missed deadline: on day ${days + 1} the website isn't live yet, the full ${refund} goes back, and we finish it anyway`,
      title: `Day ${days + 1}`,
      rows: [
        { icon: "globe", what: "Your website", state: "Not live yet" },
        { icon: "receipt", what: "Your refund", state: "Sent", done: true },
        { icon: "pen", what: "We keep building", state: "Free", done: true },
      ],
      total: "What it cost you",
      why: "And the website is still yours",
      price: week.price,
      free: "€0",
    },
    terms: {
      text: "The clock stops while we wait for your feedback or your domain login.",
      label: "Read the terms",
      href: "/terms",
    },
  },

  promise: {
    title: "What we promise, and what a week can't do",
    ours: [
      `One price, ${week.price}, and no monthly fee to us`,
      "Every page written from your answers",
      "One website at a time, so yours gets the whole week",
    ],
    nobody: "A week can't put you at the top of Google. We set your pages up for it, and climbing takes monthly work.",
  },

  /** The schema on the page is built from these, so the two always match. */
  faq: {
    heading: ["Before you book,", "you're probably asking"],
    ctas: [],
    items: [
      {
        q: "Can a good website really be built in a week?",
        a: `Yes, when it's small and the words are ready. That's why it stops at ${week.pages} pages, why we write the words ourselves from your answers, and why we build one website at a time.`,
      },
      {
        q: "What do you need from me?",
        a: "One short form about your business, your logo and photos, and access to your domain if you have one. Then you look through the website on the Thursday and the Friday, and tell us what to change.",
      },
      {
        q: "What if I don't like the design?",
        a: `You see the whole website on the Thursday, and you have ${rounds} rounds of changes before it goes live. It also helps to show us a few websites you like on the call, so the first version is already close. The refund is for being late, not for a change of taste, so look through our websites first and check you like how we design.`,
      },
      {
        q: "I already have a website. What happens to it?",
        a: "It stays online while we build the new one on a private link. When the new one is ready, we point your domain to it. You keep the same domain and the same email address.",
      },
      {
        q: "What if I don't have good photos?",
        a: "Photos from your phone are fine, as long as they're sharp and taken in daylight. If you have none, tell us on the call and we'll choose stock photos that suit your business.",
      },
      {
        q: `When do the ${days} days start?`,
        a: `${starts} We build ${perMonth} a month, one at a time, and pick your Monday on the call.`,
      },
      {
        q: "What if you're late?",
        a: `You get all ${refund} back, and we still finish the website. The clock only stops while we wait for something from you, such as your feedback or your domain login.`,
      },
      {
        q: "How much does a 5-page website cost?",
        a: `With us, ${week.price}, once. That covers up to ${week.pages} pages, the writing, the design, the build and ${support} of support. Your domain and hosting are extra, about ${weekRunningCost}, paid by you and in your own name. There's no monthly fee to us.`,
      },
      {
        q: "Can I change the website myself later?",
        a: "Yes. You can edit the text and photos without a developer, whether it's built on Wix Studio or in custom code.",
      },
      {
        q: "What if I need more than 5 pages?",
        a: `Then ${zenith.name} is the better fit: up to ${zenith.pages} pages in ${zenith.delivery} for ${zenith.price}, with bookings and automations connected. Tell us what you need on the call and we'll say which one it is.`,
      },
      {
        q: "Will it show up on Google?",
        a: `We set up the page titles and descriptions so Google and AI tools can tell what you do. For searches a lot of businesses want, that's only the start: ${ascent.name} adds the monthly work, for ${priceLine(ascent)} with the website included.`,
      },
    ],
  },

  booking: {
    ...searchAscent.booking,
    heading: ["Pick a time.", "Then pick your Monday."],
    line: "In a free 20-minute call, we'll:",
    learn: [
      { icon: "check", text: `Check it fits in ${week.pages} pages` },
      { icon: "calendar", text: "Agree on your Monday" },
      { icon: "form", text: "Send you the form" },
    ],
    message: {
      ...searchAscent.booking.message,
      plan: {
        label: "Which website",
        none: "Choose one",
        options: [
          { id: "week", label: week.name, price: priceLine(week) },
          { id: "zenith", label: zenith.name, price: priceLine(zenith) },
          { id: "ascent", label: ascent.name, price: priceLine(ascent) },
          { id: "unsure", label: "Not sure yet", price: "" },
        ],
      },
      message: { label: "How can we help?", placeholder: "What you do, and when you'd like it live." },
    },
    ticks: ["No obligation", "Fixed price", "No monthly fee"],
  },

  /** Phones only, once the hero is gone (PriceBar.tsx). */
  bar: { price: priceLine(week), note: `live in ${week.delivery}`, cta: book },
};

/** The package in one sentence, for pages that point here. */
export const weekSentence = packageSentences.week;
