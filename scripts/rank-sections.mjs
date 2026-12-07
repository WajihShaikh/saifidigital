// Put the strongest screenshots of each case study first.
// usage: node scripts/rank-sections.mjs [--dry]   (also run by import-site-pages.mjs after an import)
//
// Each section screenshot gets a score from what it looks like (how much of it is imagery and colour
// rather than empty background or plain text, and how tall it is) and from its kind (a product grid or a
// gallery shows more of the work than a FAQ or a form). Then, on every page:
//   - the opening section (hero or page header) stays first, so the page still starts at its top;
//   - the other sections follow from strongest to weakest, a section split into "part 2", "part 3"
//     moving as one block in its own order;
// and the pages after Home are ordered by their strongest sections, so contact and legal pages come last.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const pagesFile = path.join(root, "src/content/pages.json");

const KIND_BONUS = {
  "Image gallery": 0.18,
  "Product grid": 0.18,
  Video: 0.15,
  "Story and imagery": 0.12,
  "Service cards": 0.12,
  Team: 0.12,
  "Meet the founder": 0.12,
  Results: 0.1,
  "Reviews and social proof": 0.08,
  Pricing: 0.06,
  "Feature cards": 0.06,
  "Key numbers": 0.05,
  "How it works": 0.04,
  "Call to action": 0.02,
  "Page header": 0,
  "Numbered points": 0,
  FAQ: -0.08,
  "Expandable details": -0.08,
  "Enquiry form": -0.1,
};
const NO_KIND = -0.06;
// Hand corrections after review, by "<slug>/<capture name>" (the file name without its hash).
const ADJUST = {
  "my-yard-vault/home-8": 0.3, // product photos on white read as plain by the numbers
  "my-yard-vault/home-2": -0.2, // the reviews widget left most of the strip empty
};
const captureName = (src) => path.basename(src, ".webp").replace(/-[0-9a-f]{8}$/, "");
const OPENERS = new Set(["Hero", "Page header"]);

const stem = (t) => (t || "").replace(/, part \d+$/, "");

/** How rich a screenshot looks, 0 to about 1. */
export async function looks(file) {
  const W = 256;
  const { data, info } = await sharp(fs.readFileSync(file)).resize({ width: W }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  // Background: the most common colour (quantised) and every pixel close to it.
  const hist = new Map();
  for (let i = 0; i < data.length; i += 3) {
    const k = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
    hist.set(k, (hist.get(k) || 0) + 1);
  }
  let top = 0, topN = 0;
  for (const [k, c] of hist) if (c > topN) {
    top = k;
    topN = c;
  }
  const br = ((top >> 8) << 4) + 8, bg = (((top >> 4) & 15) << 4) + 8, bb = ((top & 15) << 4) + 8;
  let flat = 0, rgS = 0, ybS = 0, rgQ = 0, ybQ = 0;
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (Math.abs(r - br) + Math.abs(g - bg) + Math.abs(b - bb) < 40) flat++;
    const rg = r - g, yb = (r + g) / 2 - b;
    rgS += rg; ybS += yb; rgQ += rg * rg; ybQ += yb * yb;
  }
  const mrg = rgS / n, myb = ybS / n;
  const colorful = Math.sqrt(Math.max(0, rgQ / n - mrg * mrg) + Math.max(0, ybQ / n - myb * myb)) + 0.3 * Math.sqrt(mrg * mrg + myb * myb);
  // Imagery: 8x8 blocks whose colours do not all lie on one line from a dark tone to a light one. Text on a
  // plain fill, however smooth its edges, only mixes its two colours; photos and illustrations mix many.
  let blocks = 0, rich = 0;
  for (let by = 0; by + 8 <= info.height; by += 8)
    for (let bx = 0; bx + 8 <= info.width; bx += 8) {
      blocks++;
      let lo = -1, hi = -1, loL = 1e9, hiL = -1;
      for (let y = by; y < by + 8; y++)
        for (let x = bx; x < bx + 8; x++) {
          const i = (y * info.width + x) * 3;
          const l = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          if (l < loL) {
            loL = l;
            lo = i;
          }
          if (l > hiL) {
            hiL = l;
            hi = i;
          }
        }
      if (hiL - loL < 20) continue;
      const d = [data[hi] - data[lo], data[hi + 1] - data[lo + 1], data[hi + 2] - data[lo + 2]];
      const dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
      let off = 0;
      for (let y = by; y < by + 8; y++)
        for (let x = bx; x < bx + 8; x++) {
          const i = (y * info.width + x) * 3;
          const v = [data[i] - data[lo], data[i + 1] - data[lo + 1], data[i + 2] - data[lo + 2]];
          const k = Math.max(0, Math.min(1, (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) / dd));
          const e = Math.hypot(v[0] - k * d[0], v[1] - k * d[1], v[2] - k * d[2]);
          if (e > 18) off++;
        }
      if (off >= 8) rich++;
    }
  return { flat: flat / n, colorful: Math.min(1, colorful / 70), imagery: blocks ? rich / blocks : 0 };
}

