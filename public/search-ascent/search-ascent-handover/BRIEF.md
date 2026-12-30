# The Search Ascent page: `/services/website-and-seo`

Pavle's sales page for our main package. Judge it by calls booked.

## How to use the design

**The site's own pages are the guideline. The design in this folder is a 75% prototype, and you do the last 25%.**

The guideline is the new homepage (`/`), the free audit page (`/free-website-audit`) and the booking page (`/book-a-call`), with `DESIGN.md` behind them. Study all three on localhost before you start: type sizes, spacing, grid, corners, borders, buttons, fields, how photos and glass are used, how things move, how they fold on phones. This page should look like the same person made it on the same day.

So when the prototype and those pages disagree, **the pages win**. Use the components and tokens that exist, before anything drawn in the prototype. Every size, colour and timing in this brief is a starting point, not a spec.

**Decided, keep these:**

- The order of the sections, what each one says, the prices and the terms
- Pavle's own calls: the homepage case study cards, the button style, the centred hero with four animated tabs, the wall of past websites, the 50/50 climb with steps on the left and the mountain on the right, the two-row wall of testimonials, the half calendar, half message booking, more mountain ranges, and no café examples
- The feel: a landing page that sells, with big real screens, few words and movement. Not an editorial page

**Yours to polish:**

- Type scale, spacing and rhythm from one section to the next
- Proportions inside cards, alignment, and how much air there is
- Timing and easing of every animation, hover and focus states
- Phone and tablet layouts
- Anything that looks clumsy, crowded, repeated or generic. Fix it, and say what you changed

You don't need to send a plan. Make the calls yourself, and explain the bigger ones at the end. Pavle's own calls above stay as they are: if you'd do one differently, build it his way and suggest yours at the end.

## What's in this folder

- `design.html`: the prototype of the whole page, working. Open it in a browser and make it narrow for the phone version. Take the idea of each section from it, not the code or the exact sizes. Its calendar, time zone and form are only for show.
- `screens/`: every section on desktop (1440) and phone (390), numbered in page order.
- `images/`: the 16 client websites for the hero wall, and a still of the summit for the booking section.

## The page, top to bottom

| # | Section | Status | Ground |
|---|---|---|---|
| 1 | Hero, four-tab window, logos | New | Climbers photo, `climb-hero-loop` |
| 2 | Your buyers are searching right now | **On localhost.** Only change the café examples and "5 weeks" | `ranges-night` |
| 3 | Everything it takes to get found | **On localhost.** Only change the café examples and "5 weeks" | Pale, cards as built |
| 4 | Real clients. Real numbers. | New, with the homepage cards | White |
| 5 | Client videos and written testimonials | New | `ranges-dusk` |
| 6 | Your first 6 months | New | Pale left, `route-ranges` right |
| 7 | Say goodbye to | New | Pale |
| 8 | Pricing | New | `ranges-day` |
| 9 | Before you book | New | Pale |
| 10 | Pick a time, or leave a message | New | Summit, `climb-summit-loop` |

Anything on the page today that isn't in this table comes off, including the Bel'Istria chart and "A €2,350 website, then new work every month". Delete a component only when nothing else uses it: `ProblemScenes.tsx`, `LastUpdatedScene.tsx` and the `problem` copy are already unused.

## Rules for the whole page

- **Header and footer:** keep the site's own. The slim ones in the prototype are only a frame.
- **Prices and counts** come from `content/packages.ts`. All other words go in `content/search-ascent.ts`.
- **"3 January spots left"** comes from the same place as the site's top banner, and disappears when that does.
- **Corners, borders, type and spacing:** from the three guideline pages, also where the prototype is rounder or bigger. Sections 2 to 4 already follow them.
- **Glass:** use the glass from the homepage and the audit page. Pavle likes it properly blurred and see-through, not a flat grey box.
- **Shadows on cards:** follow `DESIGN.md`. If a card that floats over a photo really needs one to read, use it there and tell him at the end.
- **Loops:** `climb-hero-loop` and `climb-summit-loop` (mp4 and webp) are in a zip Pavle has. If they're not in `public/search-ascent/`, build with the stills and tell him. Play them with `PeakVideo`. Phones always get stills.
- **Pictures of mountains** are AI-made. Never caption them as a real place, climb or client.
- **Motion:** only on screen, only `transform` and `opacity` where you can, and a finished still picture with reduced motion.
- **Text on photos:** at least 4.5:1 at every width.
- **Copy:** plain words, sentence case, no em dashes. Never promise a ranking, a lead or a date.
- **Phone bar:** "€590 a month, website included" with "Book my free call", once the hero is gone. Hide it in the booking section.

