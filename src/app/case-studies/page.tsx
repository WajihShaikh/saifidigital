import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FeaturedRow } from "@/components/case-studies/featured-row";
import { CaseStudyList } from "@/components/case-studies/case-study-list";
import { featuredProjects, INDUSTRIES, PLATFORMS, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "The brief, the build and the result behind every Saifi Digital project.",
};


export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={["The brief, the build,", { em: "the result."}]}
        description="Every project starts with a business problem. These case studies show how we solved it, what we shipped and what changed."
      >
        <dl className="flex flex-wrap gap-x-12 gap-y-4">
          <div>
            <dd className="text-3xl font-semibold tracking-tight">{projects.length}</dd>
            <dt className="text-sm text-muted-foreground">Case studies</dt>
          </div>
          <div>
            <dd className="text-3xl font-semibold tracking-tight text-primary">{INDUSTRIES.length}</dd>
            <dt className="text-sm text-muted-foreground">Industries</dt>
          </div>
          <div>
            <dd className="text-3xl font-semibold tracking-tight">{PLATFORMS.length}</dd>
            <dt className="text-sm text-muted-foreground">Platforms</dt>
          </div>
        </dl>
      </PageHero>

      <section className="container-x">
        <SectionHeading eyebrow="Featured" title={["Selected", { em: "case studies." }]} />
        <div className="divide-y divide-border">
          {featuredProjects.map((p, i) => (
            <FeaturedRow key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="Index"
          title={["Every project,", { em: "one list." }]}
          description="Hover a row for a preview. Open any of them for the full story."
          className="mb-14"
        />
        <CaseStudyList items={projects} />
      </section>

      <CtaBanner />
    </>
  );
}
