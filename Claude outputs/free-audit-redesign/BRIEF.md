# Free website audit: build brief

For Claude Code with Impeccable, in `zenith-digital-website`. Written 28 December 2026.

The current one-page audit form becomes three pages: the landing page, a step for email and details, and a thank-you page. Pavle has approved the design. It will be the main link from his Instagram and YouTube, so most visitors will be on a phone, inside an in-app browser, and already know his face. Every audit is still done by hand: never show a fake score, scan, progress bar or result.

## What is in this folder

| File | What it is for |
|---|---|
| `1-audit.html`, `2-details.html`, `3-thank-you.html` | The approved design as plain HTML with inline styles. Open them in a browser, and read exact sizes, copy and graphics from them. Buttons do nothing here. |
| `interactive-source.dc.html` | Source of the clickable version. The script at the bottom holds the copy for all four goals, the validation, the error messages and the replies on the thank-you page. |
| `screenshots/` | All three pages at 1440 px and 390 px |
| `assets/pavle-portrait.png`, `assets/pavle-face.png` | New portrait (2048 px) and face crop (512 px) |

These files are a reference, not code to paste in. Rebuild with the site's own components, tokens and Tailwind utilities. `DESIGN.md` and `CLAUDE.md` still apply, apart from the exceptions listed below.

## What must not change

1. **The graphics.** Pavle likes them. Keep all five card graphics, the example email and the example video as they are: same elements, wording, proportions and mountain crops. Build them as real HTML, not images. Don't swap them for icons, stock pictures or new illustrations.
2. **The mountain** (`/textures/zenith-texture.jpg`) as the backdrop on all three pages, fading to white at the top and bottom.
3. **The copy**, word for word, in "we" voice.
4. **The order:** website, then email and details, then thank you.

## Tidying up the landing page

Pavle wants the sections below the hero tidied. This is spacing, alignment and rhythm, not a redesign.

**All sections**
- Put each one in `Section`, with the frame and side rails. The design file leaves the rails out.
- Use one vertical rhythm, from `--section-py` or a single `frameClassName` override. The gaps are uneven now, and the video section is the loosest.
- Start every section heading on the same left edge, at `text-h2`.
- No single-word last lines. "way." and "touch:" in the video section are the visible ones.

**Hero**
- H1 at `text-h1`. On a 390 x 844 screen, the website field and its button must be visible without scrolling, with the nav and announcement bar showing.
- On phones the form and the proof line cover the summit. Move the mountain down so the peak shows below them, and put the three faces and the text on one row if it fits.

**What we'll be looking for**
- Line the goal buttons up with the last line of the heading. On phones, "Visitors" drops onto a row of its own: use a 2 x 2 grid.
- Same inner padding on all five cards. The two large ones use 32 px and the three small ones 24 px, so their headings don't line up.
- In the three small cards, centre each graphic in its area and start all three headings on the same line.
- Changing the goal must not change a card's height or move the page.

**A video made for you**
- Bring the text and the example email closer together, so they read as one unit.
- On phones, the play button covers the grey lines in the example video. Move it clear of them.

**Who's behind your audit**
- The text column looks light beside the portrait. Match its height to the portrait, or make the portrait slightly larger.
- Spread the client logos across the full width, optically the same size. On phones, avoid one logo alone on the last row.

**Questions**
- Use all six questions from the current page, reworded to match the four in the design. Keep the FAQ schema in step with what is visible. The agency answer links to `/partnerships`.

**Closing section**
- Replace the button with the same one-field website form as the hero, so nobody has to scroll back up. Share one component, with unique field ids.

## Pages and routes

| Page | Route | Shell | Search |
|---|---|---|---|
| Landing | `/free-website-audit` (unchanged) | Normal nav, announcement bar and footer | Indexed. Keep the title, description, canonical and H1 |
| Email and details | `/free-website-audit/details` | Logo and "Book a call instead" only, small footer | noindex |
| Thank you | `/free-website-audit/thank-you` | Same as details | noindex |

- Put the last two outside the `(site)` route group, the way `/project-request` works, so the main nav doesn't pull people out of the form.
- For noindex, follow the `/project-request` pattern: page metadata plus the `X-Robots-Tag` header, not in the sitemap, and no robots.txt block. Clear the inherited canonical.
- Add a temporary redirect from `/audit` to `/free-website-audit` for his bio link. `/audit/[slug]` is a real route for private client audits and must keep working. Check that `?from=` survives the redirect.

