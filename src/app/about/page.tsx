import type { Metadata } from "next";
import { Globe2 } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CredentialsGrid } from "@/components/shared/credentials-grid";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CtaLink } from "@/components/shared/cta-link";
import { Timeline } from "@/components/about/timeline";
import { HeroCollage } from "@/components/about/hero-collage";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { audiences, partnerships, regions, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "A senior team of 12 designers and developers building websites since 2019.",
};

const values = [
  { title: "Senior people only", body: "The designer and developer on your call are the ones who build your site. No juniors learning on your budget." },
  { title: "Platform-honest", body: "We recommend the platform that fits your business and your team, even when it is the cheaper option." },
  { title: "Built to convert", body: "Every page has a job. We design around the action you need a visitor to take, then make it effortless." },
  { title: "Yours to run", body: "Clean structure, sensible editing and a handover that means you never depend on us for small changes." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Saifi Digital"
        title={["A senior team of 12,", { em: "building since 2019." }]}
        visual={<HeroCollage />}
        description={`Led by ${site.founder}. Most of our clients are small and growing businesses. We take every project from strategy and design through build and launch, on the platform that fits the business best.`}
      >
        <div className="flex flex-wrap gap-2">
          {audiences.map((a) => (
            <span key={a} className="rounded-full border border-white/10 px-4 py-2 text-sm text-foreground/80">
              {a}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="container-x grid gap-16 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <SectionHeading eyebrow="Our story" title={["Small team.", { em: "Serious output." }]} />
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Saifi Digital started in 2019 with a simple idea: small businesses deserve websites as good as the ones big
                brands pay agencies six figures for.
              </p>
              <p>
                Six years later we are the white label team behind agencies in Germany and the United States, a Platinum
                Squarespace Partner, rated a perfect 5.0 across more than 2,350 client reviews.
              </p>
            </div>
          </Reveal>
        </div>
        <Stagger className="grid grid-cols-2 gap-4 self-end">
          {[
            { v: 5000, s: "+", l: "Projects delivered" },
            { v: 56, s: "%", l: "Of the world's countries" },
            { v: 12, s: "", l: "Senior team members" },
            { v: 7, s: "+", l: "Years building websites" },
          ].map((x) => (
            <StaggerItem key={x.l} className="rounded-2xl border border-white/[0.07] bg-card p-6 sm:p-8">
              <Counter value={x.v} suffix={x.s} className="block text-4xl font-semibold tracking-[-0.04em] sm:text-5xl" />
              <p className="mt-2 text-sm text-muted-foreground">{x.l}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading
          eyebrow="Milestones"
          title={["Seven years,", { em: "one direction." }]}
          align="center"
          className="mb-20"
        />
        <Timeline />
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading
          eyebrow="Partnerships"
          title={["The white label team", { em: "behind two agencies." }]}
          description="An agency in Germany and an agency in the US trust us with their clients and with their name. We deliver under their brand, in their market, to their standard."
          className="mb-14"
        />
        <Stagger className="grid gap-5 lg:grid-cols-2">
          {partnerships.map((p) => (
            <StaggerItem key={p.name} className="group rounded-3xl border border-white/[0.07] bg-card p-8 sm:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-3xl font-semibold tracking-tight">{p.name}</h3>
                <span className="text-sm text-muted-foreground">{p.region}</span>
              </div>
              <p className="mt-5 leading-relaxed text-muted-foreground">{p.body}</p>
              <dl className="mt-10 grid gap-px overflow-hidden rounded-xl bg-white/[0.07]" style={{ gridTemplateColumns: `repeat(${p.figures.length}, minmax(0, 1fr))` }}>
                {p.figures.map((f) => (
                  <div key={f.label} className="bg-card p-4">
                    <dd className="text-2xl font-semibold text-primary">{f.value}</dd>
                    <dt className="mt-1 text-xs text-muted-foreground">{f.label}</dt>
                  </div>
                ))}
              </dl>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="How we think" title={["What we", { em: "stand for." }]} className="mb-14" />
        <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {values.map((v, i) => (
            <StaggerItem key={v.title} className="bg-background p-8 transition-colors duration-500 hover:bg-card sm:p-12">
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{v.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{v.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-20 lg:py-28">
        <div className="grid items-center gap-12 rounded-3xl border border-white/[0.07] bg-card p-8 sm:p-14 lg:grid-cols-2">
          <div>
            <Globe2 className="size-8 text-primary" />
            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Trusted <span className="serif-em text-primary">worldwide.</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Clients in 56% of the world&apos;s countries have bought from us. Most of our work ships to these markets.
            </p>
            <CtaLink href="/work" variant="outline" className="mt-8">
              See the work
            </CtaLink>
          </div>
          <Stagger className="flex flex-col">
            {regions.map((r) => (
              <StaggerItem key={r} className="flex items-center justify-between border-b border-white/[0.07] py-4 text-lg">
                {r}
                <span className="size-2 rounded-full bg-primary" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Credentials" title={["Proof,", { em: "not promises." }]} className="mb-14" />
        <CredentialsGrid />
      </section>

      <CtaBanner />
    </>
  );
}
