import type { AuditProposalPage } from "./types";

/**
 * Expedite (expediteps.com), a UK multidisciplinary construction consultancy
 * with six offices. An audit of the current site and a one-project proposal,
 * presented by Josh on 2 December 2026. Built from the owner's brief
 * (~/Desktop/expedite-proposal-brief.md) on the Woodstone 024 / ASPIRE-USA
 * template: severity badges, a computed score, the offer. UK English, GBP.
 *
 * NO PLATFORM IS NAMED ON THE PAGE, not even the one they're on: the
 * platform is agreed at kick-off. The "what we need" access line says
 * "your current website" for that reason.
 *
 * CHECKED AGAINST THE LIVE SITE, 1 Dec 2026, one page at a time (the six in
 * the brief, plus one project page, the News page and one article). Where the
 * brief and the site disagreed, the copy follows the site:
 *   - Homepage: 58 requests and about 14 MB (brief: 56, 14.3 MB); the two
 *     big photos are 1.8 MB and 2.2 MB; code and styles load from three
 *     outside services, not four (analytics waits for cookie consent).
 *   - Swansea has no phone number either: three offices without one.
 *   - Phone numbers are written two ways, not three.
 *   - 19 projects, not 18.
 *   - Project pages DO have a completion date, disciplines and a
 *     description; the client is named on one of three opened, none has a
 *     value. Finding 4 now says so.
 *   - The News page lists 137 dated posts; only the homepage's three and
 *     the article we opened have no date. Finding 6 now says so.
 *   - The cookie panel's "Manage {vendor_count} vendors" is in the code but
 *     hidden (display: none), so visitors never see it: dropped. In its
 *     place, what visitors do see: until marketing cookies are accepted, the
 *     Contact page's office list overlaps and a consent box covers two
 *     addresses.
 *   - Offices span Wales, the South West and the Midlands (Birmingham).
 *
 * SPEED. PageSpeed Insights couldn't load the site ("Unable to resolve"),
 * so finding 1 quotes Lighthouse, the engine PageSpeed runs on, in its phone
 * test: 76, main image after 3.9 s (Lighthouse 12.8.2, 1 Dec 2026). The
 * desktop run was stopped by an interstitial from the host and isn't quoted.
 *
 * Screenshots in /proposals/expedite/ were captured the same day: two from
 * that Lighthouse report, two from the Contact page.
 */

const EMAIL = { label: "Email us", href: "mailto:hello@thezenithdigital.com" };
const ASSETS = "/proposals/expedite";

