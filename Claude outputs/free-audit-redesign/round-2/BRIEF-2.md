# Free website audit, round 2: new hero and section structure

For Claude Code with Impeccable, in `zenith-digital-website`. Written 28 December 2026.

You already built round 1 (`../BRIEF.md`): the landing page, `/details` and `/thank-you`. This round changes the landing page only, plus one small thing on step 2. Pavle has approved the structure, the copy and the idea of the hero. Everything in `../BRIEF.md` still applies unless this brief changes it.

**Why we're changing it.** The page sold the format (a video, by hand). Visitors want an answer: do I fix this site or replace it, and can I trust the people telling me? So the page now shows what an audit gives you, says who it's for, answers the worry that a web studio always recommends a new website, and shows real work.

## The hero here is a prototype, not a finished design

It was made quickly, outside this codebase, to settle the idea. **`DESIGN.md` and the pages already live decide how it looks. The prototype decides what it does.** Where they disagree on looks, `DESIGN.md` wins.

**Fixed, because Pavle chose it**
- The section order and all the copy
- A centred hero over the moving mountain, with the summit showing and the example audit overlapping the slope
- The example audit: a made-up site, problem then fix, three times, then the verdict, with visitors able to take over
- The proof line from round 1, and the Legend badge pill

**Yours to design**
- Type sizes, spacing, proportions and how the hero breaks on phones
- The browser window (we have `BrowserFrame`), the panel, the numbers, the step row and the buttons (we have `Button`)
- How a problem is singled out. Dimming with an outlined box is one answer, not the answer.
- What the made-up website looks like. It should pass for a real small business site, not a wireframe or one of ours.
- The layouts of sections 2, 3 and 4. The notes there say what to include and what to avoid repeating.

**How to work: Impeccable leads**
1. Impeccable owns the design decisions and the reasons for them. This brief gives the goal, the facts and the copy. The prototype is evidence of what Pavle liked, not a spec.
2. The direction contract in `.impeccable/surfaces/app-site-free-website-audit-page-tsx.md` is pinned to round 1. Unpin it and write a new one, from the visitor, `PRODUCT.md`, `DESIGN.md` and the live homepage, not from the prototype.
3. Impeccable may question anything under "Fixed", with a reason and an alternative. Pavle decides. Don't change those things without asking.
4. Pavle picks the direction before anything is built. Then he sees the hero at 1440 and 390 px before the other sections.
5. Use the prototype only to check behaviour, order and copy. Don't take class names, pixel values, colours or CSS from it.

## What is in this folder

| File | What it is for |
|---|---|
| `hero-source.dc.html` | Source of the hero prototype. It doesn't open on its own. Use it for behaviour and state logic, not for styling. |
| `hero-states/` | All seven prototype states at 1440 px and 390 px, to show what happens in each |
| `assets/audit-peak.mp4` | The mountain with drifting cloud: 1440 x 1080, 10 s, loops cleanly, no sound, 1.2 MB |
| `assets/audit-peak-poster.webp` | Its first frame, for the first paint |
| `assets/example-office.webp` | Photo inside the example website. Replaces `example-ridge.webp`, which is no longer used. |

In the source, `@LEGEND@` is `/certifications/wix-partner-legend.webp`, `@PORTRAIT@` is `/free-audit/pavle-portrait.webp`, and `@IVAN@`, `@FLYNN@` and `@GEMMA@` are the avatars already in `auditHero.proof`. The other `@...@` names are fonts the site already loads. Ignore the nav and announcement bar in it: use the real ones.

Provenance: the video and its poster are made from `zenith-texture.jpg`, the mountain already used on this page. `example-office.webp` is a crop of `public/industries/saas-tech.jpg`, already on the site.

Build with our own components, tokens and Tailwind utilities.

## The new page

| # | Section | Component | Change |
|---|---|---|---|
| 1 | Hero with the example audit | `AuditHero`, new `AuditDemo` | Rebuilt |
| 2 | Who it's for | New `AuditFor` | New |
| 3 | What we'll be looking for | `LookingFor` | Edited |
| 4 | What you get | `VideoExample` | Edited |
| 5 | Before and after, one client quote | Existing `Transformation` | Added |
| 6 | Who's behind your audit | `BehindAudit` | No change |
| 7 | Questions | `AuditQuestions` | Two added |
| 8 | Closing form | `AuditClose` | No change |

All copy goes in `content/free-website-audit.ts`. Use the copy below word for word.

## 1. Hero

**Text column, centred, top to bottom**
1. Pill, replacing the greeting: the Wix Legend badge and "Wix Legend Partner. We review any platform."
2. H1 (Pavle, updated): "Free SEO, performance & conversion audit for your website, reviewed by experts"
3. "We'll go through your site like a customer would and send you a short video: what's putting people off, the three fixes to make first, and whether you need a new site at all."
4. The website field and button. In this hero they sit straight on the page, without the blurred white box around them.
5. "Free. No sales calls unless you ask. If you don't need a rebuild, we'll tell you."
6. The proof line **exactly as you built it in round 1**: three avatars and "97+ websites analyzed. Yours takes 2 business days." in the blurred white panel. Pavle prefers it to the version I tried.