export function score(shot, f) {
  const visual = 0.15 * (1 - f.flat) + 0.1 * f.colorful + 0.75 * Math.min(1, f.imagery * 3);
  // A thin strip shows little; anything a screen tall or more is full value.
  const size = Math.min(1, shot.h / 700);
  const kind = shot.kind ? (KIND_BONUS[shot.kind] ?? 0) : NO_KIND;
  return visual * (0.6 + 0.4 * size) + kind;
}

export async function rankPages(all, { publicDir = path.join(root, "public"), log = false } = {}) {
  const report = [];
  for (const [slug, pages] of Object.entries(all)) {
    for (const p of pages) {
      for (const s of p.shots) {
        const f = await looks(path.join(publicDir, s.src));
        s._score = score(s, f) + (ADJUST[`${slug}/${captureName(s.src)}`] ?? 0);
        s._f = f;
      }
      // Group a section with its "part N" follow-ons, in their own order.
      const groups = [];
      for (const s of p.shots) {
        const last = groups.at(-1);
        if (last && s.title && /, part \d+$/.test(s.title) && stem(s.title) === stem(last[0].title)) last.push(s);
        else groups.push([s]);
      }
      const opener = groups.length > 1 && OPENERS.has(groups[0][0].kind) ? groups.shift() : null;
      const gScore = (g) => Math.max(...g.map((s) => s._score));
      groups.sort((a, b) => gScore(b) - gScore(a));
      p.shots = [...(opener ?? []), ...groups.flat()];
      const best = [...p.shots].map((s) => s._score).sort((a, b) => b - a).slice(0, 3);
      p._score = best.reduce((a, b) => a + b, 0) / best.length;
      if (log) report.push(...p.shots.map((s) => [slug, p.key, s.src.split("/").pop(), s.kind ?? "-", s._score.toFixed(3), s._f.flat.toFixed(2), s._f.colorful.toFixed(2), s._f.imagery.toFixed(2)].join("\t")));
      for (const s of p.shots) {
        delete s._score;
        delete s._f;
      }
    }
    // Home stays first; the rest by their strongest sections.
    const [home, ...rest] = pages;
    const isHome = home && (home.key === "home" || home.key === "index");
    const tail = isHome ? rest : pages;
    tail.sort((a, b) => b._score - a._score);
    all[slug] = isHome ? [home, ...tail] : tail;
    for (const p of all[slug]) delete p._score;
  }
  return report;
}

if (process.argv[1]?.endsWith("rank-sections.mjs")) {
  const dry = process.argv.includes("--dry");
  const all = JSON.parse(fs.readFileSync(pagesFile, "utf8"));
  const report = await rankPages(all, { log: dry });
  if (dry) {
    fs.writeFileSync(process.argv[process.argv.indexOf("--dry") + 1] ?? "rank-report.tsv", report.join("\n"));
    console.log("Report written.");
  } else {
    fs.writeFileSync(pagesFile, JSON.stringify(all, null, 2) + "\n");
    console.log(`Ranked ${Object.keys(all).length} sites.`);
  }
}
