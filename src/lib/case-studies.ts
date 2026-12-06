import type { Project } from "./projects";
import { caseStudyFiles } from "@/content/case-studies";
import mediaJson from "@/content/media.json";
import pagesJson from "@/content/pages.json";

/** Long-form case study copy, one JSON file per project in src/content/case-studies. */
export type CaseStudyContent = {
  slug: string;
  headline: string;
  intro: string;
  sector: string;
  market: string;
  status: "Live" | "Delivered";
  highlights: { value: string; label: string }[];
  overview: string[];
  challenge: string[];
  approach: { title: string; body: string }[];
  tour: { title: string; body: string }[];
  built: string[];
  result: string[];
};

/** Screenshots captured from the live site (listed in src/content/media.json, files in public/images). */
export type CaseStudyMedia = {
  mobile?: string;
  mobileFull?: string;
  desktopFull?: string;
  tour?: string[];
};

const media: Record<string, CaseStudyMedia> = mediaJson;

/** One page of a live client site, captured section by section (src/content/pages.json, files in public/images/pages). */
export type SitePage = {
  key: string;
  name: string;
  url: string;
  /** title and note: what was built in that section */
  shots: { src: string; w: number; h: number; kind?: string; title?: string; note?: string }[];
  mobile: string | null;
};

const sitePages = pagesJson as Record<string, SitePage[]>;

export function getSitePages(slug: string): SitePage[] {
  return (sitePages[slug] ?? []).filter((p) => p.shots.length > 0);
}

export function getMedia(slug: string): CaseStudyMedia {
  return media[slug] ?? {};
}

/** Falls back to content derived from the short brief when no long-form file exists yet. */
export function getCaseStudy(project: Project): CaseStudyContent {
  const file = caseStudyFiles[project.slug];
  if (file) return file;
  return {
    slug: project.slug,
    headline: project.summary,
    intro: project.brief[0] ?? "",
    sector: project.industry,
    market: project.summary.split(",").slice(-1)[0]?.trim() ?? "",
    status: project.liveUrl ? "Live" : "Delivered",
    highlights: [
      { value: String(project.delivered.length), label: "deliverables shipped" },
      { value: project.platform, label: "platform" },
      { value: project.value ?? "1", label: project.value ? "project value" : "website launched" },
    ],
    overview: project.brief.slice(0, 1),
    challenge: project.brief.slice(1),
    approach: project.delivered.slice(0, 4).map((d, i) => ({ title: `Step ${i + 1}`, body: d })),
    tour: project.delivered.slice(0, 4).map((d, i) => ({ title: `Detail ${i + 1}`, body: d })),
    built: project.delivered,
    result: project.result,
  };
}
