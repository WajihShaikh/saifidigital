import raw from "@/content/projects.json";

export const PLATFORMS = ["Shopify", "WordPress", "Squarespace", "Webflow", "Custom"] as const;
export type Platform = (typeof PLATFORMS)[number];

export const INDUSTRIES = [
  "Legal",
  "E-commerce",
  "Health & Wellness",
  "Home & Trade",
  "Hospitality & Travel",
  "Education & Publishing",
  "Professional Services",
] as const;
export type Industry = (typeof INDUSTRIES)[number];

export type Project = {
  slug: string;
  name: string;
  summary: string;
  platform: Platform;
  platformDetail: string;
  industry: Industry;
  value: string | null;
  client: string | null;
  services: string[];
  liveUrl: string | null;
  domain: string | null;
  image: string;
  brief: string[];
  delivered: string[];
  result: string[];
  featured: boolean;
};

type RawProject = (typeof raw)[number];

/** Ordered keyword rules: the first match wins. */
const INDUSTRY_RULES: [Industry, RegExp][] = [
  ["Legal", /\blaw\b|legal|estate planning|mediation/i],
  ["Hospitality & Travel", /rental|retreat|holiday|cafe|coffee|restaurant|chef|golf|stays|short let/i],
  ["Home & Trade", /detailing|construction|painting|handyman|cleaning|maintenance|insulation|moving|freight|storage/i],
  ["Health & Wellness", /mental|health|coach|hypno|pilates|gym|crossfit|wellness|in home care|emotional|burnout|massage/i],
  ["Education & Publishing", /book|publish|education|classes|institute|pitch|certification/i],
  ["E-commerce", /online store|dice|perfume|collectible|smart ring|air quality|boutique|sock|portal/i],
];

function industryOf(p: RawProject): Industry {
  const hay = `${p.location} ${p.client ?? ""}`;
  return INDUSTRY_RULES.find(([, re]) => re.test(hay))?.[0] ?? "Professional Services";
}

function normalizePlatform(value: string): Platform {
  return PLATFORMS.find((p) => value.toLowerCase().includes(p.toLowerCase())) ?? "Squarespace";
}

const isUrl = (v: string | null) => !!v && /^https?:\/\//.test(v);

/**
 * Display order, strongest visuals first. Anything not listed follows in data order.
 * The first FEATURED_COUNT entries are the featured case studies.
 */
export const VISUAL_ORDER = [
  "hawlader-law", "bellum-creations", "semsem", "sentori-smart-ring", "blend-burn", "tabi-noosa",
  "ismanjon-cafe", "apex-luxury-car-rental", "curious-minds", "stock-pitch-lab", "the-points-law-firm",
  "chicago-golf-lounge", "private-chef-miami", "back-nine-retreat", "squiggle-elf", "keg-construction",
  "maison-gia", "houstora-home-essentials", "master-of-hypnosis", "cole-law", "overture-kt", "luminaminds",
  "emotion-iq", "crossfit-strength-base", "sage-summit-photography", "finding-ways", "pikacrafts3d",
  "opportunity-placements", "solutions-to-your-problems", "ccp-stays", "student-housing-institute",
  "relivora", "common-ground-public-affairs", "the-good-old-days", "aurevo-aerial-services", "b2b-frakt",
  "sanjeevan-sandhu", "renew-point", "olivet-consulting-group", "bloomcare-cleaning", "patriot-painting",
  "standard-mechanical-insulation", "senzime-smart-air", "clean-coaching-mama", "alicia-davis-hr",
  "bloom-toddler-classes", "solopreneur-tools", "ribbit-detailing", "my-yard-vault", "mental-healthy-fit",
  "jumpsocks-portal",
];
const FEATURED_COUNT = 6;

export const projects: Project[] = raw
  .map((p) => ({
    slug: p.slug,
    name: p.name,
    summary: p.location,
    platform: normalizePlatform(p.platform),
    platformDetail: p.platform,
    industry: industryOf(p),
    value: p.value,
    client: p.client,
    services: p.services.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    liveUrl: isUrl(p.liveUrl) ? p.liveUrl : null,
    domain: p.domain && /\./.test(p.domain) && !/\s/.test(p.domain) ? p.domain : null,
    image: p.image,
    brief: p.brief,
    delivered: p.delivered,
    result: p.result,
    featured: VISUAL_ORDER.indexOf(p.slug) > -1 && VISUAL_ORDER.indexOf(p.slug) < FEATURED_COUNT,
  }))
  .sort((a, b) => {
    const ai = VISUAL_ORDER.indexOf(a.slug);
    const bi = VISUAL_ORDER.indexOf(b.slug);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

export function getRelatedProjects(project: Project, count = 3) {
  const sameIndustry = projects.filter((p) => p.slug !== project.slug && p.industry === project.industry);
  const samePlatform = projects.filter(
    (p) => p.slug !== project.slug && p.platform === project.platform && !sameIndustry.includes(p),
  );
  return [...sameIndustry, ...samePlatform].slice(0, count);
}

export function countBy<K extends string>(key: (p: Project) => K) {
  return projects.reduce<Record<string, number>>((acc, p) => {
    const k = key(p);
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});
}

export function projectHost(p: Project) {
  return p.domain ?? p.name;
}

export function industrySlug(i: Industry) {
  return i.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
}

export function getIndustryBySlug(slug: string) {
  return INDUSTRIES.find((i) => industrySlug(i) === slug);
}
