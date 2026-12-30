/**
 * Makes the square website picture for a case study card: a browser window on a
 * wallpaper, 1440 x 1440 WebP. It takes the place of the mockup tool that made
 * public/portfolio-blocky/ (owner, 30 Dec 2026).
 *
 * The window is 77% of the width, so it never touches the sides of the card,
 * which is nearly square on desktop (CaseStudies.tsx). The 4:3 pictures in
 * public/case-studies/<slug>/card.webp do touch them: use those for sliders and
 * grids, and a square one here.
 *
 *   npm run square-card -- screenshot.png wallpaper.jpg public/portfolio-blocky/client.webp
 *
 * screenshot  the top of the website, about 1440 x 900, without the browser around it
 * wallpaper   any picture, at least 1440 pixels on its short side
 *
 * To reuse the window of an old 4:3 card, say where it stands in that picture:
 *   npm run square-card -- card.webp wallpaper.jpg out.webp --window 147,167,1106,716
 */
import sharp from "sharp";

const SIZE = 1440;
const WIDTH = 1106;
const RADIUS = 13;
/** Longest a window may get before the page is cut off at the foot. */
const MAX_HEIGHT = 760;

const args = process.argv.slice(2);
const flag = args.indexOf("--window");
const box = flag >= 0 ? args.splice(flag, 2)[1].split(",").map(Number) : null;
const [picture, wallpaper, out] = args;
if (!picture || !wallpaper || !out || (box && (box.length !== 4 || box.some(Number.isNaN)))) {
  console.error("Use: npm run square-card -- screenshot.png wallpaper.jpg out.webp [--window x,y,width,height]");
  process.exit(1);
}

const page = await windowFrom(picture, box);
const { width, height } = await sharp(page).metadata();
const left = Math.round((SIZE - width) / 2);
const top = Math.round((SIZE - height) / 2);

const rounded = await sharp(page)
  .composite([{ input: svg(width, height, `<rect width="${width}" height="${height}" rx="${RADIUS}" fill="#fff"/>`), blend: "dest-in" }])
  .png()
  .toBuffer();
const shadow = await sharp(
  svg(SIZE, SIZE, `<rect x="${left + 6}" y="${top + 26}" width="${width - 12}" height="${height - 8}" rx="${RADIUS}" fill="#000" fill-opacity=".5"/>`),
)
  .blur(26)
  .toBuffer();

await sharp(wallpaper)
  .rotate()
  .resize(SIZE, SIZE, { fit: "cover" })
  .composite([{ input: shadow }, { input: rounded, left, top }])
  .webp({ quality: 86 })
  .toFile(out);
console.log(`${out}: ${SIZE} x ${SIZE}, window ${width} x ${height}`);

/** The finished window: cut out of an old card, or a plain screenshot with a browser bar on top. */
async function windowFrom(file, cut) {
  if (cut) {
    const [x, y, w, h] = cut;
    return sharp(file).extract({ left: x, top: y, width: w, height: h }).resize({ width: WIDTH }).png().toBuffer();
  }
  const bar = 28;
  const site = await sharp(file).resize({ width: WIDTH }).png().toBuffer();
  const tall = Math.min((await sharp(site).metadata()).height, MAX_HEIGHT - bar);
  const dots = ["#ff5f57", "#febc2e", "#28c840"].map((c, i) => `<circle cx="${18 + i * 17}" cy="${bar / 2}" r="5" fill="${c}"/>`).join("");
  return sharp({ create: { width: WIDTH, height: tall + bar, channels: 4, background: "#fff" } })
    .composite([
      { input: await sharp(site).extract({ left: 0, top: 0, width: WIDTH, height: tall }).toBuffer(), left: 0, top: bar },
      {
        input: svg(
          WIDTH,
          bar,
          `<rect width="${WIDTH}" height="${bar}" fill="#f5f5f6"/>${dots}<rect x="${WIDTH * 0.32}" y="6" width="${WIDTH * 0.36}" height="${bar - 12}" rx="5" fill="#e8e8ea"/>`,
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toBuffer();
}

function svg(w, h, inside) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${inside}</svg>`);
}
