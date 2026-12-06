// Import page-by-page captures of live client sites into the project.
// usage: node scripts/import-site-pages.mjs <captureDir> [curation.json]
//
// captureDir holds <slug>/<page>-<n>.webp files and manifest.json (written by the capture script).
// curation.json (optional) removes weak captures after review:
//   { "<slug>": { "dropPages": ["key"], "dropShots": ["key-2"], "rename": { "key": "Name" }, "order": ["key", ...],
//                 "noMobile": true (phone shots blocked by a bot check), "skip": true } }
// Writes public/images/pages/<slug>/... and src/content/pages.json.
import fs from "node:fs";
import path from "node:path";

const [captureDir, curationFile] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "..");
const outImages = path.join(root, "public/images/pages");
const manifest = JSON.parse(fs.readFileSync(path.join(captureDir, "manifest.json"), "utf8"));
const curation = curationFile && fs.existsSync(curationFile) ? JSON.parse(fs.readFileSync(curationFile, "utf8")) : {};

const cleanName = (n) =>
  n
    .replace(/[▾▼⌄›»→↗+]+/g, "")
    .replace(/\s+/g, " ")
    .trim();

const result = {};
let files = 0;
for (const [slug, pages] of Object.entries(manifest)) {
  const c = curation[slug] ?? {};
  if (c.skip) continue;
  const keep = [];
  for (const p of pages) {
    const name = c.rename?.[p.key] ?? cleanName(p.name);
    if (c.dropPages?.includes(p.key) || /^[$\d]/.test(name)) continue;
    const shots = p.shots.filter((s) => !c.dropShots?.includes(path.basename(s.src, ".webp")));
    if (!shots.length) continue;
    keep.push({ key: p.key, name, url: p.url, shots, mobile: c.noMobile || c.dropMobile?.includes(p.key) ? null : p.mobile });
  }
  if (c.order) keep.sort((a, b) => (c.order.indexOf(a.key) + 1 || 99) - (c.order.indexOf(b.key) + 1 || 99));
  if (!keep.length) continue;

  // Copy only the files that survive curation
  const dir = path.join(outImages, slug);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const p of keep) {
    for (const src of [...p.shots.map((s) => s.src), p.mobile].filter(Boolean)) {
      fs.copyFileSync(path.join(captureDir, slug, path.basename(src)), path.join(dir, path.basename(src)));
      files++;
    }
  }
  result[slug] = keep;
}

// Remove folders of sites that are no longer included
for (const d of fs.existsSync(outImages) ? fs.readdirSync(outImages) : []) {
  if (!result[d]) fs.rmSync(path.join(outImages, d), { recursive: true, force: true });
}

fs.writeFileSync(path.join(root, "src/content/pages.json"), JSON.stringify(result, null, 2) + "\n");
console.log(`Imported ${Object.keys(result).length} sites, ${files} images.`);
