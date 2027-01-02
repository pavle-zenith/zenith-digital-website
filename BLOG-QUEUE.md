# Zenith Digital blog queue

Produced by `zenith-blog-topics`. Newest month on top.
Queue only. Articles are written one at a time with `zenith-blog-article`, after approval.

---

## Status, 24 September 2026: six drafts written, weekly from 29 September

All six are **unpublished drafts in Sanity**, `publishedAt` already set. Publish one each
week, on its date, after the cover is in the repo. Nothing below is live yet.

| Publish | Sanity ID | Title (H1 and SEO title) | Slug |
|---|---|---|---|
| 29 Sep | `post-outsource-web-development-or-hire` | Should you outsource web development or hire an in-house developer? (SEO: ...or hire in-house?) | `outsource-web-development-or-hire` |
| 6 Oct | `post-website-redesign-google-rankings` | Will a website redesign hurt your Google rankings? | `website-redesign-google-rankings` |
| 13 Oct | `post-do-i-need-a-new-website` | How do you know if your business needs a new website? | `do-i-need-a-new-website` |
| 20 Oct | `post-traffic-but-no-enquiries` | Why does your website get traffic but no enquiries? | `traffic-but-no-enquiries` |
| 27 Oct | `post-wix-studio-premium-brand` | Is Wix Studio good enough for a premium brand website? | `wix-studio-premium-brand` |
| 3 Nov | `post-luxury-travel-website-design` | What makes a good luxury travel website? | `luxury-travel-website-design` |

**Titling convention changed, 24 September 2026 (owner decision).** The query + payload
convention below is superseded. Reference: broworks.net/blog/how-much-does-it-cost-to-rebuild-
an-ai-generated-website-in-webflow. The H1 is the plain question the reader types, the SEO
title is the same question (trimmed only if over ~60 characters), the first sentence answers
it, a `TL;DR` H2 with three bullets follows the intro, and H2s are phrased as the follow-up
questions people search. Sentence case and short slugs still apply.

**Second reference, noted 24 September 2026: flowninja.com/webflow-blog.** Flow Ninja titles
follow the same query + payload pattern as bycrawford.com (see 16 September below), so two of
the three references use it. Their titles, as listed that day:

- Webflow Pricing in 2026: A Practitioner Breakdown of Plans, Seats, and Add-Ons
- Webflow vs WordPress: Is WF a Good WP Alternative?
- Sanity vs Webflow: Costs, Trade-Offs, and When to Pick Each
- Sanity vs WordPress: Headless vs Traditional CMS Compared
- Sanity vs Contentful: Which Headless CMS to Choose
- Sanity Pricing Explained: Full Cost Breakdown (August 2026)
- Headless CMS vs Traditional CMS: A Clear Explainer
- 12 Best Webflow agencies in 2026: Data-backed rankings built on verified Clutch reviews

Pattern: the query first (a "vs", a "pricing", a platform name), then a colon and what the
reader gets (breakdown, trade-offs, when to pick each). Years only on pricing and rankings,
where the answer expires. They use title case; we keep sentence case.

Open question for the owner: keep the H1 as the plain Broworks question, and write the SEO
title (the one Google shows) as query + payload? That would follow all three references at once.

**Schedule changes from the plans below:** N1 (premium brand) moved from 3 Nov to 27 Oct to
fill the gap, N2 (luxury travel) moved from 10 Nov to 3 Nov. The 1 November run fills from
10 Nov onward. Post 2 uses the published 257% YoY Bel'Istria figure, not the 99%/90-day one,
because only the 257% figure is on the site; its methodology is still an open OWNER item in
`content/case-studies.ts`.

**Publishing is scheduled, 24 September 2026.** Every public blog query now filters on
`publishedAt <= now()`, so a post published in Sanity with a future date stays hidden and
appears on its own within an hour of its timestamp (the fetch cache self-heals hourly). No
deploy and no Monday click. **Order of operations matters:** push the query change and covers
first, then publish the drafts. Publishing before that push makes them appear immediately,
because production still has no date filter until the deploy lands.

## November 2026 — drafted 16 September 2026, ahead of the 1 November run

**Why this month is only half committed.** Two posts are backed by completed work and are
ready to write. Two slots are deliberately reserved rather than filled, because inventing
topics to reach four is how the charity posts got into the October draft and had to be cut.
The 1 November run resolves both.

