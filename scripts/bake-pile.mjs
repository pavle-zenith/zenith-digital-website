/**
 * Bakes the falling questions on /services/website-in-a-week (WhyItDrags.tsx) into
 * components/sections/website-in-a-week/pile.module.css, so the page needs no
 * physics library. Run it again when a question or its width changes:
 *
 *   npm i --no-save matter-js && node scripts/bake-pile.mjs [seed]
 *
 * Every seed lands differently. `--find` lists the ones that end up readable: nothing
 * past 38 degrees, the big one on top, everything still. The words and their order
 * are in content/website-in-a-week.ts (drags.big); only the widths are here, in a
 * square box 340 wide.
 */
import { writeFileSync } from "node:fs";

import Matter from "matter-js";

const { Bodies, Body, Composite, Engine } = Matter;

const BOX = 340;
const CHIP = 44;
/** Do I need SEO, Which platform, Hosting, Who writes it all, Ads, Is my logo OK, How much, Who can I trust, A blog. */
const WIDTHS = [142, 146, 98, 158, 68, 138, 108, 150, 86];
const BIG = { w: 276, h: 72 };
/** When each one is let go, in seconds: faster and faster, then a breath, then the big one. */
const DROPS = [0.15, 0.6, 1.0, 1.3, 1.55, 1.75, 1.95, 2.12, 2.3, 3.2];
/** High enough to be out of sight above the narrowest card. */
const START = -230;
const FPS = 60;
const SECONDS = 6;
const LAST = WIDTHS.length;

function drop(pick) {
  let seed = (pick * 104729) % 2147483647;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const engine = Engine.create({ gravity: { x: 0, y: 1.15 }, positionIterations: 12, velocityIterations: 10 });
  const wall = { isStatic: true, friction: 0.05 };
  Composite.add(engine.world, [
    Bodies.rectangle(BOX / 2, BOX + 50, BOX * 3, 100, { isStatic: true, friction: 0.7 }),
    Bodies.rectangle(-50, 0, 100, 4000, wall),
    Bodies.rectangle(BOX + 50, 0, 100, 4000, wall),
  ]);
  const bodies = [...WIDTHS, BIG.w].map((w, i) => {
    const big = i === LAST;
    const h = big ? BIG.h : CHIP;
    const x = big ? BOX / 2 + (random() - 0.5) * 24 : w / 2 + 12 + random() * (BOX - w - 24);
    return Bodies.rectangle(x, START, w, h, {
      restitution: big ? 0.08 : 0.22,
      friction: 0.45,
      frictionStatic: 0.8,
      density: big ? 0.004 : 0.001,
      chamfer: { radius: 5 },
      angle: (random() - 0.5) * (big ? 0.3 : 1.5),
    });
  });
  const frames = bodies.map(() => []);
  const falling = new Set();
  for (let f = 0; f < SECONDS * FPS; f++) {
    bodies.forEach((body, i) => {
      if (falling.has(i) || f / FPS < DROPS[i]) return;
      falling.add(i);
      Composite.add(engine.world, body);
      Body.setVelocity(body, { x: (random() - 0.5) * 2, y: i === LAST ? 9 : 6 });
    });
    bodies.forEach(({ position, angle }, i) => frames[i].push([position.x, position.y, (angle * 180) / Math.PI]));
    for (let k = 0; k < 2; k++) Engine.update(engine, 1000 / FPS / 2);
  }
  return { bodies, frames };
}

const far = (a, b) => Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.abs(a[2] - b[2]) * 0.8);

/** Only the frames a straight line between their neighbours would miss. */
function thin(track, from, to, keep) {
  let worst = 0;
  let at = -1;
  for (let i = from + 1; i < to; i++) {
    const t = (i - from) / (to - from);
    const d = far(track[i], track[from].map((v, k) => v + (track[to][k] - v) * t));
    if (d > worst) [worst, at] = [d, i];
  }
  if (worst < 1.1) return;
  keep.add(at);
  thin(track, from, at, keep);
  thin(track, at, to, keep);
}

const arg = process.argv[2];
if (arg === "--find") {
  for (let s = 1; s <= 9000; s++) {
    const { bodies, frames } = drop(s);
    const end = frames.map((f) => f.at(-1));
    const tilt = end.map((f) => Math.abs(f[2]));
    const top = Math.min(...bodies.map((b) => b.bounds.min.y));
    const readable = Math.max(...tilt) < 38 && tilt[LAST] > 2.5 && tilt[LAST] < 13 && tilt.filter((t) => t > 4).length >= 5;
    if (readable && top > 40 && bodies[LAST].bounds.min.y === top && end.every((f, i) => far(f, frames[i].at(-40)) < 0.12)) {
      console.log(s, "top", Math.round(top), "tilts", end.map((f) => Math.round(f[2])).join(" "));
    }
  }
} else {
  const { frames } = drop(Number(arg) || 8766);
  // Stop the clock once the last one lies still.
  let stop = 0;
  frames.forEach((track) => track.forEach((f, i) => far(f, track.at(-1)) > 0.4 && (stop = Math.max(stop, i + 1))));
  const n = (v) => String(Math.round(v * 10) / 10);
  const pct = (i) => `${n((i / stop) * 100)}%`;
  // The box is the container, so a hundredth of its width is 1cqw.
  const w = (v) => `${n((v / BOX) * 100)}cqw`;
  const at = ([x, y, r]) => `translate(${w(x)},${w(y)}) rotate(${n(r)}deg)`;

  // The moment the big one hits: its fall stops getting faster.
  const big = frames[LAST];
  let hit = Math.round(DROPS[LAST] * FPS) + 2;
  while (big[hit + 1][1] - big[hit][1] >= big[hit][1] - big[hit - 1][1] - 0.5) hit++;

  const css = [
    "/* Made by scripts/bake-pile.mjs. Don't edit: run it again. */",
    ".chip,\n.stage {\n  animation: " + `${(stop / FPS).toFixed(2)}s linear both;\n}`,
    ".stage {\n  animation-name: shake;\n}",
  ];
  frames.forEach((track, i) => {
    const keep = new Set([0, stop]);
    const start = Math.max(0, Math.ceil(DROPS[i] * FPS));
    keep.add(start);
    thin(track, start, stop, keep);
    const [wide, tall] = i === LAST ? [BIG.w, BIG.h] : [WIDTHS[i], CHIP];
    // 3 smaller than the block that fell, so there's a gap where they touch. The middle of it is what moves.
    css.push(`.chip:nth-child(${i + 1}) {\n  width: ${w(wide - 3)};\n  height: ${w(tall - 3)};\n  margin: ${w((3 - tall) / 2)} 0 0 ${w((3 - wide) / 2)};\n  animation-name: fall-${i + 1};\n}`);
    css.push(`@keyframes fall-${i + 1} {\n${[...keep].sort((a, b) => a - b).map((f) => `  ${pct(f)} { transform: ${at(track[f])} }`).join("\n")}\n}`);
  });
  const shakes = [[0, 0], [2, 5], [5, -3], [8, 2], [12, 0]];
  css.push(`@keyframes shake {\n  0% { transform: none; }\n${shakes.map(([f, y]) => `  ${pct(hit + f)} { transform: translateY(${y}px); }`).join("\n")}\n  100% { transform: none; }\n}`);
  writeFileSync(new URL("../components/sections/website-in-a-week/pile.module.css", import.meta.url), css.join("\n") + "\n");
  console.log(`${stop / FPS}s, the big one lands at ${(hit / FPS).toFixed(2)}s`);
}
