# The Search Ascent page: `/services/website-and-seo`

A sales page for our main package. Its job is to answer every question someone has before they book a call. It's the link we send to people who are already interested, so judge it by calls booked. Google traffic is a bonus.

You lead the design. Decided: the order of sections, the facts, the prices, the terms and which picture goes where. Yours: layout, hierarchy, motion and final wording. Read DESIGN.md and PRODUCT.md first. Start with a plan and wait for an OK before building. Leave everything uncommitted.

## The idea

**One mountain, climbed from top to bottom of the page.** The hero is three climbers near the summit. The six months are a route up that same mountain. The €390 plan is a tent already halfway up. The page ends with the three of them on top.

All five pictures show the same invented mountain, so use them in this order and don't mix in the other mountains. Between them, sections are plain white or flat navy. Never put two pictures next to each other.

| # | Section | Ground | Picture |
|---|---|---|---|
| 1 | Hero | day photo | `ascent-hero-loop` |
| 2 | In short, then logos | white | none |
| 3 | The problem | white | none |
| 4 | Bel'Istria proof | navy, flat | none (the chart is the picture) |
| 5 | What you get | white | none |
| 6 | Your first 6 months | day photo | `ascent-route` |
| 7 | The maths | navy, flat | none |
| 8 | The terms | white | none |
| 9 | What we can and can't promise | day photo | `ascent-tracks` |
| 10 | More clients | white | none |
| 11 | Already have a website? | dusk photo | `ascent-camp-dusk` |
| 12 | Is it for you? | white | none |
| 13 | Questions | white | none |
| 14 | Close | day photo | `ascent-summit-loop` |

Navy is used twice, for proof and for price, as the Spent Ground Rule asks. This page has a price of its own, so don't put the three-package section on it.

## The files

Put them in `public/search-ascent/`. They are AI-generated, so never caption them as a real place, climb or client. Give a changed file a new name.

| File | Size | Where | Keep clear |
|---|---|---|---|
| `ascent-hero-loop.mp4` + `.webp` | 1920 x 1080, loop | Hero, tablet and up | Text only in the left half, above the rocks (they start at 55% down). The nearest climber starts at 55% across |
| `ascent-hero-phone.webp` | 1080 x 1920, still | Hero on phones | Text only in the top half. The summit is at 54% down |
| `ascent-route.webp` | 1680 x 2240 | The 6 months | Coordinates below |
| `ascent-tracks.webp` | 2400 x 1350 | Promises | Tracks run up the middle. Panels go left and right of them |
| `ascent-camp-dusk.webp` | 2400 x 1029 | The €390 banner | Left half is empty for white text. Tents at 65% across |
| `ascent-summit-loop.mp4` + `.webp` | 1920 x 1080, loop | Close | Top 60% is empty for centred text. Climbers stand at 49% across, 68% down |

- Play both loops with `PeakVideo` over their own first frame. That already handles reduced motion, data saver and off-screen.
- Phones get stills only.
- Ink text on the day photos, white on the dusk one. Check 4.5:1 at every width.
- The bottom of the hero and the top of the close fade to white, like the free audit page.

## Sections, copy and UI

### 1. Hero
Left-aligned, so it doesn't repeat the homepage (centred, night) or the audit page (centred, with a form).

- Label, glass, as on the homepage: **The Search Ascent**
- H1: **Be the business people find on Google and ChatGPT**
- Line: We build you a new website, then work on your search every month. One monthly price, no website fee upfront.
- Price line, set as a figure: **€590** a month, 6-month minimum
- Buttons: **Book a call** (filled), **See what's included** (outline, goes to section 5)
- Under them: the Wix badges and "100+ websites launched"

The price is in the hero on purpose. Several competitors hide theirs.

### 2. In short, then logos
Use `ShortAnswer`, then `ClientLogos`.

> The Search Ascent is Zenith Digital's website and SEO package. It costs €590 a month with a 6-month minimum. We plan, write, design and build a website of up to 12 pages in 5 weeks. From then on we publish 4 new SEO pages and blog articles every month, improve your existing pages, look after technical SEO and track whether AI assistants like ChatGPT mention you. The website is yours after month 6.

Read the prices from `content/packages.ts`.

### 3. The problem
**A good website nobody finds doesn't sell anything**

Reuse `SerpScene` and `AiAnswerScene` from `who-for-scenes/seo.tsx`. Build one new scene in the same `SceneCard` shell.

