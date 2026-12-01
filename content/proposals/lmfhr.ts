import { founderCore } from "../founder";
import type { AuditProposalPage } from "./types";

/**
 * LMFHR (Les Marie, Director): a consulting firm, mostly but not only for
 * home care companies (never address the clients as home care only). We
 * built more than 12 websites for its clients in 2024/2025 (testimonial
 * "les-marie").
 * Les asked on 1 Dec 2026 to restart the relationship and for a monthly fee
 * covering website and email management, including job applications.
 *
 * A care plan, not a build: $100 a month per client, billed together on the
 * 1st, paid in advance by PayPal auto-pay or wire transfer. Each extra
 * website a client adds is $50 a month more, hosting included at no charge;
 * a new website build is $750. Development $30/hour (owner, 1 Dec 2026).
 * Hosting moves to our own providers; Wix stays behind the forms and CRM.
 * The move is never priced or called a migration on the page (owner).
 * No "At a glance" section on this page (owner).
 *
 * Never name the hosting provider or the front-end framework on the page.
 * Terms (owner, 1 Dec 2026): up to 5 hours of website work per client a
 * month, then $30/hour; domain renewal included; billed by PayPal or wire;
 * 3-month minimum; email subscriptions not included. No other fine print.
 * US spelling and USD throughout.
 */

const EMAIL = { label: "Email us", href: "mailto:hello@thezenithdigital.com" };

