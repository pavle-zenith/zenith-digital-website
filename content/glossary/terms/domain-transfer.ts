import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const domainTransfer: GlossaryTerm = {
  slug: "domain-transfer",
  publish: true,
  term: "Domain transfer",
  alsoCalled: ["Transferring a domain", "Domain move"],
  category: "migration",
  topics: ["moving"],
  updated: "2026-12-11",
  seo: {
    title: "What is a domain transfer? Moving your domain between providers",
    description:
      "A domain transfer moves your domain's registration from one company to another. The authorization code, the 60-day lock, how long it takes, and how it differs from connecting a domain.",
  },
  short:
    "A domain transfer moves the registration of your domain name from one company, called a registrar, to another. You unlock the domain at your current provider, get its authorization (EPP) code, and start the transfer at the new one. Transfers to Wix take up to 7 days, and the registration is extended by at least a year.",
  summary: "Moving your domain's registration from one provider to another.",
  whyItMatters: [
    "Your domain is the address every link, email and ranking points to, so it should sit in an account you control. Many businesses find their domain registered under an old agency or a former employee's login.",
    "Transferring isn't always necessary to launch a new site: you can usually connect the domain to the new platform and leave the registration where it is.",
  ],
  howWeHandle: [
    "We check who owns the domain account early in a project, because it's the step most likely to cause delays.",
    "If the domain only needs to point at the new site, we connect it rather than transfer it, so launch doesn't wait on a registrar.",
    "When a transfer is needed, we plan it outside launch week and keep the domain's email settings intact.",
  ],
  mistakes: [
    "Changing the domain's contact details just before a transfer. ICANN's rules lock a domain for 60 days after a registrant contact change.",
    "Forgetting the email records, so email stops working when the domain moves.",
    "Transferring the domain and switching the site on the same day, so two things can break at once.",
  ],
  faq: [
    {
      q: "How long does a domain transfer take?",
      a: "A transfer to Wix takes up to 7 days, according to Wix, and Wix can't speed it up. If the site needs the domain sooner, you can connect the domain first and transfer it later.",
    },
    {
      q: "Can I transfer a domain I just registered?",
      a: "Usually not. ICANN's policy blocks transfers within 60 days of registering a domain, changing its registrant contact details or a previous transfer.",
    },
    {
      q: "Do I lose the time left on my domain when I transfer it?",
      a: "No. When you transfer a domain to Wix, the remaining registration time is kept and added to the one-year extension that comes with the transfer.",
    },
  ],
  related: ["website-migration", "301-redirect", "wix-premium-plans"],
  audit: {
    heading: "Not sure who controls your domain?",
    paragraph:
      "We'll review your setup by hand and tell you on video what you own, what you don't, and what to fix first.",
  },
  next: [
    {
      label: "Website migration",
      href: "/services/website-migration",
      desc: "Moving your site, domain and email without downtime surprises.",
    },
    {
      label: "Wix Studio pricing",
      href: "/blog/wix-studio-pricing",
      desc: "What a Wix Studio site costs, domain included.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: Transferring a Domain Purchased Elsewhere to Wix",
      href: "https://support.wix.com/en/article/transferring-a-domain-purchased-elsewhere-to-wix",
      note: "Unlock the domain; authorization (EPP) code; up to 7 days; remaining time added to the one-year extension",
      checked: "2026-12-11",
    },
    {
      label: "Wix Help Center: ICANN's 60 Day Lock Policy",
      href: "https://support.wix.com/en/article/icanns-60-day-lock-policy",
      note: "No transfer within 60 days of registration, a registrant contact change or a previous transfer",
      checked: "2026-12-11",
    },
  ],
};
