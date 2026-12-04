import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { allPackages } from "@/content/packages";
import { INDUSTRIES, industrySlug, projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/work", "/case-studies", "/packages", "/process", "/industries", "/faq", "/contact"];
  const paths = [
    ...pages,
    ...services.map((s) => `/services/${s.slug}`),
    ...allPackages.map((p) => `/packages/${p.slug}`),
    ...INDUSTRIES.map((i) => `/industries/${industrySlug(i)}`),
    ...projects.map((p) => `/case-studies/${p.slug}`),
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