export const lmfhr: AuditProposalPage = {
  kind: "audit",
  slug: "lmfhr-wudkf",
  client: "LMFHR",
  lang: "en",
  meta: {
    title: "LMFHR - Website and email care plan | Zenith Digital",
    description:
      "One monthly plan for every LMFHR client: faster hosting, website care, job applications and email health, billed together on the 1st.",
    ogTitle: "LMFHR care plan: websites, applications and email, looked after",
    ogLocale: "en_US",
  },
  hideSeverity: true,

  labels: {
    jump: "Contents",
    severity: { critical: "Critical", high: "High", medium: "Medium" },
    seen: "What it covers",
    why: "Why it matters",
    proposal: "How we handle it",
    duration: "Billing",
    price: "Price",
    mobileBar: "See the plan",
    missingImage: "",
  },

  hero: {
    eyebrow: "Care plan proposal",
    heading: "Every client site and inbox, looked after for one monthly fee",
    lead: "A single plan for your clients: faster hosting, website care, job applications collected in one CRM, and monthly email health checks. One invoice on the 1st, covering every client.",
    meta: [
      { label: "Prepared for", value: "Les Marie, LMFHR" },
      { label: "Date", value: "1 December 2026" },
      { label: "Prepared by", value: "Pavle Maodus, Zenith Digital" },
    ],
    primaryCta: { label: "See the plan", href: "#plan" },
    secondaryCta: EMAIL,
  },

  summary: {
    id: "summary",
    heading: "In short",
    body: [
      "You asked for one monthly number to cover your clients' websites and email. This is it: $100 per client each month, with hosting, upkeep, hiring applications and email health included, and one invoice for all of them.",
    ],
    points: [
      "Sites, domains and inboxes scattered across separate accounts, with nobody watching them",
      "Job applications lost between inboxes, spam folders and missed notifications",
      "Email problems found only after messages land in spam, or a scammer spoofs the domain",
    ],
    fixesHeading: "With the care plan",
    fixes: [
      "Every client site on faster hosting, monitored and kept up to date",
      "Job applications saved in the Wix CRM and emailed to each client as a PDF",
      "Email health checked every month, before problems reach clients",
    ],
  },


  findings: {
    id: "whats-included",
    heading: "What's included",
    intro: "Four areas, for every client on the plan.",
    items: [
      {
        id: "hosting",
        number: "1",
        title: "Faster hosting",
        tag: "Hosting",
        seen: [
          "We switch each client's site to our own hosting providers, which have proven faster than Wix in our own projects. Wix keeps powering the forms and CRM behind it. Same design, same domain, same content.",
        ],
        why: ["Faster pages, no surprise downtime, and one team responsible for every site."],
        proposal: [
          [
            "Hosting, security certificate and uptime monitoring",
            "Domain renewal, so no client site goes offline over a missed payment",
            "Every change version-controlled, so anything can be rolled back",
          ],
        ],
      },
      {
        id: "website-care",
        number: "2",
        title: "Website care",
        tag: "Upkeep",
        seen: [
          "Up to 5 hours of website work per client each month: updates to text, photos, staff and services, new sections, plus checks that pages, forms and links still work.",
        ],
        why: ["Your clients are judged on trust. An outdated page or a broken form costs them enquiries and hires."],
        proposal: [
          [
            "Up to 5 hours of website work per client, every month",
            "Monthly checks of pages, forms and links",
            "Anything beyond 5 hours quoted first at $30 an hour",
          ],
        ],
      },
      {
        id: "job-applications",
        number: "3",
        title: "Job applications in one CRM",
        tag: "Hiring",
        seen: [
          "A job application form on each client's site. Every application is saved in the Wix CRM and emailed straight to the client with a PDF attached.",
        ],
        why: ["For most of your clients, hiring never stops. Applications should land in one place, not in scattered inboxes."],
        proposal: [
          [
            "An application form set up for each client, with the fields they need",
            "Every application and form submission emailed to the client, with a PDF attached",
            "Everything also saved in the Wix CRM, so nothing gets lost",
            "Forms and notifications tested every month",
          ],
        ],
      },
      {
        id: "email-health",
        number: "4",
        title: "Email health monitoring",
        tag: "Email",
        seen: [
          "A monthly check of each client's email setup: the domain records that prove mail is genuine, deliverability and blocklists.",
        ],
        why: [
          "If the records are wrong, real emails go to spam and impersonators find it easier to send mail that looks like yours.",
        ],
        proposal: [
          [
            "Domain email records (SPF, DKIM, DMARC) checked and fixed",
            "Deliverability and blocklist checks every month",
            "Workspace subscriptions (Microsoft 365 or Google Workspace) stay with you and aren't included",
          ],
        ],
      },
    ],
  },

  offer: {
    id: "plan",
    heading: "The plan",
    intro: "Everything above, for every client you put on the plan.",
    name: "Website and email care for LMFHR clients",
    duration: "Monthly, on the 1st",
    price: "$100 / client / month",
    compactFigures: true,
    items: [
      "Faster hosting, security certificate and uptime monitoring",
      "Domain renewal included",
      "Up to 5 hours of website work per client each month",
      "Monthly checks of every site, form and link",
      "Job applications and form submissions emailed to each client as a PDF, and saved in the Wix CRM",
      "Monthly email health checks for each client domain",
      "One invoice for all clients on the 1st of each month",
    ],
    notes: [
      "Billed monthly by PayPal or wire transfer.",
      "3-month minimum.",
      "Email subscriptions (Microsoft 365 or Google Workspace) aren't included.",
    ],
  },

  // The handoff slot, used as a price breakdown (owner, 1 Dec 2026).
  handoff: {
    id: "price-breakdown",
    heading: "Price breakdown",
    body: "What each part costs, in one place.",
    points: [
      {
        lead: "Care plan: $100 per client, per month.",
        text: "Hosting, domain renewal, up to 5 hours of website work, job applications and monthly email health checks.",
      },
      {
        lead: "Extra websites: $50 per site, per month.",
        text: "For each additional website a client adds, with hosting included at no charge.",
      },
      {
        lead: "New websites: $750 per site.",
        text: "Designed and built, then looked after on the plan.",
      },
      {
        lead: "Extra website work: $30 an hour.",
        text: "Anything beyond the 5 included hours, quoted before it starts.",
      },
      {
        lead: "Email subscriptions: not included.",
        text: "Microsoft 365 or Google Workspace stay on your or your clients' accounts.",
      },
    ],
  },

  timeline: {
    id: "getting-started",
    heading: "Getting started",
    rows: [
      {
        what: "Agree the plan",
        description: "You confirm which clients go on the plan, and we send a short agreement.",
        when: "week 1",
      },
      {
        what: "Access and inventory",
        description: "Domains, Wix and email admin access for each client, the address each client wants applications sent to, and a list of what each site needs.",
        when: "week 1",
      },
      {
        what: "Set up",
        description: "Hosting switches to our faster providers, application forms go live, and the first email health check runs.",
        when: "weeks 1-2",
      },
      {
        what: "Monthly care",
        description: "Checks, updates and one invoice on the 1st, every month.",
        when: "ongoing",
      },
    ],
  },

  faq: {
    id: "questions",
    heading: "Questions",
    items: [
      {
        q: "What does the $100 a month cover?",
        a: "For each client: hosting and domain renewal, up to 5 hours of website work, the job application form and its CRM, and a monthly email health check. Anything beyond 5 hours is quoted first at $30 an hour.",
      },
      {
        q: "Why change the hosting?",
        a: "Our own hosting providers have proven faster than Wix in our projects. Your clients will only notice quicker pages: the design, domains and content stay the same, and forms and applications keep landing in the Wix CRM.",
      },
      {
        q: "Where do job applications go?",
        a: "Straight to each client's email, with the application attached as a PDF. Every application and form submission is also saved in their Wix CRM.",
      },
      {
        q: "Is the email subscription included?",
        a: "No. Microsoft 365 or Google Workspace stays on your or your clients' accounts. We look after the setup and health of the email, not the subscription.",
      },
      {
        q: "How does billing work?",
        a: "One invoice on the 1st of each month covering every client, paid in advance by PayPal auto-pay or wire transfer.",
      },
      {
        q: "What if a client adds another website?",
        a: "A new website is $750 to build. After that it's $50 a month on top of that client's plan, with hosting included at no charge.",
      },
    ],
  },

  close: {
    id: "thank-you",
    heading: "Thank you",
    body: "Thank you for the opportunity to work together again, Les. We hope this works out for you and your clients, and we're looking forward to it.",
    primaryCta: EMAIL,
    photo: { src: founderCore.image, alt: "Pavle Maodus, founder of Zenith Digital" },
    signature: ["Pavle Maodus", "Founder, Zenith Digital"],
  },
};
