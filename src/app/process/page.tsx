import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CtaLink } from "@/components/shared/cta-link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { buildStandard, process, promises } from "@/content/site";

export const metadata: Metadata = {
  title: "Our process",
  description: "How a project runs at Saifi Digital, from the first brief to handover, and the standard every site is built to.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title={["Five steps from", { em: "brief to launch." }]}
        description="A clear price before work starts, design agreed before the build, and 30 days of support after handover. Most websites go live in 5 to 10 days."
      >
        <div className="flex flex-wrap gap-3">
          <CtaLink href="/contact">Start a project</CtaLink>
          <CtaLink href="/packages" variant="outline">See packages</CtaLink>
        </div>
      </PageHero>

      <section className="container-x py-16 sm:py-24">
        <div className="flex flex-col">
          {process.map((step, i) => (
            <Reveal key={step.title} className="grid gap-6 border-t border-border py-12 lg:grid-cols-[120px_1fr_1.2fr] lg:gap-12">
              <span className="font-mono text-6xl font-semibold tracking-tight text-primary/90 sm:text-7xl">0{i + 1}</span>
              <div>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{step.title}</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
              <ul className="flex flex-col gap-3 self-end rounded-3xl border border-white/[0.07] bg-card p-7">
                {step.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-20 sm:py-28">
        <SectionHeading eyebrow="Our promises" title={["What you can", { em: "count on." }]} className="mb-14" />
        <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((p) => (
            <StaggerItem key={p.title} className="bg-background p-8 sm:p-10">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-20 sm:py-28">
        <SectionHeading eyebrow="Build standard" title={["Every site, built", { em: "the same way." }]} className="mb-14" />
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {buildStandard.map((b, i) => (
            <StaggerItem key={b.title} className="rounded-3xl border border-white/[0.07] bg-card p-8 transition-colors hover:border-primary/40">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaBanner title={["Ready when", { em: "you are." }]} description="Send the brief and get a written recommendation, scope and price within 1 to 3 hours." />
    </>
  );
}
