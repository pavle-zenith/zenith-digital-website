import { euros, websitePackage, type WebsitePackage } from "@/content/packages";
import { landingPages, landingPrices } from "@/content/service-pages/landing-pages";
import { websiteMigration } from "@/content/service-pages/website-migration";
import { SITE } from "@/lib/schema";

/**
 * /openai-product-feed.csv: our published packages as a product feed for
 * ChatGPT (Business Hub > Products, hosted URL; 21 Nov 2026). Format:
 * developers.openai.com/commerce/specs/file-upload/products. Built from the
 * same content as /pricing, so a price changed in content/packages.ts or a
 * service page changes the feed at the next deploy.
 *
 * The Search Ascent is left out: the feed has no monthly price, and €590 there
 * would read as one-time. item_id values are stable; never reuse one for a
 * different package. ZD-MINIMUM and ZD-STUDIO were the packages before 29 Dec
 * 2026 (The Minimum, The Studio), and ZD-LANDING-2 and ZD-LANDING-3 the landing
 * page prices before it, so they are retired.
 * Standard uploads are US-targeted whatever target_countries says (spec,
 * "Geo tagging"), so the row states the US and our real store country.
 */
export const dynamic = "force-static";

/** "From €1,250" -> "1250.00 EUR". */
function eur(published: string | number): string {
  const n = typeof published === "number" ? published : Number(published.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) throw new Error(`product feed: no price in "${published}"`);
  return `${n.toFixed(2)} EUR`;
}

const FIXED = "Fixed price, agreed in writing before work starts.";

type Row = Record<string, string>;

const base = {
  brand: "Zenith Digital",
  seller_name: "Zenith Digital",
  seller_url: SITE,
  availability: "in_stock",
  product_category: "Services > Website design",
  target_countries: JSON.stringify(["US"]),
  store_country: "RS",
  is_eligible_search: "true",
};

function packageRow(id: string, p: WebsitePackage, image: string): Row {
  return {
    ...base,
    item_id: id,
    title: `${p.name}: website design and build`,
    description: `${p.lead} ${p.list.join("; ")}. ${FIXED} ${p.terms}.`,
    url: `${SITE}${p.page?.href ?? "/pricing"}`,
    image_url: `${SITE}${image}`,
    price: eur(euros(p.price)),
  };
}

const landingSummary = landingPages.hero.subhead.split(". ")[0];
const landingIncludes = `${landingPages.included.items.map((i) => i.title).join("; ")}.`;

const rows: Row[] = [
  packageRow("ZD-ZENITH", websitePackage("zenith"), "/before-after/huntingbrook-after.jpg"),
  packageRow("ZD-WEEK", websitePackage("week"), "/portfolio/fortlauderdale.jpg"),
  {
    ...base,
    item_id: "ZD-LANDING-ONE",
    group_id: "ZD-LANDING",
    listing_has_variations: "true",
    variant_dict: JSON.stringify({ pages: "1" }),
    title: "Landing page design and build, 1 page",
    description: `${landingSummary}. One page. ${landingIncludes} ${FIXED}`,
    url: `${SITE}/services/landing-pages`,
    image_url: `${SITE}/portfolio/knode.jpg`,
    price: eur(landingPrices.first),
  },
  {
    ...base,
    item_id: "ZD-LANDING-TWO",
    group_id: "ZD-LANDING",
    listing_has_variations: "true",
    variant_dict: JSON.stringify({ pages: "2" }),
    title: "Landing page design and build, 2 pages",
    description: `${landingSummary}. Two pages. ${landingIncludes} ${FIXED}`,
    url: `${SITE}/services/landing-pages`,
    image_url: `${SITE}/portfolio/knode.jpg`,
    price: eur(landingPrices.first + landingPrices.second),
  },
  {
    ...base,
    item_id: "ZD-MIGRATION",
    title: "Website migration to Wix Studio",
    description: `${websiteMigration.hero.subhead.split(". ")[0]}. URL inventory, 301 redirect map, content and CMS migration, metadata carried across, and 30 days of Search Console monitoring after launch. Priced from this figure; the fixed price is agreed before work starts.`,
    url: `${SITE}/services/website-migration`,
    image_url: `${SITE}/before-after/foxstays-after.jpg`,
    price: eur(websiteMigration.pricing.from ?? ""),
  },
];

const COLUMNS = [
  "item_id",
  "group_id",
  "listing_has_variations",
  "variant_dict",
  "title",
  "description",
  "url",
  "brand",
  "seller_name",
  "seller_url",
  "image_url",
  "availability",
  "price",
  "product_category",
  "target_countries",
  "store_country",
  "is_eligible_search",
];

/** RFC 4180: quote when needed, double embedded quotes. */
function cell(v = ""): string {
  return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

export function GET() {
  const csv = [COLUMNS.join(","), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(","))].join("\n");
  return new Response(`${csv}\n`, {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
}
