import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { WorkGrid } from "@/components/projects/work-grid";
import { projects, PLATFORMS, countBy } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Live websites and online stores built by Saifi Digital on Shopify, WordPress, Squarespace and Webflow.",
};

const counts = countBy((p) => p.platform);

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={[`${projects.length} websites.`, { em: "Every one real." }]}
        description="A selection of the websites and stores we have shipped for businesses across the US, Canada, Europe, Australia and the Middle East. Filter by platform or industry."
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {PLATFORMS.map((p) => (
            <div key={p}>
              <dd className="text-3xl font-semibold tracking-tight">{counts[p] ?? 0}</dd>
              <dt className="text-sm text-muted-foreground">{p}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="container-x pb-24">
        <Suspense fallback={<div className="h-[60vh]" />}>
          <WorkGrid />
        </Suspense>
      </section>

      <CtaBanner title={["Want yours", { em: "on this page?" }]} />
    </>
  );
}
