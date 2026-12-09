import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, X } from "lucide-react";
import { SplitText } from "@/components/motion/split-text";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaLink } from "@/components/shared/cta-link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Eyebrow, SectionHeading } from "@/components/shared/section-heading";
import { FaqList } from "@/components/shared/faq-list";
import { PackageCard } from "@/components/packages/package-card";
import { ProjectCard } from "@/components/projects/project-card";
import { allPackages, getPackage } from "@/content/packages";
import { projects } from "@/lib/projects";
import { site } from "@/content/site";

export function generateStaticParams() {
  return allPackages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPackage(slug);
  return p ? { title: `${p.name} package`, description: p.summary } : {};
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const others = pkg.group.packages.filter((p) => p.slug !== pkg.slug);
  const examples = projects
    .filter((p) => (pkg.group.id === "stores" ? p.platform === "Shopify" : p.platform !== "Shopify"))
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
        <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 -z-10" />
        <div aria-hidden className="absolute top-0 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]" />
        <div className="container-x">
          <Reveal y={10}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="size-3.5" />
              <Link href="/packages" className="hover:text-foreground">Packages</Link>
              <ChevronRight className="size-3.5" />
              <span className="text-foreground">{pkg.name}</span>
            </nav>
          </Reveal>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <Reveal y={10}><Eyebrow>Packages · {pkg.group.title}</Eyebrow></Reveal>
              <SplitText
                as="h1"
                immediate
                delay={0.1}
                segments={[pkg.name]}
                className="mt-6 text-5xl leading-[0.95] font-semibold tracking-[-0.05em] sm:text-7xl"
              />
              <Reveal delay={0.3}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{pkg.summary}</p>
              </Reveal>
            </div>
            <Reveal delay={0.35}>
              <dl className="overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-b from-primary/[0.12] to-card">
                <div className="p-7">
                  <dt className="text-xs text-muted-foreground">Price</dt>
                  <dd className="mt-1 text-5xl font-semibold tracking-[-0.04em]">
                    {pkg.price} {pkg.priceNote && <span className="text-base font-normal text-muted-foreground">{pkg.priceNote}</span>}
                  </dd>
                </div>
                <div className="grid grid-cols-2 border-t border-white/10">
                  <div className="p-5">
                    <dt className="text-xs text-muted-foreground">Timeline</dt>
                    <dd className="mt-1 text-sm">{pkg.timeline}</dd>
                  </div>
                  <div className="border-l border-white/10 p-5">
                    <dt className="text-xs text-muted-foreground">Best for</dt>
                    <dd className="mt-1 text-sm">{pkg.bestFor}</dd>
                  </div>
                </div>
                <div className="flex flex-col gap-2 border-t border-white/10 p-5">
                  <CtaLink href="/contact" className="justify-center">Request this package</CtaLink>
                  <CtaLink href={`mailto:${site.email}`} external variant="ghost" className="justify-center">Questions first? Email us</CtaLink>
                </div>
              </dl>
            </Reveal>
          </div>
          <Reveal delay={0.4}>
            <p className="mt-8 text-sm text-muted-foreground">
              <span className="text-foreground">{pkg.group.platforms}.</span> {pkg.group.terms}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-x grid gap-6 py-16 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="rounded-3xl border border-white/[0.07] bg-card p-8 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">What is included</h2>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
            {pkg.includes.map((i) => (
              <StaggerItem key={i} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {i}
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
        {pkg.excludes.length > 0 && (
          <Reveal delay={0.1} className="rounded-3xl border border-white/[0.07] p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight">Not included</h2>
            <ul className="mt-8 flex flex-col gap-4 text-muted-foreground">
              {pkg.excludes.map((e) => (
                <li key={e} className="flex items-start gap-3">
                  <X className="mt-0.5 size-4 shrink-0" />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">
              Anything outside the package is quoted before we start. <Link href="/process" className="text-primary hover:underline">See the process</Link>.
            </p>
          </Reveal>
        )}
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Questions" title={["About this", { em: "package." }]} />
        <Reveal>
          <FaqList items={pkg.faq} />
        </Reveal>
      </section>

      <section className="container-x py-20">
        <SectionHeading eyebrow="Examples" title={["Built at this", { em: "standard." }]} className="mb-12" />
        <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {examples.map((p) => (
            <StaggerItem key={p.slug}>
              <ProjectCard project={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {others.length > 0 && (
        <section className="container-x py-20">
          <SectionHeading eyebrow="Other options" title={[`More ${pkg.group.title.toLowerCase()}`, { em: "packages." }]} className="mb-12" />
          <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {others.map((p) => (
              <StaggerItem key={p.slug}>
                <PackageCard pkg={p} compact />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <CtaBanner
        title={["Tell us what", { em: "you are building." }]}
        description="5,000+ projects in, we know where each platform shines. Send the brief and get a clear recommendation, scope and price."
      />
    </>
  );
}