export const expedite: AuditProposalPage = {
  kind: "audit",
  slug: "expedite-vk5fv",
  client: "Expedite",
  lang: "en-GB",
  // The offer: £1,500, "valid for 30 days from the date above" (2 December 2026).
  tracking: { value: 1500, currency: "GBP", expiresOn: "2027-01-01" },
  meta: {
    title: "Expedite - Website audit and proposal | Zenith Digital",
    description:
      "What's holding expediteps.com back, and a new site that wins work across six offices: faster, easier to find on Google, and built to turn visits into enquiries.",
    ogTitle: "Expedite: a website that matches the work",
    ogLocale: "en_GB",
  },

  labels: {
    jump: "Contents",
    severity: { critical: "Critical", high: "High", medium: "Medium" },
    seen: "What we saw",
    why: "Why it matters",
    proposal: "What we'd do",
    duration: "Timeline",
    price: "Price",
    mobileBar: "See the proposal",
    missingImage: "[Image to follow]",
    readCaseStudy: "Read the case study",
  },

  hero: {
    eyebrow: "Website audit and proposal",
    heading: "Expedite: a website that matches the work",
    lead: "Your projects, accreditations and six offices are a strong story. The website doesn't tell it yet: it's slow to load, hard to find on Google for the services you sell, and makes it harder than it should be to get in touch. Here's what we found, and what we'd build.",
    meta: [
      { label: "Prepared for", value: "The Expedite team" },
      { label: "Date", value: "2 December 2026" },
      { label: "Prepared by", value: "Pavle and Josh, Zenith Digital" },
    ],
    primaryCta: { label: "See the proposal", href: "#proposal" },
    secondaryCta: EMAIL,
  },

  summary: {
    id: "summary",
    heading: "In short",
    body: [
      "Expedite has what most consultancies wish their website showed: real projects, recognised accreditations and offices across Wales, the South West and the Midlands. The current site hides it behind heavy pages, brand-only page titles and a contact route with no phone link or email. A faster site, organised around your services and locations, fixes all three.",
    ],
    points: [
      "The homepage downloads around 14 MB before it settles.",
      "Main page titles are just the page name and \"Expedite\", with no service or town.",
      "No tappable phone number and no email address on any page we checked.",
    ],
    fixesHeading: "Already working",
    fixes: [
      "Seven professional accreditations on every page",
      "19 real projects with photography",
      "30 named team members and six office addresses",
    ],
  },

  stats: {
    id: "at-a-glance",
    heading: "At a glance",
    items: [
      { value: "14 MB", label: "downloaded by the homepage, with two photos over 1.8 MB each" },
      { value: "0", label: "meta descriptions on the six pages we checked" },
      { value: "0", label: "tap-to-call links, across six offices" },
      { value: "10 of 17", label: "homepage images without alt text" },
    ],
  },

  findings: {
    id: "findings",
    heading: "What we found",
    intro: "Ordered by how much each one costs you in enquiries.",
    items: [
      {
        id: "finding-1",
        number: "Finding 1",
        title: "A homepage that's heavy to load",
        severity: "high",
        tag: "Speed",
        seen: [
          "The homepage made 58 requests and downloaded around 14 MB in our test. Two photos are over 1.8 MB each (image008.jpg at 1.8 MB, a project photo at 2.2 MB), and code and styles load from three outside services.",
          "In Google's Lighthouse test on a simulated phone, the homepage scored 76 out of 100 for performance, and its main image took 3.9 seconds to appear.",
        ],
        why: [
          "Clients and their teams check consultants on their phones, often on site. A slow first page gets closed before your projects are seen, and Google uses page speed in how it ranks.",
        ],
        proposal: [
          [
            "Images resized and compressed automatically, at the size each screen needs",
            "Only the scripts the site actually uses",
            "A target of 90+ on Google's PageSpeed test before launch",
          ],
        ],
        evidence: [
          {
            src: `${ASSETS}/speed-score.webp`,
            alt: "Google Lighthouse result for expediteps.com on a simulated phone: performance 76, Largest Contentful Paint 3.9 seconds, Speed Index 9.0 seconds.",
            caption: "Lighthouse, phone test, 1 December 2026: 76 out of 100, main image after 3.9 seconds.",
            width: 1440,
            height: 672,
          },
          {
            src: `${ASSETS}/speed-files.webp`,
            alt: "Lighthouse's list of the heaviest files on the homepage, led by two photos of 2,239.2 KiB and 1,879.2 KiB.",
            caption: "The heaviest files on the homepage: two photos over 1.8 MB each.",
            width: 1440,
            height: 282,
          },
        ],
      },
      {
        id: "finding-2",
        number: "Finding 2",
        title: "Google can't tell what you do or where",
        severity: "high",
        tag: "SEO",
        seen: [
          "Every main page's title is the page name plus \"Expedite\" (\"Home - Expedite\", \"Services - Expedite\"). None of the six pages we checked has a meta description, and the homepage jumps from a main heading straight to small sub-headings, with no section headings in between.",
        ],
        why: [
          "People search for \"cost consultant Cardiff\" or \"structural engineer Exeter\". With no service or town in titles or headings, the site can't rank for the searches your clients actually type, and Google writes its own snippet.",
        ],
        proposal: [
          [
            "A page for each service, with titles like \"Project and Cost Management in Cardiff, Exeter and Bristol\"",
            "Office pages for each of your six locations",
            "A written title and description for every page, and clean heading structure",
          ],
        ],
      },
      {
        id: "finding-3",
        number: "Finding 3",
        title: "Getting in touch takes more effort than it should",
        severity: "high",
        tag: "Conversion",
        seen: [
          "There are no tap-to-call links and no email address on any page we checked. Swansea, Bristol and Birmingham have no phone number at all. The contact form asks visitors to tick from 11 service checkboxes, and nothing says when you'll reply.",
        ],
        why: [
          "A developer comparing consultants will call whoever is easiest to reach. Every extra step loses some of them, especially on a phone.",
        ],
        proposal: [
          [
            "Tap-to-call numbers and an email on every office",
            "A short form (name, email, what you need, which office) with a reply-time promise",
            "Contact in the header on every page",
          ],
        ],
        evidence: [
          {
            src: `${ASSETS}/contact-form.webp`,
            alt: "The contact form on expediteps.com: name, email, a row of 11 service checkboxes and a message box, with no phone number, email address or reply time beside it.",
            caption: "The contact form: 11 service checkboxes, and nothing on when you'll reply.",
            width: 1440,
            height: 633,
          },
        ],
      },
      {
        id: "finding-4",
        number: "Finding 4",
        title: "Great projects, without the proof clients look for",
        severity: "medium",
        tag: "Trust",
        seen: [
          "Each of the 19 projects has its own page with a completion date, the disciplines involved and a description. That's a strong base.",
          "But the client is named on only one of the three project pages we opened, none gives the project's value, and the projects list shows just a photo and a name. There are no client testimonials on any page we checked.",
        ],
        why: [
          "Clients buying consultancy want evidence you've done their kind of job before. \"What we delivered, for whom\" is what wins the shortlist.",
        ],
        proposal: [
          [
            "Project pages with client, sector, services provided, value and outcome",
            "Projects filtered by service as well as sector",
            "Two or three client quotes where you can get them",
          ],
        ],
      },
      {
        id: "finding-5",
        number: "Finding 5",
        title: "Small errors that undercut a quality brand",
        severity: "medium",
        tag: "Polish",
        seen: [
          "Until a visitor accepts marketing cookies, the office list on the Contact page sits on a placeholder map, with the six offices squeezed into one row and a grey consent box covering the Cardiff and Plymouth addresses.",
          "The About page says \"Expedite take the leg work out\" and \"our clients investments\". Phone numbers are written two ways (the Exeter number appears as both 01392 691 631 and 01392 691631), the Bristol address has stray commas, and the menu says \"Overview\" where the footer says \"About us\".",
        ],
        why: [
          "For a firm that sells precision, small mistakes are noticed by exactly the people you want to impress.",
        ],
        proposal: [
          [
            "Copy proofread on every page",
            "One consistent format for every address and number",
            "Office details that show for everyone, whatever they choose about cookies",
          ],
        ],
        evidence: [
          {
            src: `${ASSETS}/contact-offices.webp`,
            alt: "The Locations section of the expediteps.com Contact page before cookies are accepted: the six office addresses run together in one row over a placeholder map, with a grey box reading Click to accept marketing cookies and enable this content over the Cardiff and Plymouth addresses.",
            caption: "The Contact page before cookies are accepted: the offices overlap, and two addresses are covered.",
            width: 1440,
            height: 750,
          },
        ],
      },
      {
        id: "finding-6",
        number: "Finding 6",
        title: "News and sharing that don't work as hard as they could",
        severity: "medium",
        tag: "SEO",
        seen: [
          "Your News page lists 137 dated posts, but the three news items on the homepage show no dates, and neither does the newest article itself. It also sits at a numbered address (/4864-2/), and every page tells LinkedIn its preview image is the logo file, at 1x1 pixels.",
        ],
        why: [
          "Dated news shows the firm is active, and LinkedIn is where your clients see you. A blank preview wastes every share.",
        ],
        proposal: [
          [
            "Dated news with readable addresses",
            "A proper preview image for every page, so shares show your projects",
          ],
        ],
      },
    ],
  },

  // A row of client quotes in place of a single "similar project" (owner,
  // 1 Dec 2026). Looked up by id, never retyped; none names a platform.
  // Joshua Christie's is left out on purpose: Josh is presenting this page.
  testimonials: {
    id: "testimonials",
    heading: "What our clients say",
    quotes: ["david-connel", "david-opavski", "ben-hall"],
  },

  offer: {
    id: "proposal",
    heading: "Proposal",
    intro: "Everything above, in one project.",
    name: "A new Expedite website",
    duration: "4 weeks",
    wasPrice: "£1,950",
    price: "£1,500",
    items: [
      "Homepage, About, Contact and News, designed around your projects and accreditations",
      "A page for every service, written for the searches your clients make",
      "Office pages for all six locations, with tap-to-call numbers and directions",
      "Projects as a filterable portfolio with client, sector, scope and outcome",
      "The Team, with all 30 profiles, each linked to the services they lead",
      "All existing pages carried over or redirected, so nothing you rank for is lost",
      "Titles, descriptions, structured data and share images on every page",
      "Training for your team, plus one month of free support after launch",
    ],
    notes: [
      "£1,500 instead of £1,950, paid in three instalments of £500: to start, on approval of the homepage design, and before launch.",
      "By bank transfer, with a non-VAT invoice.",
      "Hosting and domain costs aren't included. We'll agree the platform with you at kick-off.",
      "This offer is valid for 30 days from the date above.",
    ],
  },

  handoff: {
    id: "what-gets-easier",
    heading: "What gets easier",
    body: "The changes your team and your clients notice day to day, not just on launch day.",
    points: [
      {
        lead: "Add a project once.",
        text: "Tag it with its service, sector and office, and it appears on every page it belongs to, with its share image made for you.",
      },
      {
        lead: "Upload photos straight from site.",
        text: "Images are resized and compressed automatically, so a 5 MB phone photo never slows a page down.",
      },
      {
        lead: "New starters in minutes.",
        text: "Fill in one profile and the person appears on The Team, their office page and the services they lead.",
      },
      {
        lead: "Enquiries reach the right office.",
        text: "Each enquiry says which service and office it's for, and goes straight to that office's inbox.",
      },
      {
        lead: "One tap to call or get directions.",
        text: "Every office has a tappable number, an email and a map link, so clients on site reach you in a second.",
      },
      {
        lead: "Ready for tenders and proposals.",
        text: "Accreditations, insurance and policy documents in one downloadable place, for framework, tender and proposal submissions.",
      },
    ],
  },

  // Computed from these checks (content/audits/score.ts), never typed. Each
  // was checked on the live site on 1 Dec 2026, and each area matches a
  // finding above. Credit where it's due: structured data, canonicals, the
  // accreditations, the team and the office addresses pass.
  score: {
    id: "site-score",
    heading: "Your site's score today",
    todayLabel: "Today",
    stages: { poor: "Needs work", fair: "Fair", good: "Good" },
    method: (checks) => `${checks} checks behind this review, scored out of 100.`,
    launchNote: "Every failing check above is part of the proposal below.",
    areas: [
      {
        name: "Speed",
        checks: [
          { label: "Homepage under 3 MB", status: "fail" },
          { label: "Images sized for the screen", status: "fail" },
          { label: "Scripts from few outside services", status: "partial" },
        ],
      },
      {
        name: "SEO",
        checks: [
          { label: "Descriptive page titles", status: "fail" },
          { label: "Meta descriptions", status: "fail" },
          { label: "Heading structure", status: "partial" },
          { label: "Structured data present", status: "pass" },
          { label: "Canonical tags", status: "pass" },
          { label: "Image alt text", status: "partial" },
          { label: "Share preview image", status: "fail" },
        ],
      },
      {
        name: "Conversion",
        checks: [
          { label: "Tap-to-call phone", status: "fail" },
          { label: "Email shown", status: "fail" },
          { label: "Contact in header", status: "partial" },
          { label: "Short contact form", status: "partial" },
          { label: "Reply-time promise", status: "fail" },
        ],
      },
      {
        name: "Trust",
        checks: [
          { label: "Accreditations shown", status: "pass" },
          { label: "Team shown", status: "pass" },
          { label: "Projects show client, value and outcome", status: "partial" },
          { label: "Testimonials", status: "fail" },
          { label: "Office addresses", status: "pass" },
        ],
      },
      {
        name: "Polish",
        checks: [
          { label: "Contact details readable before cookies are accepted", status: "fail" },
          { label: "Proofread copy", status: "partial" },
          { label: "Consistent contact details", status: "partial" },
          { label: "Dated news", status: "partial" },
        ],
      },
    ],
  },

  timeline: {
    id: "timeline",
    heading: "Timeline",
    rows: [
      {
        what: "Kick-off",
        description: "Platform agreed, access, content and photos gathered, page list agreed",
        when: "week 1",
      },
      {
        what: "Homepage design",
        description: "Designed from your brand and refined until approved",
        when: "weeks 1-2",
      },
      {
        what: "Build",
        description: "Service, office, project and team pages built from the approved design",
        when: "weeks 2-3",
      },
      {
        what: "Launch",
        description: "Redirects, SEO checks, training and go-live",
        when: "week 4",
      },
    ],
  },

  needs: {
    id: "what-we-need",
    heading: "What we need from you",
    items: [
      "Admin access to your current website, and access to your domain settings",
      "Logo, brand colours and fonts",
      "Project details: client, sector, scope, value and outcome where you can share them",
      "Phone and email for each office",
    ],
  },

  faq: {
    id: "questions",
    heading: "Questions",
    items: [
      {
        q: "Will we lose our Google rankings?",
        a: "Not if the move is done properly, and that's part of the job. Every existing page is carried over or redirected to its new address, and titles and structured data carry across. Pages that finally say what you do and where stand a better chance in the searches your clients make.",
      },
      {
        q: "Can our team update the site?",
        a: "Yes. Projects, team profiles, news and offices are all edited from a simple dashboard, without a developer, and we'll train your team before launch.",
      },
      {
        q: "Which platform will the site be built on?",
        a: "We'll recommend one at kick-off, once we know who will update the site and how often. Whichever it is, your team edits projects, people and news without a developer.",
      },
      {
        q: "How does payment work?",
        a: "Three instalments of £500: to start, when you approve the homepage design, and before launch.",
      },
      {
        q: "What happens after launch?",
        a: "One month of free support. After that, help is on demand, with no retainer.",
      },
    ],
  },

  close: {
    id: "next-step",
    heading: "Next step",
    body: "If this looks right, reply and we'll send the agreement and book the kick-off. Happy to walk through any of it on a call.",
    primaryCta: EMAIL,
    // The two figures from the offer, then the one company figure the other
    // proposals' closes use that doesn't name a platform ("Legend, certified
    // Wix Partner" does, so it's left out).
    stats: [
      { value: "4 weeks", label: "from kick-off to launch" },
      { value: "£1,500", label: "fixed price, in three instalments" },
      { value: "100+", label: "websites launched by Zenith Digital" },
    ],
    // Signed by both (owner, 1 Dec 2026). No photo: there's one of Pavle and
    // none of Josh, and one face beside two names would read lopsided.
    signature: ["Pavle and Josh", "Zenith Digital"],
  },
};