1. **You're on page four.** The site looks fine. The people searching for what you sell never get that far. (`SerpScene`)
2. **ChatGPT names someone else.** Buyers ask it who to hire. If it can't tell what you do, it can't suggest you. (`AiAnswerScene`)
3. **Nothing has changed since launch.** New scene, "Last updated": a short list of pages with old dates while a competitor's list keeps getting new rows. Label the competitor "Example".

Show them as an uneven layout or ruled rows. DESIGN.md rules out three equal cards.

### 4. Bel'Istria (the most important section after the hero)
**Bel'Istria is shown on Google almost 4 times as often as a year ago**

Line: We rebuilt their website in early 2025, then kept working on their SEO and AI search. That is what The Search Ascent is.

**Don't publish this section's figures until Ivan at Bel'Istria says yes.** Put them behind a switch like the one in `content/guarantee.ts`, off by default. While it's off, show the case study's story, screenshot and quote without the new figures.

Figures, from Google Search Console for belistria.eu:

| 1 October to 27 December | 2025 | 2026 | Change |
|---|---|---|---|
| Times shown on Google | 3,543 | 13,989 | almost 4x |
| Clicks from Google | 136 | 199 | +46% |

And: **almost 1 in 5** clicks from Google came through its AI features (145 of 778, 18 May to 27 December 2026).

**The chart (new UI).** Times shown on Google per month, full months only:

| Oct 25 | Nov | Dec | Jan 26 | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov 26 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1,237 | 1,185 | 1,441 | 1,781 | 2,310 | 2,167 | 2,391 | 3,137 | 3,583 | 5,501 | 7,252 | 5,719 | 5,672 | 4,452 |

- One white line on flat navy with hairline gridlines. No area gradient, no glow, no second colour.
- The axis starts at zero. Label the first, highest and last points directly, so no legend is needed.
- It draws itself once when it comes into view, then rests. With reduced motion it's simply there.
- Travel is seasonal, so August is the peak and autumn falls. Don't hide that. It's why the headline compares the same weeks in both years.
- Put the numbers in a real table for screen readers and AI answers.
- Caption in mono: "Google Search Console, belistria.eu".
- Beside it, the two other figures at headline scale, then Ivan's quote (`quoteOf("ivan-belobrajdic")`), the site in `BrowserFrame`, and a link to the case study.

Don't use the older "257%" or the "30 to 70" AI visibility scores here. Their source isn't recorded.

### 5. What you get
**A €2,350 website, then new work every month**

Two parts of different weight, joined by a hairline: **First, your website** and **Then, every month**. Rows, not cards.

First, your website:

| Icon | Row | What it does for you |
|---|---|---|
| `layers` | Up to 12 pages | Planned around what your buyers search for |
| `pen` | Every word written for you | You don't have to write a thing |
| `plug` | Bookings, forms and automations | Enquiries arrive where you already work |
| `brush` | Easy to edit yourself | No developer needed for small changes |

Then, every month:

| Icon | Row | What it does for you |
|---|---|---|
| `file-text` (new) | 4 new SEO pages and blog articles, written and published for you | You can show up for more of what your buyers search for |
| `refresh-cw` (new) | Your existing pages improved | The pages you have keep getting better |
| `radar` | AI search tracking | You see whether ChatGPT and Google's AI mention you |
| `gauge` | Technical SEO | Speed, structure and errors stay under control |
| `chart` | A monthly report | What we did and what changed, in plain words |
| `support` | Website support | Someone to ask when you need a change |

### 6. Your first 6 months
**What happens in your first 6 months**

The climb. It takes its idea from the Zenith Sprint (`Process.tsx`) but goes up instead of across: a tall mountain with a route, and a camp for each stage. Borrow its behaviour: the path behind is solid and the path ahead dotted, it stops for good once someone uses it, and all the text is in the HTML.

| Camp | When | Heading | Text | Counter |
|---|---|---|---|---|
| 1 | Weeks 1 to 4 | We plan, write, design and build | We agree the pages with you first, then write and design them | 0 |
| 2 | Week 5 | Your website goes live | Up to 12 pages, set up for Google and AI search | 0 |
| 3 | Month 2 | The monthly work starts | First 4 new pages and articles | 4 |
| 4 | Month 4 | It adds up | 12 published, and your first pages improved | 12 |
| 5 | Month 6 | 20 new pages and articles | We go through what moved and what's next | 20 |
| 6 | After month 6 | The website is yours | Carry on month to month, or stop with 30 days' notice | 20 |

