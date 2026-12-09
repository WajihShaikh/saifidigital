import { Hero } from "@/components/home/hero";
import { PlatformStrip } from "@/components/home/platform-strip";
import { AboutIntro } from "@/components/home/about-intro";
import { ServicesList } from "@/components/home/services-list";
import { WhyUs } from "@/components/home/why-us";
import { ProcessSteps } from "@/components/home/process-steps";
import { SelectedWork } from "@/components/home/selected-work";
import { Testimonials } from "@/components/home/testimonials";
import { CompanyProof } from "@/components/home/company-proof";
import { HomeFaq } from "@/components/home/home-faq";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaLink } from "@/components/shared/cta-link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PackageCard } from "@/components/packages/package-card";
import { getPackage } from "@/content/packages";

const homePackages = ["website", "store-20", "care"].map((s) => getPackage(s)!).filter(Boolean);

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformStrip />
      <AboutIntro />

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="Services"
          title={["One team for", { em: "every platform." }]}
          description="We pick the platform that fits the business, not the one we happen to know. Then we build it properly."
          action={<CtaLink href="/services" variant="outline">All services</CtaLink>}
          className="mb-14"
        />
        <ServicesList />
      </section>

      <WhyUs />

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="How we work"
          title={["From first call to launch,", { em: "in five steps." }]}
          action={<CtaLink href="/process" variant="outline">Our process</CtaLink>}
          className="mb-16"
        />
        <ProcessSteps />
      </section>

      <SelectedWork />
      <CompanyProof />
      <Testimonials />

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="Packages"
          title={["Clear prices,", { em: "agreed up front." }]}
          description="Prices in US dollars and a written quote before work starts. Enterprise projects are quoted individually."
          action={<CtaLink href="/packages" variant="outline">All packages</CtaLink>}
          className="mb-14"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {homePackages.map((p) => (
            <PackageCard key={p.slug} pkg={p} compact />
          ))}
        </div>
      </section>

      <HomeFaq />
      <CtaBanner />
    </>
  );
}
