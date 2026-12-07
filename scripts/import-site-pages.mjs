// Import page-by-page captures of live client sites into the project.
// usage: node scripts/import-site-pages.mjs <captureDir> [curation.json]
//
// captureDir holds <slug>/<page>-<n>.webp files and manifest.json (written by the capture script).
// curation.json (optional) removes weak captures after review:
//   { "<slug>": { "dropPages": ["key"], "dropShots": ["key-2"], "rename": { "key": "Name" }, "order": ["key", ...],
//                 "noMobile": true (phone shots blocked by a bot check), "skip": true,
//                 "notes": { "key-2": { "title": "...", "note": "..." } } } }
// Each section gets a short title and a one-line note on what was built there, written from what the
// capture found in it (headline, buttons, form fields, cards, prices, reviews). "notes" overrides any of them.
// Writes public/images/pages/<slug>/... and src/content/pages.json.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { rankPages } from "./rank-sections.mjs";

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

/** A section title without its ", part 2" number. */
const stem = (t) => (t || "").replace(/, part \d+$/, "");

/** Headline as a reader would quote it: one line, sentence case when the site set it in capitals. */
function quote(h) {
  // "detail.Expertly" (two lines run together) reads as "detail. Expertly"
  let t = (h || "").replace(/\s+/g, " ").replace(/([a-z])\.([A-Z])/g, "$1. $2").trim();
  if (!t) return "";
  if (t === t.toUpperCase() && /[A-Z]{3}/.test(t))
    t = (t.charAt(0) + t.slice(1).toLowerCase()).replace(/([.!?] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
  if (t.length > 72) t = t.slice(0, 70).replace(/\s+\S*$/, "") + "…";
  return t.replace(/[.:,;]+$/, "");
}
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
/** Button text as written on the site, in sentence case if it was set in capitals. */
function button(t) {
  let b = (t || "").replace(/[→↗›»]+/g, "").replace(/\s+/g, " ").trim();
  if (!b || b.length > 30) return "";
  if (b === b.toUpperCase() && /[A-Z]{2}/.test(b)) b = b.charAt(0) + b.slice(1).toLowerCase();
  return `"${b}"`;
}

/**
 * What kind of section this is ("Enquiry form", "Feature cards", ...) and a line on what was built in it.
 * With headingInTitle the section's own heading is already its title, so the note does not quote it again.
 */
function describe(shot, page, index, headingInTitle = false) {
  const d = shot.info ?? {};
  const h = quote(d.heading);
  const q = h && !headingInTitle ? `"${h}"` : "";
  const cta = button(d.cta);
  const home = page.key === "home";
  const nums = d.nums ?? [];
  const stepNums = nums.filter((n) => /^0?\d$/.test(n)).length;
  const money = nums.filter((n) => /^[$€£]/.test(n)).length;
  const pricing = /pric|package|plan|rate|membership|fee|cost|book/i.test(h + " " + page.name);
  if (shot.hero || index === 0) {
    return home
      ? { title: "Hero and first impression", note: `The opening screen leads with ${q || "the core promise"}${cta ? ` and puts the ${cta} button in reach before any scrolling` : ""}, so a visitor knows what the business does within seconds.` }
      : { title: `${page.name} page header`, note: `A clear header${q ? ` with ${q}` : ""} tells visitors where they are${cta ? `, with ${cta} ready as the next step` : ""}, in the same style as the rest of the site.` };
  }
  if (d.inputs >= 2) return { title: "Enquiry form", note: `${q ? `${q} introduces a` : "A"} ${d.inputs}-field form that sends enquiries straight to the team, kept short so more visitors finish it.` };
  if (d.products >= 2) return { title: "Product grid", note: `Products laid out in a clean grid${q ? ` under ${q}` : ""}, with photos and prices visible so shoppers can browse and buy quickly.` };
  if (d.prices >= 2 && pricing) return { title: "Pricing", note: `${d.cards >= 2 ? `${plural(d.cards, "option", "options")} shown side by side` : "Prices shown up front"}${q ? ` under ${q}` : ""}, so visitors can compare and choose without having to ask.` };
  if (money >= 2 || (d.prices >= 3 && !pricing)) return { title: "Results", note: `${q ? `${q} puts real` : "Real"} figures ${q ? "" : "sit "}front and centre, set in large type so the proof is read at a glance.` };
  // "review" also turns up in buttons ("Get a free case review"), so the heading has to say it too.
  const reviewHeading = /reviews|testimonial|\bsay|said|stories|kind words|trusted by|voices|experiences|remember|word for it|feedback|erzählen|geliefd/i.test(h);
  if (d.reviews && reviewHeading && !d.faq) return { title: "Reviews and social proof", note: `${q ? `${q} brings in` : "Brings in"} real client feedback to build trust at the point where visitors are deciding.` };
  if (d.faq && /faq|question/i.test(h)) return { title: "FAQ", note: `Common questions sit in an expandable list, answering doubts before visitors need to get in touch.` };
  if (d.faq) return { title: "Expandable details", note: `${q || "This section"} keeps the detail in expandable rows, so the page stays short and easy to scan while nothing is left out.` };
  if (stepNums >= 3 && !d.steps) return { title: "Numbered points", note: `${q ? `${q} sets` : "Sets"} out ${plural(stepNums, "numbered point", "numbered points")}, each with a short title and line of text, so the whole idea reads in one pass.` };
  if (stepNums >= 3 || (d.steps && d.cards >= 3)) return { title: "How it works", note: `${q ? `${q} walks` : "Walks"} visitors through ${plural(Math.max(stepNums, d.cards, 3), "numbered step", "numbered steps")}, so they know exactly what happens once they get in touch.` };
  if (d.numbers >= 3) return { title: "Key numbers", note: `${q ? `${q} is backed` : "The message is backed"} by ${plural(d.numbers, "headline figure", "headline figures")} set in large type, so the proof is read at a glance.` };
  const founderHeading = /founder/i.test(h) || /^Meet [A-Z][a-z]+$/.test(h);
  const teamHeading = /(our|the|meet the) team|team (behind|on the ground)|people behind|our people|attorneys|lawyers|\bstaff\b|coaches/i.test(h);
  if (teamHeading && !founderHeading && d.cards >= 2) return { title: "Team", note: `Introduces the people behind the business${q ? ` under ${q}` : ""}, with names and roles that make the brand feel personal.` };
  if (founderHeading && d.imgs >= 1) return { title: "Meet the founder", note: `${q ? `${q} puts` : "Puts"} a face to the business with a real photo and a short story in the owner's own words, so visitors know who they will work with.` };
  if (d.cards >= 3)
    return {
      title: /servic|offer|what we|practice|program|solution/i.test(h + " " + page.name) ? "Service cards" : "Feature cards",
      note: q
        ? `${q} is broken into ${d.cards} cards with short titles and text, so visitors can scan what is on offer in seconds.`
        : [
            `Broken into ${d.cards} cards with short titles and text, so the section can be scanned in seconds.`,
            `${d.cards} cards in an even grid, each with its own short title, so visitors can pick out what matters to them.`,
            `Laid out as ${d.cards} equal cards, keeping every point short and the layout calm.`,
          ][index % 3],
    };
  if (d.imgs >= 5 && d.chars < 250) return { title: "Image gallery", note: `A photo grid that lets the work speak for itself, with even spacing so the images read as one collection.` };
  if (d.video) return { title: "Video", note: `${q ? `${q} uses` : "Uses"} video to show the business in action, placed where it supports the message around it.` };
  if (d.ctas >= 1 && d.chars < 380 && d.imgs <= 1) return { title: "Call to action", note: `${q || "A short closing message"} with ${cta ? `a single ${cta} button` : "one clear button"}, giving visitors one obvious next step.` };
  if (d.imgs >= 1) {
    const pics = d.imgs > 1 ? "supporting images" : "a supporting image";
    const link = cta ? ` and a ${cta} link` : "";
    return {
      title: "Story and imagery",
      note: q
        ? `${q} paired with ${pics}${link}, written in the client's voice to explain what they do differently.`
        : [
            `A text block paired with ${pics}${link}, written in the client's voice to explain what they do differently.`,
            `Copy and imagery side by side${link}, so the point lands even for visitors who only skim.`,
            `Short paragraphs set against ${pics}${link}, giving the page a change of pace between denser sections.`,
          ][index % 3],
    };
  }
  return { title: "Content section", note: `${q ? `${q} is laid` : "Laid"} out with clear headings and short paragraphs, so it reads easily on any screen.` };
}

const result = {};
let files = 0;
for (const [slug, pages] of Object.entries(manifest)) {
  const c = curation[slug] ?? {};
  if (c.skip) continue;
  const keep = [];
  for (const p of pages) {
    const name = c.rename?.[p.key] ?? cleanName(p.name);
    if (c.dropPages?.includes(p.key) || /^[$\d]/.test(name)) continue;
    const shots = [];
    for (const [i, s] of p.shots.filter((s) => !c.dropShots?.includes(path.basename(s.src, ".webp"))).entries()) {
      const base = path.basename(s.src, ".webp");
      const pg = { ...p, name };
      const kind = describe(s, pg, i)
        .title.replace(/^Hero and first impression$/, "Hero")
        .replace(/^.+ page header$/, "Page header");
      // The section's own heading, as written on the live site, is the clearest title. The kind of
      // section becomes a small label over it. Lower halves of tall sections continue the one above.
      const h = quote(s.info?.heading);
      const own = h.length >= 3 && h.length <= 64 && !/^[\d\W]+$/.test(h);
      const prev = shots[shots.length - 1];
      // No heading of its own and the same kind as the section above (the rest of a long form, more rows
      // of results): it carries on from that section.
      const carries = s.info?.split || (!own && i > 0 && prev && prev.kind === kind && !s.hero);
      const text = carries
          ? { kind: prev.kind, title: stem(prev.title), note: "The rest of the section above, shown as its own view so it stays readable at full size." }
          : own
            ? { kind, title: h, note: describe(s, pg, i, true).note }
            : { kind, ...describe(s, pg, i) };
      Object.assign(text, c.notes?.[base] ?? {});
      // A heading the page already used (a long section in several views) is numbered: "Pricing, part 2".
      const used = shots.filter((x) => stem(x.title) === text.title).length;
      if (!c.notes?.[base]?.title && used > 0) text.title = `${text.title}, part ${used + 1}`;
      // "Content section" says nothing a reader can use, so it gets no label.
      const label = text.kind === "Content section" ? undefined : text.kind;
      shots.push({ src: s.src, w: s.w, h: s.h, kind: label, title: text.title, note: text.note });
    }
    if (!shots.length) continue;
    keep.push({ key: p.key, name, url: p.url, shots, mobile: c.noMobile || c.dropMobile?.includes(p.key) ? null : p.mobile });
  }
  if (c.order) keep.sort((a, b) => (c.order.indexOf(a.key) + 1 || 99) - (c.order.indexOf(b.key) + 1 || 99));
  if (!keep.length) continue;

  // Copy only the files that survive curation. Each name carries a hash of its content, so a new capture
  // gets a new URL and no browser or image cache can show an old screenshot.
  const dir = path.join(outImages, slug);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const place = (src) => {
    const buf = fs.readFileSync(path.join(captureDir, slug, path.basename(src)));
    const file = `${path.basename(src, ".webp")}-${crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8)}.webp`;
    fs.writeFileSync(path.join(dir, file), buf);
    files++;
    return `/images/pages/${slug}/${file}`;
  };
  for (const p of keep) {
    p.shots = p.shots.map((s) => ({ ...s, src: place(s.src) }));
    if (p.mobile) p.mobile = place(p.mobile);
  }
  result[slug] = keep;
}

// Remove folders of sites that are no longer included
for (const d of fs.existsSync(outImages) ? fs.readdirSync(outImages) : []) {
  if (!result[d]) fs.rmSync(path.join(outImages, d), { recursive: true, force: true });
}

// Strongest screenshots first on every page, and the strongest pages after Home.
await rankPages(result);

fs.writeFileSync(path.join(root, "src/content/pages.json"), JSON.stringify(result, null, 2) + "\n");
console.log(`Imported ${Object.keys(result).length} sites, ${files} images.`);