---

## Buttons, everywhere (owner: "I like your button styles")

Change the shared `Button` (`components/ui/Button.tsx`) and `.btn-animated`, so every page gets it. Not a one-off for this page.

What makes them work: they look like something you can press. A thin light line along the top edge and a soft shadow under it, on the same dark fill.

- **Main button on light:** the existing Midnight Ink gradient and hover pan stay. Add `box-shadow: inset 0 1px 0 rgba(255,255,255,.28), 0 12px 24px -12px rgba(2,1,58,.65)`.
- **Main button on dark or on a photo:** white fill, ink text, `box-shadow: inset 0 -2px 0 rgba(10,16,32,.08), 0 14px 28px -14px rgba(0,0,0,.5)`. Hover fill `#e6ebf6`.
- **Second button:** white fill, 1px `#d5dae6` border, ink text, no shadow. Hover fill `#f4f6fa`.
- **Shape:** 6px corners, text at Medium weight, 9px gap to the arrow. Keep the current arrow swap on hover.
- **Sizes:** normal is 48px high with 12px 24px padding and 16px text. Large, for the hero and one button per section, is 58px high with 16px 30px padding and 18px text.
- **Pressed:** drop the shadow and keep `active:scale-[.99]`.
- **Phones:** full width, same heights.
- **Focus:** the current outline stays.

`DESIGN.md` says no shadows anywhere (The Zero Lift Rule). The owner has approved an exception for buttons, so write that in. Cards and panels stay flat, apart from one that floats over a photo and needs it to read.

Check: the header buttons, the pricing cards, the booking card and the audit form, on white, navy and photos.

## Section 1. Hero
H1: **Get a new website. Then get found on Google and ChatGPT.** Line under it: We build it in 30 days, then publish 4 new pages and articles every month. €590 a month, no website fee upfront. One button, "Book my free call", then the client faces with "100+ websites launched".

Centred, 48px heading on two lines (32px on phones), text in open sky, climbers and summit never behind text, the four-tab window under it. Loop: `climb-hero-loop`.

The window holds four scenes on mountain photos, 7.5s each, that act something out with hardly any text:

1. **Your new website:** a tilted wall of 16 real client websites, four columns drifting slowly in opposite directions (46s a loop) with the mountains showing through the gaps. Columns slide in one after another when the tab opens. One white card, bottom left: "100+ websites launched". The 16 pictures are ready in `images/sites/`, named by column and row. Leave MOD Digital's own site out: it sells a similar offer. Tilt: perspective 1700px, rotateX 16deg, rotateZ -9deg.
2. **New pages every month:** small pages fall and stack into a staircase, month 2 to month 6, while the number counts 0 to 20 and a flag goes up. The counts come from `content/packages.ts`.
3. **Found on Google:** a search types itself, three results appear, and Your Business climbs past them until a cursor clicks it. Labelled "Example": it isn't a promise of a position.
4. **Named by ChatGPT:** a question ("Who's a good bookkeeper for my law firm?"), three typing dots, two faint answers, then Your Business rises in the middle with a tick. The picture in the Your Business box is a small drawn website, never mountains.

**No café examples anywhere.** Use law firms: "bookkeeper for law firms", "What does a bookkeeper cost for a law firm?". The two sections already on localhost (`BuyersSearching.tsx`, `EverythingItTakes.tsx`, copy in `content/search-ascent.ts`) still say cafés, so change those too.

Play only the open tab's scene, only on screen. Stop turning by itself once someone picks a tab. With reduced motion show each finished picture.

Under the window: "Businesses that already trust us" with the eight client logos and the three Wix badges in one bordered grid. Reuse the logo files the site already has.

## Sections 4 and 5. Results: "Real clients. Real numbers."
Replaces the Bel'Istria section and its chart.