The Instagram and YouTube greetings go. Keep reading `?from=` and saving it with the lead. Delete `Greeting.tsx` and `auditGreeting` if nothing else uses them.

On a 390 x 844 phone, the field and button must still be visible without scrolling.

**The mountain**
- The summit sits just below the proof line, with the example audit overlapping the slope. In the prototype, the picture hangs from the bottom of the text column, so this holds at any text height.
- It fades to white at the top and bottom.
- The poster is the largest paint and loads first. Load and play the video only after that, muted, inline and looping, with no layout shift. With reduced motion or data saver, show the poster only.

**The example audit (`AuditDemo`)**

A browser window on a made-up website. A cursor labelled "Pavle" goes to a problem, that spot is singled out, a panel explains the problem, then the site changes in place to show the fix. After three fixes comes the verdict.

| State | Panel label | Heading | Text |
|---|---|---|---|
| 0 | Fix this before anything else | It never says what you do | We read this twice and still didn't know what's on offer. Most people won't read it twice. |
| 1 | The fix | Now a stranger gets it | One sentence changed. It says what you do, who it's for and how it's priced. |
| 2 | Then this | The way to book is hidden | Contact is the last link in the menu. Someone ready to book has to go looking for it. |
| 3 | The fix | One clear button, in both places | Same button in the menu and under the headline. Nobody has to hunt. |
| 4 | This can wait a month | Your reviews are in the footer | They're good, and hardly anyone scrolls down that far to see them. |
| 5 | The fix | Moved next to the button | The reviews now sit right where people decide. |
| 6 | The verdict | Keep the site. You don't need a new one. | Three changes, in that order. If it had needed a rebuild, we would say that and explain why. |

**The made-up website** is a small accounting firm, "Example & Co". Any business owner should recognise it at a glance, so keep it ordinary, and don't use mountains in it.

| Part | Before | After |
|---|---|---|
| Headline | Welcome to our website | Bookkeeping and tax for small businesses |
| Line below | Passion. Quality. Excellence. | One fixed monthly price. A real person answers. |
| Menu | Home, Services, Blog, News, About, Contact | A "Book a call" button |
| Main button | Learn more | Book a free call |
| Reviews | Five stars in the footer | Five stars and "Rated by our clients", next to the button |

- **Fixes stay fixed** as it moves on, so the verdict shows the finished site.
- **Controls:** the numbers on the site, the four steps below it, the problem/fix button and pause/play. All are real buttons.
- **Timing:** 4.4 s on a problem, 2.8 s on a fix, 6 s on the verdict, then it starts again. Hovering anywhere on the demo pauses it. Choosing anything yourself stops it until you press play. With reduced motion it never starts, but every control works. These are the rules in `useAutoCycle.ts`; extend that hook if it fits cleanly.
- **Whatever singles out a problem** must follow the real element at every width and after fonts load. Don't hard-code its position.
- **Nothing jumps:** swapping a problem for its fix moves nothing else, and the panel keeps one height across all seven states.
- **Always labelled:** "Example audit" in the window bar, and below it "This is an example on a made-up website. Yours will be about your own." Once a valid website is typed, that becomes "This is an example. Yours will be about {site}." The visitor's domain never appears in the window itself: it must not look as if we've already checked their site.
- **For search and screen readers:** put all three problems, their fixes and the verdict in the server HTML as an ordered list, visually hidden. Hide the drawn website and cursor from screen readers. Announce panel changes only when the visitor caused them, never while it plays by itself.

**Build the animation so it's easy to change.** Pavle will work on it in detail next. Keep the states, copy and timings together in one config object, and the movement separate from the content. Keep the movement simple for now: no extra effects.

## 2. Who it's for (new)

Heading: "Who this helps most"

No cards, icons or pictures. It should look different from the questions section, which already uses heading left and rows right. A ruled band with three cells is one option.

| Title | Text |
|---|---|
| People visit, but hardly anyone gets in touch | You've changed a few things yourself and nothing moved. We'll show you where people give up. |
| You're planning a redesign | Find out what needs fixing before you pay for anything. It may be less than you think. |
| You run an agency | You want a second opinion on a client's site, or a stronger case for your pitch. |

The agency cell links to `/partnerships`: "See partnerships".

Below, set apart from the three: "Not the right fit: sites that aren't live yet. Book a call instead." The last sentence links to `/book-a-call`.

## 3. What we'll be looking for (edited)

