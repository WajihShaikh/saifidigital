import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { INDUSTRIES, industrySlug, projects } from "@/lib/projects";
import { industryCopy } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Websites for law firms, stores, clinics, contractors, hospitality, educators and professional services.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={["Built for the way", { em: "your sector sells." }]}
        description={`${projects.length} projects across ${INDUSTRIES.length} industries. Pick yours to see the work and what we usually build.`}
      />
      <section className="container-x pb-24">
        <Stagger className="grid gap-5 md:grid-cols-2">
          {INDUSTRIES.map((ind, idx) => {
            const list = projects.filter((p) => p.industry === ind);
            const lead = list[0];
            return (
              <StaggerItem key={ind} className={idx === 0 ? "md:col-span-2" : undefined}>
                <Link
                  href={`/industries/${industrySlug(ind)}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-card transition-colors hover:border-primary/50"
                >
                  {lead && (
                    <div className={idx === 0 ? "relative aspect-[16/9] overflow-hidden md:aspect-[21/8]" : "relative aspect-[16/9] overflow-hidden"}>
                      <Image src={lead.image} alt={lead.name} fill sizes={idx === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-8">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-2xl font-semibold tracking-tight">{ind}</h2>
                      <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-muted-foreground">{list.length} projects</span>
                    </div>
                    <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{industryCopy[ind].blurb}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      See the work <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>
      <CtaBanner title={["Your industry", { em: "not listed?" }]} description="We have built for many more sectors than these. Send the brief and we will show you relevant work." />
    </>
  );
}