## How the form works

**Step 1, landing page.** Only the website. Check it with `normalizeUrl` from `lib/validators.ts`, then go to step 2. Once a valid website is typed, its domain replaces "your website" in the headings, cards and example email. Keep the existing `?site=` prefill: the blog's audit panel uses it.

**Step 2, details.** Shows the website with a "Change" link, then email (required), goal (carried over from step 1) and "Anything we should know?" (optional). Submit through the existing `submitAudit` server action, extended:
- Keep the honeypot, rate limit, spam check, Supabase row and notification email.
- Store the goal and traffic source in `payload`, which needs no new column, and add both to the notification email.
- **Spam timing:** `lib/spam.ts` quietly quarantines anything sent within 3 seconds of the form opening. Autofill can beat that on step 2, so carry the time step 1 opened and send that as `ts`. Without this, real leads get no notification.
- If someone lands here without a website, show an empty website field instead of an error.

**Step 3, thank you.** Shows the domain and the delivery date.
- The date is two working days after submission, in Belgrade time, skipping weekends and a list of days off in the content file. Fix the date at submission so a refresh doesn't move it. Ask Pavle for his days off, starting with the New Year period.
- "How do most of your customers find you today?" sends one short follow-up email with the website, email and answer. It is not a new lead, so no second `generate_lead`. If it fails, still show the thank-you reply and log the error.
- Opened directly, with nothing submitted: a neutral message and a link to the audit page.

**Between pages,** use `sessionStorage`, wrapped in try/catch. Never put an email or a typed website in the URL: it would end up in analytics. If storage is unavailable, step 2 still works through its empty website field.

**Traffic source.** `?from=instagram` and `?from=youtube` change the small greeting at the top ("Came from Instagram? Good to see you here") and are saved with the lead. Ignore any other value. Read it in the browser, as `AuditForm` does with `?site=`, so the page stays static.

**Tracking.** Fire `trackLead("free-website-audit")` once per real submission, never again on refresh. Add one event for reaching step 2, following `trackStep`, so drop-off is visible. No personal data in events.

## Pictures and content

- Convert the portrait and face crop to WebP under new names. **Don't overwrite `/pavle.webp`:** other pages use it.
- Signature: `/signature-pavle.png`, shown white with a CSS filter, because the blue disappears against the shirt.
- All copy goes in `content/free-website-audit.ts`.
- Two things are missing: Pavle's Instagram and YouTube handles, and his 30-second hello video. Build both spots so they show nothing while empty. Never ship bracketed text. Without the video, show the portrait with no play button.

## Approved exceptions to the design rules

Update the relevant line in `DESIGN.md`, or the comment in the code, so these aren't "fixed" later:
- The mountain is now also the backdrop for the audit pages, not only the custom pricing tier.
- "Who's behind your audit" is on navy. The comment in `FounderSection.tsx` says founder blocks are always light: that stays true everywhere else.
- The form box and proof line use a blurred white panel, because they sit over a photo.

Still no shadows, no second accent colour and no em dashes.

## What goes away

`AuditCovers`, `AuditWhoFor`, `AuditExample` and the founder block no longer appear on this page. Remove a component only if nothing else uses it: `AuditReport`, for example, is also used by `Audit.tsx` and `PartnerProcess.tsx`.

`components/sections/Hero.tsx` and `content/home.ts` already contain uncommitted homepage edits. Leave them alone.

## Done when

- [ ] Typecheck, lint, `npm test` and `npm run build` pass.
- [ ] Checked at 375, 390, 768, 1024 and 1440 px, with nothing scrolling sideways.
- [ ] The full flow works by keyboard and on a phone-sized screen: wrong website, missing email, Back button, refresh on each page, and direct visits to steps 2 and 3.
- [ ] One test submission gives one row and one email, with goal and source. Tell Pavle before sending it, and mark it as a test.
- [ ] Every field has a label, errors are announced, touch targets are at least 44 px, inputs are 16 px so iPhones don't zoom, and `prefers-reduced-motion` is respected.
- [ ] The hero image loads first, and nothing jumps as the page loads.
- [ ] The five card graphics match the design side by side.
- [ ] One `<h1>` per page.
- [ ] Nothing committed or pushed. Pavle reviews first.