- **Counter (new UI):** "New pages and articles: 12", counting up as you climb. It counts what we publish, never rankings.
- **Suggested layout:** picture on one side at 3:4 and 8px radius, the stages as a `MorphList` on the other, so nothing jumps. On phones the picture sits above one stage at a time, with 40px arrows and swipe.
- **Camp markers:** a white dot with a Midnight Ink ring. The open one is filled. Labels are small `glassRim` tags. At the summit, the flag from the Sprint.

Path, traced off `ascent-route.webp` for `viewBox="0 0 1200 1600"`:

```
126,1600 140,1583 158,1560 182,1527 208,1489 232,1450 254,1419 297,1387 340,1365 397,1342 460,1318 523,1291 585,1263 641,1236 692,1211 739,1189 780,1168 826,1139 854,1113 867,1089 868,1075 862,1054 843,1037 805,1027 736,1020 655,1014 577,1008 510,1004 454,999 465,993 502,977 542,953 576,927 610,899 649,866 686,821 721,774 752,734 782,688 813,637 838,592 849,565 846,542 829,515 803,487 779,460 770,438 771,414 784,383 804,347
```

Camps, in % of the picture (left, top): 1 (18.1, 92.1), 2 (59.8, 74.9), 3 (50.4, 63.1), 4 (50.6, 56.3), 5 (68.6, 38.7), 6 (67.0, 21.7).

Camps 3 and 4 are close together, so put their labels on opposite sides.

### 7. The maths
**€3,540 over 6 months. €2,350 of that is your website.**

**The bar (new UI).** One horizontal bar, 100% = €3,540, split by a hairline: website €2,350 (66.4%) and monthly search work €1,190 (33.6%). Figures in the display face, labels in mono. White and `surface-2` on navy, no second colour.

Under it: **That leaves about €198 a month for the search work.**

Then two columns, `CompareColumns` or simpler:

| | The Zenith | The Search Ascent |
|---|---|---|
| Price | €2,350 once | €590 a month for 6 months |
| Website | Up to 12 pages in 5 weeks | The same website |
| New pages and articles | None | 20 by month 6 |
| AI search tracking, technical SEO, monthly report | No | Yes |
| Best if | You only need the website | You also need people to find it |

Button: **Book a call**, white fill.

### 8. The terms
**The terms, before you call**

`DividedList`, icon and heading left, one line right. No fine print, no accordion.

| Icon | Heading | Line |
|---|---|---|
| `calendar` | 6-month minimum | €590 a month, paid monthly from the first month |
| `key-round` (new) | The website is yours after month 6 | Once those 6 payments are made |
| `log-out` (new) | If you leave early | The remaining months of the 6 are due |
| `clock` | After month 6 | Month to month. Either of us can end it with 30 days' notice |
| `server` | What you pay for separately | Your domain, hosting or platform plan, any paid apps, and ad spend. You pay them directly, so every account is yours |

These must say the same as the terms page (`content/legal.ts`).

### 9. What we can and can't promise
**We control the climb, not the weather**

Two `glassRim` panels, one each side of the tracks. On phones, one above the other with the picture showing between them.

**We promise**
- The website, live in 5 weeks once we have your content
- 4 new pages and articles every month after launch
- A report that shows what moved and what didn't
- A straight answer when something isn't working

**Nobody can promise**
- A position on Google
- That ChatGPT will name you
- Results in the first weeks. On competitive searches, movement typically takes three to six months

Use a filled tick for ours and a circled cross for the rest, as in the comparison table. No red and no green.

The first promise needs the owner's OK before launch, because the 5-week guarantee is still switched off.

### 10. More clients
**Clients who stayed**

Three quotes from `testimonials-data.ts`: `ben-hall`, `finlay-wellington`, `flynn-blackie`. Lead with Ben's, the other two smaller. Word for word, with the verified tick.

### 11. Already have a website?
**Keep your website. Get the monthly work for €390.**

Line: Your site stays. We start with what's holding it back, then do the same monthly work: 4 new pages and articles, improvements, AI search tracking, technical SEO and a report. 3-month minimum.

Buttons: **Book a call**, and **Get a free website audit** as the quieter one.

