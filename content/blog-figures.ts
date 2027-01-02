import type { PostBodyBlock, PostImageBlock } from "@/sanity/lib/types";

/**
 * Pictures inside blog posts (owner request, 2 Jan 2027).
 *
 * They live in the repo for the same reason the covers do
 * (content/blog-covers.ts): the Sanity tooling can't upload image files from
 * where they're made. `withFigures` slots them into the body before it renders,
 * so they use the same image block as a picture added in Sanity Studio, and a
 * post can have both.
 *
 * Files: public/blog/{slug}/{file}.webp, 1600x900. Screenshots are our own
 * client sites on a night mountain; everything else is a drawing of the point
 * the section makes, never a stock photo. Editable versions are on the
 * "Zenith Digital blog covers" canvas in Claude Design.
 *
 * `after` is the `_key` of the body block the picture follows. If that block is
 * deleted in Sanity, the picture is left out rather than landing somewhere
 * wrong. Don't point it at an item in the middle of a numbered list, because a
 * picture there restarts the numbering.
 */
type Figure = { after: string; file: string; alt: string; caption: string };

const FIGURES: Record<string, Figure[]> = {
  "ads-clicks-but-no-leads": [
    {
      after: "b17",
      file: "ad-and-page-match",
      alt: "An ad for kitchen fitting in Leeds leading to a page that says Welcome to our company, and the same ad leading to a page that repeats the ad's words.",
      caption: "The page should open with the words the visitor just clicked.",
    },
    {
      after: "b21",
      file: "long-and-short-forms",
      alt: "A long form with eight fields beside a short form with name, contact details and one question.",
      caption: "Name, contact details and one question are usually enough for a first enquiry.",
    },
    {
      after: "t1",
      file: "hunting-brook-landing-page",
      alt: "A Hunting Brook Gardens landing page for the Plantsperson's Course, with one main button, Reserve Your Place.",
      caption: "A page built for one course launch at Hunting Brook Gardens: one offer and one button.",
    },
  ],
  "ai-built-website-no-enquiries": [
    {
      after: "p1",
      file: "ai-built-page-giveaways",
      alt: "A drawing of a typical AI-built page with four marks: long dashes, no real photos, a wall of text and copy that could belong to any company.",
      caption: "A typical first draft from an AI builder, with the four giveaways marked.",
    },
    {
      after: "b24",
      file: "test-enquiry-steps",
      alt: "Three steps: send a test enquiry from your phone, see it arrive in the inbox, and see it counted in your analytics.",
      caption: "A two-minute test. If it stops at any step, enquiries may be getting lost.",
    },
    {
      after: "b35",
      file: "genroks-ai-homepage",
      alt: "The Genroks AI homepage with the headline Guaranteed ISO Certification Within 10 minutes through our AI Powered Platform.",
      caption: "Genroks AI after its rebuild, when the startup had outgrown its template.",
    },
  ],
  "business-website-cost": [
    {
      after: "p1",
      file: "price-rises-with-the-job",
      alt: "Three steps of rising height: a site that informs, one that brings in enquiries, and one that takes bookings or payments. Each step adds work.",
      caption: "The price climbs with the job the site has to do, not with its number of pages.",
    },
    {
      after: "t2",
      file: "foxstays-homepage",
      alt: "The Foxstays website, a dock management and rental network in South Florida, with List Your Dock and Find a Dock buttons.",
      caption: "Foxstays has two jobs on one site: owners list a dock, and boat owners find one.",
    },
  ],
  "do-i-need-a-new-website": [
    {
      after: "b10",
      file: "keep-or-rebuild-test",
      alt: "The keep-or-rebuild test as a checklist: works on a phone, fast enough, easy to change, describes what you sell, and turns visitors into enquiries.",
      caption: "The keep-or-rebuild test. Five questions, each answered yes or no.",
    },
    {
      after: "p1",
      file: "knode-ai-before-and-after",
      alt: "Knode AI's old homepage on the left and the rebuilt homepage on the right.",
      caption: "Knode AI before and after. The old site described the company it had been a year earlier.",
    },
  ],
  "luxury-travel-website-design": [
    {
      after: "t1",
      file: "bookable-and-tailored-travel-websites",
      alt: "Bel'Istria's website, labelled bookable, beside Scottish Luxury Experience, labelled tailored.",
      caption: "Two luxury travel sites, two different jobs: book a transfer, or start a conversation.",
    },
    {
      after: "b16",
      file: "one-page-per-service-and-area",
      alt: "A grid of three services by three towns, with one page in each of the nine boxes.",
      caption: "One page per service and area. Each box is a page that one search can find.",
    },
  ],
  "outsource-web-development-or-hire": [
    {
      after: "t1",
      file: "two-condition-test",
      alt: "A two by two grid. Steady work and build is what you sell: hire in-house. Steady work only: hire or retain a partner. Build only: outsource with one senior owner in-house. Neither: outsource.",
      caption: "The two-condition test on one page. Only the top left corner is a clear case for hiring.",
    },
    {
      after: "b23",
      file: "agency-and-partner-split",
      alt: "Two columns. Your agency keeps the client, the brief and the quality bar. The partner does the design and build hours, and is invisible to the client.",
      caption: "The split most agencies land on: keep the relationship, buy the hours.",
    },
  ],
  "traffic-but-no-enquiries": [
    {
      after: "b13",
      file: "comparison-window",
      alt: "A timeline of four moments over days or weeks: first visit, comparing competitors, coming back with a partner, and the enquiry.",
      caption: "The comparison window. An enquiry-led site has to pass every one of these visits.",
    },
    {
      after: "p1",
      file: "scottish-luxury-experience-homepage",
      alt: "The Scottish Luxury Experience homepage, with a Discover Scotland headline and a button for its experience builder.",
      caption: "Scottish Luxury Experience asks what kind of trip you want first, then hands you to a person.",
    },
  ],
  "website-redesign-google-rankings": [
    {
      after: "t1",
      file: "surface-structure-substance",
      alt: "Three layers of a website. Surface, the colours and layout, has a small effect on rankings. Structure, the addresses and links, and substance, what each page says, have a large effect.",
      caption: "A new look sits on the surface. Rankings live in the two layers underneath.",
    },
    {
      after: "rc8",
      file: "redirect-old-addresses",
      alt: "Three old page addresses, each redirected to the new page on the same subject.",
      caption: "Each old address goes to the page that now covers the same thing, not to the homepage.",
    },
    {
      after: "b19",
      file: "belistria-one-page-per-service",
      alt: "On the left, a handful of pages covering every service. On the right, five separate pages, one for each Bel'Istria service.",
      caption: "What changed at Bel'Istria: each service got a page of its own, so each search had something to find.",
    },
  ],
  "what-should-go-on-your-homepage": [
    {
      after: "p1",
      file: "seven-homepage-sections",
      alt: "A homepage drawn as seven stacked sections, numbered one to seven, from the headline at the top to the contact details at the bottom.",
      caption: "The seven sections in order, from the top of the page to the bottom.",
    },
    {
      after: "b18",
      file: "two-homepages-compared",
      alt: "The Scottish Luxury Experience homepage beside the Just Stay homepage.",
      caption: "The same seven sections, arranged for one slow decision on the left and two kinds of visitor on the right.",
    },
  ],
  "wix-harmony-vs-wix-studio": [
    {
      after: "b15x",
      file: "moving-between-wix-editors",
      alt: "Three routes between Wix editors. Harmony to Studio Two keeps the design. Harmony to Wix Studio means rebuilding it. Wix Editor to Wix Studio keeps the data and rebuilds the design.",
      caption: "What each move keeps, according to Wix. Checked on 2 January 2027.",
    },
    {
      after: "b18",
      file: "with-and-without-a-cms",
      alt: "On the left, many pages each edited by hand. On the right, one layout that feeds every page.",
      caption: "Without a CMS, one change to the layout is made on every page. With one, it's made once.",
    },
  ],
  "wix-studio-build-time": [
    {
      after: "b8",
      file: "content-clock",
      alt: "Two bars compared. The build clock finishes first. The content clock, made of copy, photos, feedback and sign-off, runs longer, and launch happens when it ends.",
      caption: "The site launches when the slower clock finishes, and that is usually the content.",
    },
    {
      after: "b6",
      file: "knode-ai-homepage",
      alt: "The Knode AI homepage in a browser window, with the headline Uncover and Replicate Your Sales Team's Winning Formula.",
      caption: "Knode AI: ten pages, designed and built in three weeks, because feedback came back in hours.",
    },
  ],
  "wix-studio-premium-brand": [
    {
      after: "p1",
      file: "three-wix-studio-websites",
      alt: "Three websites built on Wix Studio side by side: Scottish Luxury Experience, Knode AI and Bel'Istria.",
      caption: "Scottish Luxury Experience, Knode AI and Bel'Istria, all built on Wix Studio.",
    },
    {
      after: "b23",
      file: "wix-blog-post-prefix",
      alt: "A web address reading yourbrand.com/post/your-article, with the /post/ part highlighted.",
      caption: "The /post/ part can be renamed but not removed, so an old blog's addresses all change.",
    },
  ],
  "wix-to-custom-code": [
    {
      after: "b12",
      file: "techtonnik-custom-code-homepage",
      alt: "The Techtonnik homepage, dark blue with a purple ribbon, after its move to custom code.",
      caption: "Techtonnik after the move. Same addresses, titles and descriptions, new code underneath.",
    },
    {
      after: "p01",
      file: "outgrown-test",
      alt: "Three signals: the site has to do something Wix can't, your team has outgrown the editor, and you need to own the code. One yes is worth a conversation, two usually justify custom code.",
      caption: "The outgrown test. Count your yeses.",
    },
  ],
  "wix-website-not-showing-on-google": [
    {
      after: "b11",
      file: "wix-search-indexing-setting",
      alt: "A drawing of the Wix SEO setting Let search engines index your site, switched on.",
      caption: "The first setting to check, in your Wix dashboard under SEO settings. This is our drawing of it, not a screenshot.",
    },
    {
      after: "b21",
      file: "google-results-page-three",
      alt: "Three pages of search results. Page one is where people click, few click on page two, and a page at position 25 sits on page three.",
      caption: "A page at position 25 is on Google, but very few people click past page one.",
    },
  ],
};

/** The post's body with its repo pictures in place. */
export function withFigures(
  slug: string,
  body: PostBodyBlock[],
): PostBodyBlock[] {
  const figures = FIGURES[slug];
  if (!figures) return body;

  return body.flatMap((block) => [
    block,
    ...figures
      .filter((figure) => figure.after === block._key)
      .map(
        (figure): PostImageBlock => ({
          _type: "image",
          _key: `figure-${figure.file}`,
          alt: figure.alt,
          caption: figure.caption,
          url: `/blog/${slug}/${figure.file}.webp`,
          width: 1600,
          height: 900,
        }),
      ),
  ]);
}