**Reuse the homepage case study cards exactly as they are. Don't design a new card.** Use the same component as "Real examples of how our websites helped businesses drive growth" on the homepage: website picture on the left, dark panel on the right with the logo, one line, two numbers and "View case study". Same sizes, spacing, 8px radius, texture, hover and phone layout. If it's tied to homepage content, make it take its content as props; don't copy it. Pavle picked this over a glass version, so no glass here.

White section, like the homepage. Only the content changes:

| Client | Line | Number 1 | Number 2 | Link |
|---|---|---|---|---|
| Scottish Luxury Experience | The website behind luxury trips across Scotland, live in four weeks | $521k: Booked trips in 7 months, with MOD Digital | 48x: Return on ad spend | /case-studies/scottish-luxury-experience |
| Hunting Brook Gardens | The landing pages that sell Jimi Blake's garden courses and events | €140k: Course and event sales, with MOD Digital | 7+: Landing pages built | /case-studies/hunting-brook-gardens |
| Bel'Istria | A new website, then monthly work on Google and AI search | Almost 4x: Times shown on Google, year on year | +46%: Clicks from Google, year on year | /case-studies/belistria |

- Keep "with MOD Digital" in the labels. Those results come from ads plus our pages, not search work.
- Hunting Brook has no logo in the repo, so show the name as text at the logo's height. Picture: /case-studies/hunting-brook-gardens/card.webp. If it shows an old start date or "spots left", ask Pavle for a new shot.
- Bel'Istria's numbers are approved by the client. Small line under the section: "Bel'Istria figures: Google Search Console, 1 October to 27 December, 2026 against 2025."
- Under the cards, one bordered row of three: €1M+ in client campaign sales on pages we built with MOD Digital; Genroks AI 10+ ISO projects closed since launch; Knode AI 3 weeks from kickoff to a live 10-page website.
- The three client videos follow in their own dark section with the blue mountain ranges behind: "Don't take our word for it. Press play."
- Under the videos, "And in writing": a two-row wall of love. Rows drift slowly in opposite directions (84s and 96s), pause on hover and keyboard focus, and fade out at both edges. Dark glass cards, no border: 384px wide, 300px on phones, quote, photo or initials, name, role. 8 people per row. With reduced motion the rows scroll by hand.
  - Row 1: Uros Stanimirovic, Jim Steele, Marko Georgievski, Ben Hall, Anna Magyulan, Bates Green, Les Marie, Erin Camp.
  - Row 2: Ivan Belobrajdic, David Connel, Ivana Lesevic, Nick Timaskovs, Evy Hansen, Traci Alexander, Joshua Christopher, Blake Bowles.
  - Take the exact wording from `content/testimonials.ts`. The design shortens some to their first sentence or two; cut only at the end of a sentence. Use everyone's photo where the site has one.
  - Then the link "Read all the testimonials" to /testimonials.

## Section 6. "Your first 6 months, mapped out": 50/50
Steps on the left, the mountain on the right, touching the right edge of the screen and as tall as the section.

- Left: six steps on a vertical line, all readable at once. Each has the time, a title, one line on what we do, and an arrow line with what to expect:
  1. First 30 days, We plan, write, design and build: You see it early and tell us what to change
  2. Day 30, Your new website goes live: A site that's ready to take enquiries
  3. Month 2, The search work starts: New pages start showing up on Google
  4. Month 4, It adds up: First leads from search can start coming in
  5. Month 6, 20 new ways to find you: You see which pages bring people in
  6. After month 6, The website is yours: You decide what happens next
- Keep "can start" and the line under the steps ("How fast it moves depends on your market, so nobody can promise you a date."). We don't promise leads.
- Right: the route draws up to the current step, a big number counts new pages (0, 0, 4, 12, 20, 20, from `content/packages.ts`), and a "New enquiry" card appears from month 4. Picture: `route-ranges`.
- It moves to the next step every 4.2 seconds while on screen, and stops for good once someone clicks a step or a pin. Steps and pins do the same thing. No automatic moving with reduced motion.
- Phone: heading, then the mountain, then the steps.

## Section 7. Rolling line: "Say goodbye to ..."
The active phrase sits level with "Say goodbye to", the last one faded above it, the next one faded below. Order: a website nobody visits, a big bill upfront, writing it all yourself, a site that never changes, reports you can't read.