**Structural gap this month addresses:** the blog has no vertical content at all. Four real
verticals sit in the case studies and none of them appear on the blog. bycrawford.com segments
hard by vertical (medical, real estate, vacation rental) and it is the clearest thing they do
that this blog does not.

---

### N1. Is Wix Studio good enough for a premium brand? What we have shipped, and where it stops

- **Slug:** `wix-studio-premium-brand`
- **Primary question:** "is Wix good enough for a professional website" / "does Wix look cheap"
- **Source:** the single most common objection in the sales process, raised on calls repeatedly.
- **Thesis:** Most people judge the platform by the templates they have seen. The constraint
  that actually matters is not the platform's ceiling, it is who has to maintain the site after.
- **Category:** Wix Studio -> links up to `/services/wix-studio-website-design`, proof links to
  the premium case studies
- **Score 11/12** - Demand 3 - Gap 2 - Commercial fit 3 - Ownable 3
  - Ownable 3: a Wix Legend Partner arguing this, with premium builds to point at, on a platform
    with a budget reputation. No competitor can run this argument with this evidence.
  - Wix Studio already has four posts, but all four are comparison and cost. This is objection
    handling and it currently has no page anywhere on the site.
- **Payload owed by the title:** the article must actually name where Wix Studio stops. If it
  does not include a real limitation, the title is dishonest and gets changed.
- **Must not claim:** no "Wix is as good as custom". Name the ceiling honestly.
- **Screenshots:** two or three shipped premium builds, owner to confirm which are publishable.
- **Publish:** 3 November 2026

---

### N2. What does a luxury travel website need that a normal one does not? Lessons from two builds

- **Slug:** `luxury-travel-website-design`
- **Primary question:** "luxury travel website design" / "tour operator website"
- **Source:** two completed projects in the vertical, one with a published case study and a
  measured search result.
- **Thesis:** Most travel site advice optimises the booking flow. In this segment there often
  is no booking flow, the enquiry is the product, and the site is being compared for weeks.
- **Category:** Web design -> links up to `/services/wix-studio-website-design`, proof link to
  the case study
- **Score 10/12** - Demand 2 - Gap 3 - Commercial fit 3 - Ownable 2
  - Gap 3: travel web design content is overwhelmingly written for OTAs and booking engines.
    Almost nothing addresses enquiry-led operators.
- **Payload owed by the title:** two builds, named or clearly anonymised, and lessons drawn from
  both rather than one dressed up as a pattern.
- **Must not claim:** no metrics beyond what the claims bank already carries with attribution.
- **Publish:** 10 November 2026

---

### N3. CONDITIONAL — What happens to your donations and recurring payments when you change platform? The part nobody checks

- **Trigger to release:** the charity project signed and far enough along that the observation
  is real. Cut from October for exactly this reason.
- **If the project does not land, this slot goes to the 1 November run to fill.**
- Everything else about the entry stands as written in the October draft before it was cut:
  Migrations category, plugin-held data rather than redirects, anonymised, no client named.

---

### N4. RESERVED — first Search Console slot

- The highest-value November topic is whatever the query data shows, and that data does not
  exist yet. Reserving the slot is the correct call rather than inventing a fourth topic now.
- **The 1 November run fills this**, using the queries the site surfaces for that have no page,
  and the pages with impressions but no clicks. The second group are usually rewrites rather
  than new posts, and a rewrite that fixes a title beats a new post that starts at zero.
- **Owner action:** supply the last 90 days of Search Console queries and pages before 1 November.

---

## October 2026 — run dated 16 September 2026

**Inventory at time of run:** 5 published posts.
Wix Studio 4 · SEO & AEO 1 · **Migrations 0** · **Web design 0**

**Weighting decision:** Web design 2, Migrations 1, SEO & AEO 1. Wix Studio left alone; it is
the only cluster with depth and a fifth post there has the worst marginal return.

**Titles revised 16 September 2026, second pass.** The first draft used positioning labels as
titles rather than queries people actually type. Every title below is now the search phrasing,
verified against live SERPs where noted. The angle lives in the thesis, not the headline.

**Titling convention, added 16 September 2026.** Studied bycrawford.com/blog, which ranks hard
in an adjacent niche. Every title there is **two parts: the query, then a payload**, joined by a
colon, a question mark or a parenthetical. The first half catches the search. The second half
is the reason to click this result rather than the nine identical ones around it. A bare query
ranks and loses the click.

