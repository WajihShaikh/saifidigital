import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CtaLink } from "@/components/shared/cta-link";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { INDUSTRIES, getIndustryBySlug, industrySlug, projects } from "@/lib/projects";
import { industryCopy } from "@/content/industries";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: industrySlug(i) }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const ind = getIndustryBySlug((await params).slug);
  return ind ? { title: `${ind} websites`, description: industryCopy[ind].blurb } : {};
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const ind = getIndustryBySlug((await params).slug);
  if (!ind) notFound();
  const list = projects.filter((p) => p.industry === ind);
  const copy = industryCopy[ind];
  const platforms = [...new Set(list.map((p) => p.platform))];

  return (
    <>
      <PageHero eyebrow={`Industries · ${list.length} projects`} title={[`${ind}`, { em: "websites." }]} description={copy.blurb}>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/industries" className="hover:text-foreground">Industries</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{ind}</span>
          <span className="ml-4">Built on {platforms.join(", ")}</span>
        </nav>
      </PageHero>

      <section className="container-x grid gap-10 pb-16 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="What we build" title={["The pages that", { em: "matter here." }]} />
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {copy.needs.map((n) => (
              <li key={n} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-card p-5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {n}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="The work" title={["Case studies in", { em: ind.toLowerCase() + "." }]} className="mb-12" />
        <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <StaggerItem key={p.slug}>
              <ProjectCard project={p} />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex flex-wrap gap-3">
          <CtaLink href={`/work?industry=${encodeURIComponent(ind)}`} variant="outline">Filter all work</CtaLink>
          <CtaLink href="/industries" variant="ghost">Other industries</CtaLink>
        </Reveal>
      </section>

      <CtaBanner title={["Building in", { em: ind.toLowerCase() + "?" }]} description="Send the brief and get a written recommendation, scope and price within 1 to 3 hours." />
    </>
  );
}