- Keep the heading, the goal buttons and four cards with their graphics unchanged.
- **Remove the fifth card**, "You'll get three fixes, in order". The hero now shows it.
- Rework the card layout so four look intended, not like five with one missing.
- **Add a plain text list below the cards.** The cards are visual, and Google and AI assistants need to read what's covered. Use an H3, "What does a free website audit cover?", and a real `<dl>`:
  - **Enquiries:** unclear buttons, missing proof, and anything that gets in the way of contacting you.
  - **Search and AI:** page titles, structure, and whether Google and ChatGPT can tell what you do.
  - **Speed:** what's slow on a phone, what's causing it, and which fixes are worth doing.
  - **Design and trust:** whether you look credible in the first few seconds.
  - **Copy:** what your headlines tell a first-time visitor, and where they lose them.

## 4. What you get (edited)

- Heading: "A video, three fixes and a straight answer"
- Text: "Everything arrives in one email, and it's yours either way. Forward it to your developer or whoever runs your website."
- Then these three things:
  - **The video.** 5 to 10 minutes, with your own site on screen while we talk you through it.
  - **The three fixes, in writing.** In order, with a rough idea of the work each one takes.
  - **Keep it, fix it or rebuild it.** What we'd do if it were our site, and why.
- Keep the "Get mine" button.

**The example email**
- **Remove the play button.** It does nothing, and that hurts trust on a page selling a video.
- Add an empty `clip` slot in the content file. While it's empty, show the drawn video still without a play button. Once Pavle adds a real clip, show it there with normal controls. Never ship a button that does nothing.
- Below the still, add the written fixes:
  1. Say what you do in the first line. About an hour.
  2. One clear button to get in touch. Half a day.
  3. Move your reviews up. This can wait a month.
- This email now names specific findings, so it must use `example.com`, not the visitor's domain. Otherwise it reads as a result for their site. Keep the caption "Example of the email you'll get".

## 5. Before and after (added)

- Use the existing `Transformation` component as it is, with its tabs and drag slider. Don't build a new one.
- Heading: "Before and after". Support: "Real client projects. Drag to compare."
- Show all five projects, as on the homepage: set `transformationPlacements.freeAudit` to the same list as `home`.
- **Don't suggest these came from audits.** They're design projects.
- Below the band, one ruled row with Jim Steele's quote from `content/testimonials-data.ts`: his words unedited, his photo, name and role, plus "Website client".

## 7. Questions (two added)

Add these after "Is it actually free? What's the catch?". They go into the FAQ schema from the same items, as now.

- **Should I get an audit before a redesign?** Yes, if you can. It shows what's holding the site back, so you don't pay to rebuild the same problems into a new one. Sometimes the site you have only needs a few changes, and we'll tell you if that's the case.
- **How do I choose an agency to audit my website?** Ask who does the work, what you'll receive, and whether they'll tell you when you don't need a new website. A useful audit is done by a person, looks at how visitors get in touch as well as SEO and speed, and ends with a short list of fixes in order.

## Step 2: done, leave the logic as it is

Pavle wanted this step quick, so it now asks for the email and one optional note. The website shows as a row that turns into a field when "Change" is pressed. The goal isn't asked again: one clicked on the landing page goes along as a hidden field. Checks for the website and email are in `lib/auditFields.ts`. Styling can change, but don't add questions or rename the `audit-ref` field.

## Search

- Title: "Free Website Audit: SEO, Speed & Conversion | Zenith Digital"
- Description: "A free SEO, speed and conversion audit of your website, reviewed by experts. You get a short video, three fixes in order, and whether you need a new site."
- Give the page its own Open Graph title and description. It inherits the homepage's now, so a shared link shows the wrong text.
- URL and canonical stay the same.

## Design rules for this round

- Neighbouring sections shouldn't share a layout. Check the page as a whole, not section by section.
- Approved exceptions, to record in `DESIGN.md`: the moving mountain on this hero, and any colour used inside the made-up website. It belongs to the example, isn't a new brand colour, and appears nowhere else.
- Still no shadows, no second accent colour, no em dashes, no fake scores or scans.

## Not in this round

- The confirmation email and holiday dates. Leave the email code alone.
- The detailed animation work. Pavle will do that with you afterwards.
- `components/sections/Hero.tsx` and `content/home.ts`, which hold separate uncommitted homepage edits.

## Done when

- [ ] Typecheck, lint, `npm test` and `npm run build` pass.
- [ ] All seven hero states do what the prototype does, with the copy word for word, and look like they belong on the live homepage.
- [ ] Checked at 375, 390, 768, 1024 and 1440 px, with nothing scrolling sideways and the right element singled out at each width.
- [ ] The demo works by keyboard, pauses, and stays still with reduced motion.
- [ ] Nothing jumps as the page loads, as the demo plays, or when the goal changes. Pausing the demo stops all its timers.
- [ ] The poster is the largest paint, and the video doesn't delay it.
- [ ] With JavaScript off, every section's text is still there, including the three problems, fixes and verdict.
- [ ] The visitor's domain never appears next to an example finding.
- [ ] Round 1 still works: form, step 2, thank-you page, `?site=`, `?from=` and `/audit`.
- [ ] Nothing committed or pushed. Pavle reviews first.
