# Restructure our website packages

New names, new prices, new third column, across the whole site.

You lead the design. The names, prices, inclusions and terms below are decided. The layout, hierarchy and final wording are yours. The two screenshots beside this file are the owner's own mock-up: use them for the idea, not as a spec. Read DESIGN.md and PRODUCT.md first. Start with a plan and wait for an OK before building.

## Why

Visitors can't tell what they get. The names say nothing, two of three cards aren't fixed prices under a "fixed pricing" heading, and the third column is a monthly service that can't be compared with two websites. After this, all three columns are ways to get a website, and the third is the one we push.

## The three packages (source: `pricing` in content/home.ts)

### 1. Website in a week: €950, one-time, paid upfront
- For a business that needs a proper website fast
- Up to 4 pages, on Wix Studio
- Live 7 days after we have all the content
- Mobile responsive
- Page titles and descriptions set up for Google
- 1 round of revisions
- 30 days of free support

### 2. The Zenith: €2,350, one-time, 50% to start and 50% at launch
- For a business that needs a bigger website, written and designed for it
- Up to 12 pages, live in 5 weeks
- Written for you
- Set up to be found on Google and in AI answers
- Easy to edit yourself
- Custom features, integrations and automations
- 3 rounds of revisions
- 30 days of free support

### 3. The Search Ascent: €590 a month. THE MAIN OFFER, badge "Recommended"
- Line shown with the name wherever it first appears on a page: "A new website, then monthly work on Google and AI search."
- Includes everything in The Zenith. Say it clearly: "Your €2,350 website is included."
- No website fee upfront. Paid monthly from the first month.
- Then, every month:
  - 4 new SEO pages and blog articles, written and published for them
  - Existing pages improved, built to turn visitors into enquiries
  - AI search tracking: where ChatGPT and Google's AI mention them, and where they don't
  - Technical SEO: speed, structure and errors kept in check
  - A monthly report and the plan for next month
  - Website support for as long as they're with us
- The monthly list is the reason to buy. Give it room and make the output feel substantial, never "1 page a month".
- 6-month minimum. The website is theirs after month 6.
- Leaving before month 6: they pay the months that are left
- After month 6 it continues month to month
- Small line: "Already have a website? €390 a month, 3-month minimum."
- Not included: ads, extra builds, unlimited revisions

Push this one hard: it is the standout card on desktop and comes first on phones. Make it obvious that it is monthly and the other two are one-time, and never hide the 6-month minimum: it sits right under the price.

Under the cards: the free website audit as a button (never a column), and one line for bigger custom builds, quoted. The white-label band stays.

## The guarantee

Build it with an on/off switch in the content file and leave it OFF until the owner says so. While it's off, nothing about it may appear in the page, schema or text files.

- On The Zenith: "On time, or €470 off your final payment."
- A "How it works" link opens the terms:
  - Starts: when we have the deposit and everything on the content checklist.
  - Pauses: while we wait more than 2 working days for feedback, while a scope change is agreed, or while something outside our control holds us up, like domain access. We confirm pauses and restarts in writing.
  - Counts as done: when the finished site is with the client for final approval. No reply within 5 working days counts as approved.

## Words

- Each card leads with what the client ends up with, then the list.
- Plain words: "edit it yourself" not "CMS", "Google and AI answers" not "AEO", no "SLAs". Service pages can keep the SEO terms they rank for.
- Don't ask buyers to choose between Wix Studio and custom code on the cards.
- Never promise rankings, leads or revenue.
- Say "we". No em dashes. No invented numbers.
- The heading must be true: every price is fixed, no "From" or "Custom" on a card.

## Be careful

- "The Zenith" changes meaning. Today it's the monthly plan. Remove or rewrite every old use of it BEFORE renaming The Studio. "The Zenith Sprint" is our process and stays.
- content/pricing.ts builds its comparison table on the idea that each tier includes the one before it. Check every row by hand: Website in a week and The Zenith differ in pages, revisions and delivery, and The Search Ascent carries The Zenith's values plus the monthly work.
- /pricing says every package costs the same on Wix Studio, custom code or Shopify. Website in a week is Wix Studio only. Fix that claim everywhere.
- The SEO, AEO and PPC page says that work has no fixed price. Point it to The Search Ascent for the fixed monthly option, and keep ads and bigger campaigns quoted.
- Payment copy says both packages are 2 instalments. Now: upfront, 50/50, and monthly.
- The FAQ sends people to The Zenith for ongoing work after the free support. That's now The Search Ascent.
- Delivery times conflict: some pages say most sites launch in 3-4 weeks. Use 7 days and 5 weeks for the packages. Leave real case study timelines alone.
- Names and prices appear in about 40 files: homepage, /pricing, /pricing.md, llms.txt, FAQ, services, industries, migration guides, comparisons, the cost calculator and its tests, schema, the product feed and the Serbian showcase. List every place in your plan.
- Don't change landing pages (€750), migrations (from €1,250), partner prices or any client proposal. Flag anything there that no longer adds up next to €950 or €590 a month.
- No URLs change. In schema, The Search Ascent is a monthly price and the other two are one-time.

## Check before you say it's done

- 390, 768, 1280 and 1512 wide: no sideways scroll, all three prices easy to compare on desktop, The Search Ascent clearly the main one everywhere.
- Keyboard, visible focus and contrast.
- Types, lint, tests and build pass.
- Search the whole repo for "The Minimum", "The Studio", "Most popular", "1,250" and "3-4 weeks", and explain every one that's left.
- Update DESIGN.md and PRODUCT.md with the new packages.

The plan should cover: the layout, every file that changes, anything you'd do differently and why, and any questions. Don't commit or push.