Apply it to every title in this queue and every future one:

- `[the query people type]` + `:` or `?` + `[the specific promise, number, contrast or finding]`
- Second person. "your website", not "my website". People search "my", publishers write "your".
- A number in the payload where the article genuinely has one.
- Year only where the answer expires, and only in the SEO title.

**Do not copy two things from Crawford.** Their Title Case violates CLAUDE.md section 14, which
requires sentence case everywhere including the H1 and SEO title. And their listicle density
suits a volume play; this blog wins on depth and a measured claim, not on "7 best" roundups.

**Standing note on crowded queries.** Three of these four sit in well-served genres. That is
accepted deliberately: in this niche the uncrowded queries have almost no demand, and each of
these is crowded with generic advice against which a measured result or a real pattern wins.
Where the gap score is 1 or 2, the ownable claim is doing the work and the post is not worth
writing without it.

**Revised 16 September 2026.** Two charity-sector topics were cut after owner review. Both
rested on a sector with no delivery history and a project not yet won, which fails the
"never manufacture experience" rule in `zenith-blog-article`. Replaced with topics backed by
completed work.

**Not supplied this run:** Search Console data. Demand below is evidenced by repetition and
SERP composition, not by volume. Do not present it as search volume.

---

### 1. Should you outsource web development or hire in-house? The two conditions that decide it

- **Slug:** `outsource-web-development-or-hire`

- **Primary question:** "should I outsource web development or hire a developer" - settled
  phrasing, qualified to agencies in the who-this-is-for block rather than in the title
- **Source:** ~30 direct conversations with UK agency principals, Sept 2026. Two replied with
  an explicit "we keep development in house", which is the objection the article must answer.
- **Thesis:** Most agencies treat this as a cost comparison. It is a capacity-shape decision,
  and the right answer changes with how often the work actually arrives.
- **Category:** Web design → links up to `/partnerships`
- **Score 11/12** — Demand 2 · Gap 3 · Commercial fit 3 · Ownable 3
  - Gap 3 is the finding of the run: every result on page one is a white-label vendor selling
    white-label services. Not one is written from the agency's side, and not one says "don't".
- **Ownable claim:** the in-house refusal is real and common, and the article names the two
  conditions under which in-house genuinely wins. Anonymised, no agency named.
- **Must not claim:** no client names, no invented conversion figures, no "we work with X
  agencies" unless the number is exact and current.
- **Screenshots:** none needed.
- **Publish:** 29 September 2026
- **LinkedIn derivative:** the honest version — when hiring beats outsourcing, from someone
  who sells outsourcing.

---

### 2. Will a website redesign hurt your Google rankings? What happened to one site over 90 days

- **Slug:** `website-redesign-google-rankings`

- **Primary question:** "will a website redesign hurt my rankings" - verified 16 Sept 2026,
  a settled genre with consistent phrasing across page one
- **Source:** Bel'istria. Impressions up 99% over 90 days, measured in Google Search Console,
  captured 26 August 2026. Already published with that caption, so the claim is on the record.
- **Thesis:** Most redesign advice is about avoiding damage. The interesting question is what
  actually moved, and the answer is rarely the visual design.
- **Category:** SEO & AEO -> links up to `/services/seo-aeo-ppc`, proof link to the case study
- **Score 9/12** - Demand 3 - Gap 1 - Commercial fit 3 - Ownable 3
  - **Gap revised down to 1 after checking the SERP.** This is a crowded genre. What is absent
    is not advice, it is evidence: every page one result is a checklist for avoiding damage
    and not one publishes a measured outcome. Win on the number, not on the explanation.
  - Ownable 3 is the whole post. Competitors publish advice; this publishes a measured result
    with a stated window and a named source. That is the "number only we have" the article
    skill requires, and it is the strongest asset on the site.
- **Cannibalisation check: NARROW PASS, watch it.** This query sits next to the guides. The
  guides own how to preserve rankings. This owns what happened to one site and why. If a
  draft starts explaining redirect mapping, it has drifted and the section gets cut.
- **Ownable claim:** the 99% figure, with what was counted and over what period, plus what
  specifically changed on the site. Client named, since the case study already exists.
- **Must not claim:** this is one site over one window. Say so plainly. No generalisation to
  "redesigns increase impressions", no percentage applied to any other project, and nothing
  about rankings or revenue that was not measured.
