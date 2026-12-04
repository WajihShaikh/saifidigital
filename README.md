# Saifi Digital — company portfolio

Next.js 16 (App Router) · Tailwind CSS v4 · shadcn/ui (Base UI) · Motion · Lenis

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (every page is prerendered)
npm run start   # serve the production build
```

Requires Node.js 20.9 or newer.

## Deploying on Vercel

Import the repository in Vercel and keep the defaults: framework **Next.js**, build command `npm run build`, output handled by Next.js. No environment variables are needed. Set the production domain in `site.url` (`src/content/site.ts`) so canonical links, the sitemap and social previews point at it.

## Pages

| Route                  | What it is                                                            |
| ---------------------- | --------------------------------------------------------------------- |
| `/`                    | Home: hero, stats, stacked case studies, services, gallery, process   |
| `/about`               | Story, milestones timeline, partnerships, values, credentials         |
| `/services`            | All services; `/services/[slug]` one page per platform                |
| `/work`                | All 51 projects, filter by platform and industry (`?platform=shopify`) |
| `/case-studies`        | Featured case studies + full index with hover previews                |
| `/case-studies/[slug]` | Long-form case study: showcase, overview, challenge, approach, page tour, desktop + mobile views, what we built, result |
| `/packages`            | Packages and prices; `/packages/[slug]` one page per package          |
| `/process`             | The five steps, promises and build standard                           |
| `/industries`          | Work by sector; `/industries/[slug]` one page per industry            |
| `/faq`                 | Questions grouped by topic                                            |
| `/contact`             | Inquiry form (opens the visitor's email app)                          |

## Structure

```
src/
  app/                  routes (one folder per page)
  components/
    ui/                 shadcn/ui primitives (generated, edit sparingly)
    layout/             header, mega menu, mobile nav, footer
    motion/             reusable animation primitives (Reveal, SplitText, Counter, Marquee, Magnetic, SmoothScroll)
    shared/             CTA links, section headings, page hero, CTA banner, logo
    home/ about/ case-studies/ projects/ contact/   page-specific sections
  content/              editable site content (site.ts, services.ts, navigation.ts, packages.ts, faq.ts, industries.ts, projects.json)
  content/case-studies/ one JSON file per project with the long-form case study text (+ generated index.ts)
  app/sitemap.ts, robots.ts, icon.png, opengraph-image.png   SEO and sharing
  lib/case-studies.ts   case-study text and screenshot lookups (bundled imports, no file reads at runtime)
  lib/projects.ts       typed project data + helpers (industry tagging, related, next)
public/images/projects  desktop mockups (main visual for every project)
public/images/mobile, mobile-full, desktop-full, tour   phone and full-page captures of live sites, listed in src/content/media.json
```

## Editing content

- **Add or edit a project:** add an entry in `src/content/projects.json` and its screenshot in `public/images/projects/`. Display order (strongest visuals first; the first 6 are featured) lives in `VISUAL_ORDER` in `src/lib/projects.ts`. Add the long-form text in `src/content/case-studies/<slug>.json`; `index.ts` in that folder is regenerated automatically before `dev` and `build` (`node scripts/generate-case-study-index.mjs`). Without a file the page falls back to the brief.
- **Packages, FAQ, industries:** `src/content/packages.ts`, `src/content/faq.ts`, `src/content/industries.ts`.
- **Services, stats, partnerships, process:** `src/content/services.ts` and `src/content/site.ts`.
- **Colours and fonts:** CSS variables in `src/app/globals.css` (`--primary` is the brand yellow).
