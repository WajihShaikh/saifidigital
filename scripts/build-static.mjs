// Build the site as plain files for ordinary web hosting (Hostinger shared hosting and the like) and zip it.
// usage: npm run build:static   ->   out/ and saifi-digital-hostinger.zip
// Upload the zip to public_html and extract it there: the files go straight into public_html.
//
// Static export needs `dynamic = "force-static"` on robots.ts and sitemap.ts, which Cache Components (used
// by the normal build) refuses. So they are set aside for this build only, and robots.txt and sitemap.xml
// are written here from the exported pages instead.
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "out");
const zip = path.join(root, "saifi-digital-hostinger.zip");
const siteUrl = fs.readFileSync(path.join(root, "src/content/site.ts"), "utf8").match(/url:\s*"([^"]+)"/)[1].replace(/\/$/, "");

const aside = ["src/app/robots.ts", "src/app/sitemap.ts"].filter((f) => fs.existsSync(path.join(root, f)));
const hold = fs.mkdtempSync(path.join(os.tmpdir(), "static-build-"));
const restore = () => {
  for (const f of aside) {
    const held = path.join(hold, path.basename(f));
    if (fs.existsSync(held)) fs.renameSync(held, path.join(root, f));
  }
};
process.on("SIGINT", () => (restore(), process.exit(130)));

fs.rmSync(out, { recursive: true, force: true });
try {
  for (const f of aside) fs.renameSync(path.join(root, f), path.join(hold, path.basename(f)));
  execSync("npx next build", { cwd: root, stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });
} finally {
  restore();
  fs.rmSync(hold, { recursive: true, force: true });
}

// Prefetch data for client-side navigation is written as about/__next.about/__PAGE__.txt, but the browser asks
// for about/__next.about.__PAGE__.txt. A static host has no rewrites, so add each file under that name too.
let flattened = 0;
const flatten = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      const files = (d, rel) =>
        fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(path.join(d, f.name), `${rel}.${f.name}`) : [[path.join(d, f.name), `${rel}.${f.name}`]]));
      for (const [src, name] of files(full, e.name)) {
        fs.copyFileSync(src, path.join(dir, name));
        flattened++;
      }
    } else flatten(full);
  }
};
flatten(out);

// sitemap.xml: every exported page, with the same priorities as src/app/sitemap.ts.
const pages = [];
const walk = (dir, rel) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!e.name.startsWith("_")) walk(path.join(dir, e.name), `${rel}/${e.name}`);
    } else if (e.name === "index.html") pages.push(rel);
  }
};
walk(out, "");
pages.sort((a, b) => a.split("/").length - b.split("/").length || a.localeCompare(b));
const priority = (p) => (p === "" ? "1" : p.split("/").length === 2 ? "0.8" : "0.6");
fs.writeFileSync(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((p) => `<url><loc>${siteUrl}${p}/</loc><changefreq>monthly</changefreq><priority>${priority(p)}</priority></url>`).join("\n") +
    `\n</urlset>\n`,
);
fs.writeFileSync(path.join(out, "robots.txt"), `User-Agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

// .htaccess for Apache / LiteSpeed (Hostinger): the site's own 404 page, long caching for the build's
// scripts, styles and fonts (their names change whenever they do), and a week for images.
fs.writeFileSync(
  path.join(out, ".htaccess"),
  `ErrorDocument 404 /404.html
Options -Indexes
DirectoryIndex index.html

<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|woff2?)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(webp|avif|png|jpe?g|svg|ico)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  <FilesMatch "\\.(html|xml|txt)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript text/xml application/xml text/plain image/svg+xml
</IfModule>
`,
);

// Zip the contents of out/ (not the folder), with forward-slash paths that Linux hosts extract correctly.
fs.rmSync(zip, { force: true });
// Windows' own tar writes zips; the GNU tar some shells put first on PATH does not.
const tar = process.platform === "win32" ? path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe") : "bsdtar";
const entries = fs.readdirSync(out).map((e) => `"${e}"`).join(" ");
execSync(`"${tar}" -a -c -f "${zip}" -C "${out}" ${entries}`, { stdio: "inherit" });
console.log(`\n${pages.length} pages, ${flattened} prefetch files renamed. Zip: ${path.relative(root, zip)} (${(fs.statSync(zip).size / 1048576).toFixed(1)} MB)`);