- **Screenshots:** the Search Console impressions chart, same capture as the published caption.
- **Publish:** 6 October 2026
- **LinkedIn derivative:** one number, what was counted, and the part of the rebuild that
  actually caused it.

---

### 3. Do you need a new website? Five checks to run before you spend the money

- **Slug:** `do-i-need-a-new-website`

- **Primary question:** "do I need a new website" - high intent, and the decision is made
  before any of the comparison queries the site already ranks for
- **Source:** SERP gap. Every migration guide on the site argues for moving. Nothing on the
  site, or on most competitors' sites, argues for staying.
- **Thesis:** Most rebuild decisions start from how the site looks. The ones that pay back
  start from what the site fails to do, and a surprising number of sites fail at nothing.
- **Category:** Migrations → links up to `/services/website-migration`, proof link to a case study
- **Score 9/12** — Demand 2 · Gap 3 · Commercial fit 2 · Ownable 2
  - Commercial fit is deliberately 2. This post turns some readers away, which is the point.
    It pre-qualifies, and it is the strongest trust asset on the list.
- **Cannibalisation check: PASSES.** Decision only. No mechanics.
- **Ownable claim:** a named framework for the decision. Give it a name and use it consistently,
  per the citationability rule in `zenith-blog-article`.
- **Must not claim:** no invented percentages about how many rebuilds are unnecessary.
- **Screenshots:** none needed.
- **Publish:** 13 October 2026
- **LinkedIn derivative:** an agency telling you not to buy the thing it sells.

---

### 4. Why does your website get traffic but no enquiries? What changes when the sale takes weeks

- **Slug:** `traffic-but-no-enquiries`

- **Primary question:** "why does my website get traffic but no enquiries" - verified
  16 Sept 2026, settled phrasing, an established UK genre
- **Source:** four real projects in the same shape - luxury travel, chauffeur and experiences,
  marine, and a visitor attraction. Enquiry-led rather than checkout-led, long decision windows.
- **Thesis:** Most site advice optimises for the click. When the sale takes three weeks and six
  visits, the job of the site is not to convert, it is to survive being compared.
- **Category:** Web design -> links up to `/services/wix-studio-website-design`, proof link to
  a case study
- **Score 10/12** - Demand 3 - Gap 2 - Commercial fit 3 - Ownable 3
  - Gap 2: the query is well served, but every page one result is a generic nine-things-to-fix
    listicle written for any small business. None is written for the enquiry-led high-ticket
    case where the decision takes weeks. The segmentation is the gap, not the question.
- **Ownable claim:** the pattern across four projects in this shape, anonymised except where a
  published case study already names the client.
- **Must not claim:** no invented conversion rates, no "clients typically see", no metric that
  is not already in the claims bank with attribution.
- **Screenshots:** none required. A comparison table of site types against what each needs does
  the work better.
- **Publish:** 20 October 2026
- **LinkedIn derivative:** what a EUR 15,000 enquiry needs from a website that a EUR 30 product
  does not.

---

### Rejected this run

- **"How to get cited by ChatGPT"** — saturated. Page one is a full genre of 2026 playbooks.
  A generic AEO post adds nothing. **Retained as a narrower future candidate:** a teardown of
  what was actually on the page when thezenithdigital.com was cited, with the date. Nobody has
  that. Held back because the citation may not persist and an evergreen post should not rest
  on a result that could vanish on an index refresh.
- **"Is WordPress still worth it"** — saturated, and mostly written by WordPress developers.
  The migration-decision angle survives inside post 3.
- **Anything on preserving rankings during a migration** — killed at gate one. The guides own it.

---

### Blocks before writing starts

1. **Covers.** Four new slugs need entries in `content/blog-covers.ts` plus `cover-night.webp`
   (1920×1200) and `og.jpg` (1200×630) under `public/blog/{slug}/`.
2. **Deploys.** `dynamicParams = false` in `app/blog/[slug]/page.tsx`, confirmed 16 Sept 2026.
   A new slug does not resolve until the site is rebuilt. Each publish date needs a push.
3. **Post 2** uses a published client result. Re-check the Search Console figure still reads as
   captioned before drafting, and do not update `lastVerified` without re-checking.
4. **Search Console.** Supply the last 90 days before the next run.

---