Use `CtaBanner` with a third scene, `camp`, in `ctaScenes`. The tents must stay visible, so the text keeps to the left half from tablet up and gets the stronger scrim on phones.

Add the €390 plan to `content/packages.ts` as its own export, so the price is written once. Don't add it as a fourth card on the homepage or /pricing.

### 12. Is it for you?
Use `FitTable`.

**A good fit**
- You need a new website and want people to find it
- Your customers search before they buy
- You can commit to 6 months

**Not a fit**
- You only need a website: The Zenith, €2,350
- You need something small and quick: Website in a week, €750
- You need enquiries this week: ads are faster, and we quote those separately

### 13. Questions
Use `Faq`, with FAQPage schema that matches the visible text.

1. **Why not just pay €2,350 for the website?** If you only need a website, do that. The Search Ascent costs €1,190 more over 6 months and adds the monthly work: 20 new pages and articles by month 6, improvements to your pages, technical SEO, AI search tracking and a report every month.
2. **How long does SEO take to work?** Months, not weeks. Your website goes live in week 5 and the monthly work starts then. On competitive searches, movement typically takes three to six months. Nobody can guarantee a position.
3. **What is AI search?** It's when someone asks ChatGPT, Gemini, Perplexity or Google a question and gets an answer instead of a list of links. Those answers name only a few businesses. We write your pages so these tools can tell what you do, where and for whom, then check whether they mention you.
4. **Who writes the pages and articles?** We do. We plan, write and publish them, so you don't have to.
5. **What happens if I leave before month 6?** The remaining months of the 6-month minimum are due.
6. **What happens after month 6?** The website is yours. The monthly work carries on month to month, and either of us can end it with 30 days' notice.
7. **What else will I pay for?** Your domain, hosting or platform plan, any paid apps, and ad spend if you run ads. You pay those directly.
8. **Are Google Ads included?** No. We run Google and Meta ads too, and quote them separately.
9. **I already have a website. Can I just get the monthly work?** Yes, for €390 a month with a 3-month minimum.

### 14. Close
**See where you stand before you decide**

Line: Book a free 20-minute call, or start with a free audit of the website you have.

Buttons: **Book a call**, **Get a free website audit**. Use `ClosingCta` with the summit loop in place of the usual mountain. It comes last, after the questions, as on the audit page.

## Icons

Use `FeatureIcon`: 1.75 stroke, `currentColor`, in the 6px square chip. Four are missing. They're from Lucide, on a 24 grid:

```
file-text   M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z M14 2v5a1 1 0 0 0 1 1h5 M10 9H8 M16 13H8 M16 17H8
refresh-cw  M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8 M21 3v5h-5 M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16 M8 16H3v5
key-round   M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z  + circle cx 16.5 cy 7.5 r .5, filled
log-out     m16 17 5-5-5-5 M21 12H9 M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4
```

No custom illustrations, no coloured icons, no emoji.

## Search

- **Title:** Website and SEO Package, €590 a Month | Zenith Digital
- **Description:** A new website and monthly SEO for one price. €590 a month, no website fee upfront, and 4 new pages and articles every month after launch.
- **Schema:** follow the other service pages: Service with a monthly Offer at €590, FAQPage, BreadcrumbList. Google says no special markup or files are needed for its AI answers, so don't add extra. Do add the page to the sitemap, llms.txt and pricing.md, as with every page.
- **Keep it apart from `/services/seo-aeo-ppc`.** That page is for "Wix SEO agency" and people who already have a site. This one is for "website and SEO package". Link each to the other once.

## Links to add elsewhere

1. The Search Ascent card on the homepage and /pricing: the main button becomes **See how it works** and leads here. **Book a call** becomes the second button.
2. `/blog/website-redesign-google-rankings`: a link to this page. It already shows on Google for "who handles redesigns with seo in mind". The post is in Sanity, so list the change for the owner instead of making it.
3. `/services/seo-aeo-ppc`: one line, "Need a new website too?"
4. The Services menu and `/services`.

## Before you call it done

- Phone, tablet, laptop and desktop with no sideways scroll, and text never crossing a climber or the summit.
- 4.5:1 for all text on photos, checked at the lightest and darkest spots.
- Reduced motion: stills, a finished chart, and the climb at rest.
- Prices come from `content/packages.ts`, terms match the terms page, and the guarantee appears nowhere.
- Tell the owner what still needs a yes: Ivan's permission, and the "live in 5 weeks" promise in section 9.
