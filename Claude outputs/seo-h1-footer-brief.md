# SEO fixes: H1s, footer guides, ranking promise

For Claude Code in `zenith-digital-website`. Written 28 December 2026.

Another session started these edits and lost its connection before it could confirm them. Some or all may already be in the working tree. Run `git diff` first, compare it with this list, and only make what is missing. `content/home.ts` also has an earlier edit by Pavle to the footer copyright line: keep it. Do not commit or push.

## 1. H1s

| File | Field | New value |
|---|---|---|
| `content/home.ts` | `hero.h1` (new field, above `headline`) | Wix Studio web design agency |
| `content/about.ts` | `aboutHero.heading` | Zenith Digital is a Wix Studio and custom web design agency |
| `content/about.ts` | start of `aboutHero.headingMuted` | "in Belgrade, building on Wix Studio, Shopify..." (was "based in Belgrade") |
| `content/service-pages/wix-studio-website-design.ts` | `hero.h1` | Wix Studio website design that pays for itself |
| `content/service-pages/wix-studio-development.ts` | `hero.h1` | Wix Studio developers for what the editor can't do |
| `content/service-pages/website-migration.ts` | `hero.h1` | Website migration services, with every URL mapped and redirected |
| `content/service-pages/seo-aeo-ppc.ts` | `hero.h1` | Wix SEO agency: get found on Google and in AI answers |
| `content/free-website-audit.ts` | `auditHero.heading` | Free website audit, reviewed by hand |

**`components/sections/Hero.tsx`:** render `hero.h1` as the page's only `<h1>`, a small line above the headline with `mb-4 font-mono text-label uppercase track-label text-light-muted`. Turn the big headline into a `<p>` that keeps its current classes.

**Audit subhead** starts: "Find out what your website is actually costing you. We'll review it ourselves (not a bot, not a checklist) and send you..." The rest stays.

Update the comment in `wix-studio-website-design.ts` that describes the 25 November outcome-led H1 pattern: service H1s now name the service first, then the outcome.

## 2. Footer: migration guides

- `content/home.ts`: add `guidesHeading: "Move to Wix Studio"` to `footer`.
- `components/layout/Footer.tsx`: a new column between Resources and Contact information, styled like the others. Map over `migrationGuides` from `@/content/migration-guides`, linking to `/services/${guide.slug}` with the text `{guide.platform} to Wix Studio`. Only published guides appear.
- The link grid is `md:grid-cols-3` with `max-w-3xl`. A fourth column will wrap, so adjust the grid and check it beside the Ask AI block at 375, 768, 1024 and 1440 px.

## 3. Remove the ranking guarantee

Nobody can guarantee Google rankings. Replace the promise, keep the process.

| Where | New wording |
|---|---|
| `content/home.ts`, migrations card | Move to Wix Studio from any platform, with every URL mapped and redirected. |
| `content/home.ts`, FAQ on Webflow, WordPress or a custom stack | We migrate from any platform, with every URL mapped and redirected, and we watch your rankings after launch. You get a faster, cleaner site. |
| `content/home.ts`, nav description | Off WordPress, Squarespace, or Webflow with every URL redirected |
| `app/(site)/services/page.tsx`, description | "migrations with every URL redirected" |
| `content/services.ts`, deliverable | Ranking baseline & redirect map, in writing |
| `content/services.ts`, USP title | Every URL redirected, in writing |
| `content/service-pages/website-migration.ts`, subhead | Full-service moves to Wix Studio from Wix Classic, Squarespace, WordPress, and more. Your rankings are recorded before we start and monitored for 30 days after launch. |
| same file, first chip | Redirect map agreed in writing |
| same file, FAQ question | What happens if my rankings drop after the move? The answer starts "The ranking baseline goes in the scope document before we start, and..." |
| `content/faq.ts`, "Can you migrate us without losing rankings?" | We do everything that protects them: full URL mapping, 1:1 redirects, metadata parity, and post-launch index monitoring, all agreed in writing. Nobody can guarantee what Google does, but if something drops because of the move, fixing it is our job. (Keep the last sentence about 35+ page sites and 257%.) |
| `content/llms.txt`, migration line | "with every URL mapped and redirected" |

Leave case study results alone: those are past facts, not promises.

## 4. Check

- `updated` is bumped to 2026-12-28 on the four service pages, if it feeds the sitemap's last-modified date.
- Typecheck, lint, and `npm run build` pass.
- Every changed page has exactly one `<h1>`.
- The homepage hero, about heading (its small screenshots still follow "Wix Studio,", "Shopify" and "custom code"), audit hero and footer look right on phone and desktop.
- No em dashes.

## After Pavle deploys

Request indexing in Search Console for: `/`, `/about`, `/free-website-audit`, `/services/wix-studio-website-design`, `/services/wix-studio-development`, `/services/website-migration`, `/services/seo-aeo-ppc`.
