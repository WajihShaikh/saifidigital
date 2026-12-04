import { Hero } from "@/components/home/hero";
import { PlatformStrip } from "@/components/home/platform-strip";
import { Stats } from "@/components/home/stats";
import { ServicesList } from "@/components/home/services-list";
import { WorkGallery } from "@/components/home/work-gallery";
import { ProcessSteps } from "@/components/home/process-steps";
import { StackedCaseStudies } from "@/components/case-studies/stacked-case-studies";
import { CredentialsGrid } from "@/components/shared/credentials-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaLink } from "@/components/shared/cta-link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { featuredProjects, projects } from "@/lib/projects";
import { PackageCard } from "@/components/packages/package-card";
import { getPackage } from "@/content/packages";
import { getCaseStudy } from "@/lib/case-studies";

const stacked = featuredProjects.slice(0, 4);
const homePackages = ["website", "store-20", "care"].map((s) => getPackage(s)!).filter(Boolean);

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformStrip />
      <Stats />

      <section className="container-x pb-16">
        <SectionHeading
          eyebrow="Selected case studies"
          title={["Selected work,", { em: "built to be seen." }]}
          description="A few of the projects we are proudest of. Open any of them for the full case study, with desktop and mobile views."
          action={
            <CtaLink href="/case-studies" variant="outline">
              All case studies
            </CtaLink>
          }
        />
        <div className="mt-12">
          <StackedCaseStudies items={stacked} highlights={Object.fromEntries(stacked.map((p) => [p.slug, getCaseStudy(p).highlights]))} />
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="Services"
          title={["One team for", { em: "every platform."}]}
          description="We pick the platform that fits the business, not the one we happen to know. Then we build it properly."
          className="mb-14"
        />
        <ServicesList />
      </section>

      <section className="overflow-hidden py-24 sm:py-32">
        <div className="container-x mb-14">
          <SectionHeading
            eyebrow="Portfolio"
            title={[`${projects.length} websites,`, { em: "and counting." }]}
            action={<CtaLink href="/work">Browse all work</CtaLink>}
          />
        </div>
        <WorkGallery />
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="How we work"
          title={["From first call to launch,", { em: "in five steps." }]}
          action={<CtaLink href="/process" variant="outline">Our process</CtaLink>}
          className="mb-16"
        />
        <ProcessSteps />
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="Packages"
          title={["Clear prices,", { em: "agreed up front." }]}
          description="Prices in US dollars and a written quote before work starts. Most projects cost between $200 and $3,000."
          action={<CtaLink href="/packages" variant="outline">All packages</CtaLink>}
          className="mb-14"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {homePackages.map((p) => (
            <PackageCard key={p.slug} pkg={p} compact />
          ))}
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="Credentials"
          title={["Proof,", { em: "not promises." }]}
          description="Anyone can claim quality. Every number below can be verified on our public profiles."
          className="mb-14"
        />
        <CredentialsGrid />
      </section>

      <CtaBanner />
    </>
  );
}
