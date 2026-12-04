import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBanner } from "@/components/shared/cta-banner";
import { ProcessSteps } from "@/components/home/process-steps";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Marquee } from "@/components/motion/marquee";
import { BrandTile, platformBrand, type Brand } from "@/components/brand/brand-logo";
import { capabilities, services } from "@/content/services";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Services",
  description: "Shopify, WordPress, Squarespace, Webflow and custom code. Websites, online stores and web apps built to win clients.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={["Websites, stores and apps,", { em: "on the right platform." }]}
        description="We are fluent on every major platform, so the recommendation is always about your business, not our comfort zone."
      />

      <section className="border-y border-border py-6">
        <Marquee duration={45}>
          {capabilities.map((c) => (
            <span key={c} className="flex items-center gap-6 pr-6 text-lg text-foreground/60">
              {c} <span className="size-1.5 rounded-full bg-primary" />
            </span>
          ))}
        </Marquee>
      </section>

      <section className="container-x flex flex-col gap-6 py-24">
        {services.map((s, i) => {
          const shots = projects.filter((p) => s.platforms.includes(p.platform)).slice(0, 2);
          return (
            <Reveal key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-white/[0.07] bg-card transition-colors duration-500 hover:border-primary/30 lg:grid-cols-[1.1fr_1fr]"
              >
                <div className="flex flex-col p-8 sm:p-12">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      {s.platforms.map((p) => platformBrand(p)).filter((b): b is Brand => !!b).map((b) => (
                        <BrandTile key={b} name={b} className="size-12 rounded-xl transition-transform duration-500 group-hover:-rotate-6" logoClassName="size-6" />
                      ))}
                    </span>
                    <span className="font-mono text-sm text-muted-foreground">0{i + 1} / 0{services.length}</span>
                  </div>
                  <h2 className="mt-10 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{s.title}</h2>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="mt-8 grid gap-2.5 text-sm sm:grid-cols-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-foreground/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex items-center justify-between border-t border-white/[0.07] pt-6">
                    <div>
                      <span className="text-2xl font-semibold text-primary">{s.highlight.value}</span>
                      <span className="ml-2 text-sm text-muted-foreground">{s.highlight.label}</span>
                    </div>
                    <span className="grid size-12 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </div>
                <div className="relative hidden min-h-[420px] overflow-hidden bg-[#0e0e10] lg:block">
                  <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_60%_40%,rgba(245,184,0,0.15),transparent)]" />
                  {shots.map((p, j) => (
                    <div
                      key={p.slug}
                      className={`absolute w-[78%] overflow-hidden rounded-xl border border-white/10 shadow-2xl transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] ${
                        j === 0
                          ? "top-10 left-8 group-hover:-translate-y-3 group-hover:-rotate-1"
                          : "right-8 bottom-10 group-hover:translate-y-3 group-hover:rotate-1"
                      }`}
                    >
                      <div className="relative aspect-[1672/941]">
                        <Image src={p.image} alt={`${p.name} website`} fill sizes="40vw" className="object-cover object-top" />
                      </div>
                    </div>
                  ))}
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>

      <section className="container-x py-24">
        <SectionHeading eyebrow="Process" title={["Simple process.", { em: "Fixed price." }]} className="mb-16" />
        <ProcessSteps />
      </section>

      <section className="container-x py-24">
        <SectionHeading eyebrow="Included" title={["Every project", { em: "comes with" }]} className="mb-12" />
        <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {["Mobile-first design", "On-page SEO setup", "Speed optimisation", "Analytics & tracking", "Training & handover"].map(
            (x) => (
              <StaggerItem key={x} className="rounded-2xl border border-white/[0.07] bg-card p-6">
                <Check className="size-5 text-primary" />
                <p className="mt-6 font-medium">{x}</p>
              </StaggerItem>
            ),
          )}
        </Stagger>
      </section>

      <CtaBanner title={["Not sure which", { em: "platform?" }]} description="Tell us what you sell and who runs the site day to day. We will recommend the right fit, honestly." />
    </>
  );
}