## Section 8. Pricing: "Website and search work. One monthly price."
Two cards that line up row by row, and one strip of terms under them. 1080px wide, 16px between everything, the first card 1.3 times as wide as the second.

Both cards have the same rows at the same height (use `subgrid`): name and one line, price, button, what's included, footer.

| | The Search Ascent | Already have a website? |
|---|---|---|
| Card | White, with the "3 January spots left" tag | Light glass, no border |
| Line | A new website, then monthly work to get it found. | Keep your site and get the monthly work. |
| Price | €590 a month | €390 a month, same size |
| Under it | Website, domain and hosting included. 6-month minimum. | You keep your site. 3-month minimum. |
| Button | Book my free call | Ask about this plan (second button style) |
| Included | Eight points in two columns, with "Domain and hosting" as one of them | Five points in one column |
| Footer | Bar: Website €2,350, Search €1,190. "That's €3,540 over 6 months. Take off the website and the search work costs you about €198 a month." | "Not sure which one? We'll look at your site on the call and tell you if it's worth keeping." |

Terms strip, same light glass, four columns (one column on phones): Paid monthly / If you leave early / After month 6 / What's extra. The words are in `design.html`.

**Domain and hosting are now included in The Search Ascent.** The site used to say the client pays for them separately. Find every place that still says so for this package (`content/packages.ts`, `content/search-ascent.ts`, questions, schema, `llms.txt`, the pricing page, the terms) and change it. Don't change the other packages. The terms page is a legal text, so don't change it yourself: put your suggested wording in your message at the end. When a client stops after month 6, we transfer the domain and hosting to them, and they pay for them from then on.

**"Live in 30 days", everywhere, for The Zenith and The Search Ascent.** It replaces "5 weeks" for these two packages: `content/packages.ts`, the homepage and pricing page cards, service pages, questions (the old homepage one says "larger builds in about five"), page titles and descriptions, schema, `llms.txt` and share images. Search the whole repo for "5 weeks", "5-week", "five weeks" and "week 5". Keep "once we have what we need from you" next to it once per page. Don't touch the times in case studies or testimonials (3 weeks, 4 weeks, 1.5 weeks): those are what happened. Website in a week and landing pages keep their own times. List any blog post in Sanity that still says 5 weeks.

"Ask about this plan" opens the booking section with "I already have a website" picked in the form. Both buttons go to the booking section on this page, not to another page.

## Section 9. "Before you book, you're probably asking"
Heading and a "What we promise, and what nobody can" card on the left, six questions on the right, the first one open. The words are in `design.html`. The FAQ schema must match them exactly.

## Section 10. Booking: half calendar, half message
Laid out like bycrawford's booking block, with the calendar and fields from our own /book-a-call page. One pale glass frame with two equal panels, over the summit picture.

- Left, white: "Book a call", month calendar, times beside it, time zone, and a button that repeats the choice ("Book Monday at 14:00"). Use the real availability and booking flow from /book-a-call; don't build a second one.
- Right, blue mountains with frosted fields: "Rather leave a message?", name, email, website (optional), which plan (optional), message, Send message. Same form handling, spam protection and error style as the contact form.
- Reply promise: the same day, on this form and on the site's other contact forms.
- Under 1100px the panels stack, calendar first. On phones the times become one row you swipe.
- On phones, hide the sticky "€590 a month" bar while this section is on screen, so it doesn't cover the form.

## Before you hand it back

1. Check 360, 390, 768, 1024, 1280, 1440 and 1920: nothing cut off, nothing scrolling sideways, no text under 14px.
2. Put it next to the homepage, the audit page and the booking page. Does it look like the same site? Then compare it with `screens/`: is every section at least as good as the prototype, and is nothing missing?
3. Click everything: tabs, steps, pins, calendar, time zone, both forms, every button.
4. Try it with the keyboard only, and with reduced motion on.
5. Run the type check, the linter and a production build.
6. Update `DESIGN.md`: the new buttons, any exception you made and why, and this page's sections. It still describes the old page.
7. Leave everything uncommitted.

## Tell Pavle at the end

These need his answer before the page goes live:

- **Hunting Brook's picture:** does it still show an old start date?
- **"3 January spots left":** still right?
- **Domain:** the homepage says a client's domain is in their name from the start. In this package we transfer it when they stop. Which wording should the homepage use?
