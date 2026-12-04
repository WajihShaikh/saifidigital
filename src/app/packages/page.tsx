import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CtaLink } from "@/components/shared/cta-link";
import { FaqList } from "@/components/shared/faq-list";
import { PackageCard } from "@/components/packages/package-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { orderingSteps, packageGroups, priceFaq } from "@/content/packages";

export const metadata: Metadata = {
  title: "Packages and prices",
  description: "Clear prices in US dollars, a written quote before work starts, and 30 days of support after every delivery.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages and prices"
        title={["Clear prices.", { em: "No surprises." }]}
        description="Prices in US dollars, a written quote before work starts, and 30 days of support after every delivery. Most projects cost between $200 and $3,000."
      >
        <nav className="flex flex-wrap gap-2">
          {packageGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary"
            >
              {g.title}
              <span className="font-mono text-[10px] text-muted-foreground">{g.packages.length}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      {packageGroups.map((g) => (
        <section key={g.id} id={g.id} className="container-x scroll-mt-28 py-16 sm:py-20">
          <div className="mb-10 flex flex-col justify-between gap-6 border-t border-border pt-10 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{g.title}</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">{g.blurb}</p>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground lg:text-right">
              <span className="text-foreground">{g.platforms}.</span> {g.terms}
            </p>
          </div>
          <Stagger
            className={
              g.packages.length >= 4
                ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                : g.packages.length === 1
                  ? "grid gap-4 md:grid-cols-[minmax(0,28rem)_1fr]"
                  : g.packages.length === 3
                    ? "grid gap-4 md:grid-cols-3"
                    : "grid gap-4 md:grid-cols-2"
            }
          >
            {g.packages.map((p) => (
              <StaggerItem key={p.slug}>
                <PackageCard pkg={p} compact />
              </StaggerItem>
            ))}
            {g.packages.length === 1 && (
              <StaggerItem className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.07] bg-[#111113] p-8">
                <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative">
                  <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Need something different?</p>
                  <p className="mt-4 max-w-md text-2xl font-semibold tracking-tight">Every plan can be tailored to your site, your stack and your schedule.</p>
                  <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">Tell us what you need and we will send a fixed quote in writing, usually within a few hours.</p>
                </div>
                <div className="relative mt-8 flex flex-wrap gap-3">
                  <CtaLink href="/contact">Ask for a quote</CtaLink>
                  <CtaLink href="/faq" variant="outline">Read the FAQ</CtaLink>
                </div>
              </StaggerItem>
            )}
          </Stagger>
        </section>
      ))}

      <section className="container-x py-24 sm:py-32">
        <SectionHeading eyebrow="How ordering works" title={["Four steps,", { em: "in writing." }]} className="mb-14" />
        <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {orderingSteps.map((s, i) => (
            <StaggerItem key={s.title} className="bg-background p-8">
              <span className="grid size-10 place-items-center rounded-full bg-primary font-mono text-sm text-primary-foreground">{i + 1}</span>
              <h3 className="mt-8 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          Not sure which package fits?
          <CtaLink href="/contact" variant="outline">Get a recommendation</CtaLink>
        </Reveal>
      </section>

      <section className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Questions" title={["About", { em: "prices." }]} />
        <Reveal>
          <FaqList items={priceFaq} />
        </Reveal>
      </section>

      <CtaBanner
        title={["Not sure which", { em: "package fits?" }]}
        description="Send the brief and get a written recommendation, scope and price within 1 to 3 hours."
      />
    </>
  );
}
