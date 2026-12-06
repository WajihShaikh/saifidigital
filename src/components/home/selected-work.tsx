import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaLink } from "@/components/shared/cta-link";
import { BrandLogo, platformBrand } from "@/components/brand/brand-logo";
import { getProject, projects } from "@/lib/projects";
import { getCaseStudy } from "@/lib/case-studies";

const SLUGS = ["hawlader-law", "bellum-creations"];

/** Two featured case studies and a way into the rest. */
export function SelectedWork() {
  const items = SLUGS.map((s) => getProject(s)).filter((p) => !!p);
  return (
    <section className="container-x py-24 sm:py-32">
      <SectionHeading
        eyebrow="Selected work"
        title={["Recent projects,", { em: "in depth." }]}
        description="Two of our latest builds. Every case study walks through the brief, the approach and the live site, page by page."
        action={<CtaLink href="/case-studies">All {projects.length} case studies</CtaLink>}
        className="mb-14"
      />
      <Stagger className="grid gap-6 lg:grid-cols-2">
        {items.map((p) => {
          const brand = platformBrand(p.platform);
          const highlights = getCaseStudy(p).highlights.slice(0, 2);
          return (
            <StaggerItem key={p.slug}>
              <Link
                href={`/case-studies/${p.slug}`}
                className="group block overflow-hidden rounded-[28px] border border-white/[0.08] bg-card transition-colors duration-500 hover:border-primary/40"
              >
                <div className="relative aspect-[1672/941] overflow-hidden bg-[#0e0e10]">
                  <Image
                    src={p.image}
                    alt={`${p.name} website`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-xs backdrop-blur">
                    {brand && <BrandLogo name={brand} colored className="size-3.5" />}
                    {p.platformDetail}
                  </span>
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-xs text-muted-foreground">{p.industry}</p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
                      <p className="mt-1 text-muted-foreground">{p.summary}</p>
                    </div>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                  {highlights.length > 0 && (
                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-6">
                      {highlights.map((h) => (
                        <div key={h.label} className="min-w-0">
                          <dt className="sr-only">{h.label}</dt>
                          <dd className="truncate text-2xl font-semibold tracking-tight text-primary">{h.value}</dd>
                          <dd className="mt-1 line-clamp-2 text-sm text-muted-foreground">{h.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
