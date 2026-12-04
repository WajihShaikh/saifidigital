import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { BrandTile, platformBrand, type Brand } from "@/components/brand/brand-logo";
import { Float } from "@/components/motion/float";

function ServiceVisual({ brands }: { brands: Brand[] }) {
  return (
    <div className="relative size-72">
      <div className="absolute inset-6 rounded-full border border-white/[0.06]" />
      <div className="absolute inset-16 rounded-full border border-dashed border-white/[0.08]" />
      <Float className="absolute inset-0 grid place-items-center">
        <BrandTile name={brands[0]} className="size-32 rounded-[36px]" logoClassName="size-14" />
      </Float>
      {brands[1] && (
        <Float delay={0.8} className="absolute top-2 right-2">
          <BrandTile name={brands[1]} className="size-16 rounded-2xl" />
        </Float>
      )}
    </div>
  );
}
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CtaLink } from "@/components/shared/cta-link";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getService, services } from "@/content/services";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return service ? { title: service.title, description: service.description } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projects.filter((p) => service.platforms.includes(p.platform));
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero eyebrow={service.title} title={[service.headline.split(" ").slice(0, -2).join(" "), { em: service.headline.split(" ").slice(-2).join(" ") }]} description={service.description}
        visual={<ServiceVisual brands={service.platforms.map((p) => platformBrand(p)).filter((b): b is Brand => !!b)} />}
      >
        <div className="flex flex-wrap items-center gap-3">
          <CtaLink href="/contact" size="lg">
            Start a {service.platforms[0]} project
          </CtaLink>
          <CtaLink href={`/work?platform=${service.platforms[0].toLowerCase()}`} size="lg" variant="outline">
            See {related.length} {service.platforms[0]} projects
          </CtaLink>
        </div>
      </PageHero>

      <section className="container-x grid gap-16 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Deliverables" title={["What you", { em: "get." }]} />
          <Reveal delay={0.1}>
            <div className="mt-10 rounded-2xl border border-white/[0.07] bg-card p-6">
              <span className="text-4xl font-semibold text-primary">{service.highlight.value}</span>
              <p className="mt-1 text-sm text-muted-foreground">{service.highlight.label}</p>
            </div>
          </Reveal>
        </div>
        <Stagger className="grid gap-3 sm:grid-cols-2">
          {service.deliverables.map((d, i) => (
            <StaggerItem key={d} className="flex flex-col justify-between gap-8 rounded-2xl border border-white/[0.07] bg-card p-6">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <p className="text-lg font-medium tracking-tight">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-20">
        <SectionHeading eyebrow="Outcomes" title={["Built for", { em: "results." }]} className="mb-12" />
        <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
          {service.outcomes.map((o) => (
            <StaggerItem key={o.title} className="bg-background p-8 sm:p-10">
              <Check className="size-5 text-primary" />
              <h3 className="mt-8 text-xl font-semibold">{o.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{o.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {related.length > 0 && (
        <section className="container-x py-20">
          <SectionHeading
            eyebrow="Recent work"
            title={[`${service.platforms[0]}`, { em: "projects." }]}
            action={<CtaLink href={`/work?platform=${service.platforms[0].toLowerCase()}`} variant="outline">View all</CtaLink>}
            className="mb-12"
          />
          <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 6).map((p) => (
              <StaggerItem key={p.slug}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="FAQ" title={["Questions,", { em: "answered." }]} />
        <Reveal>
          <Accordion className="border-t border-border">
            {service.faq.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-border">
                <AccordionTrigger className="py-6 text-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <section className="container-x py-12">
        <p className="mb-6 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">Other services</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {others.map((s) => (
            <CtaLink key={s.slug} href={`/services/${s.slug}`} variant="outline" className="h-16 justify-between rounded-2xl px-6">
              {s.title}
            </CtaLink>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
