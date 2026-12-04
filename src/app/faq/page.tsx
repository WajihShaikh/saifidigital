import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FaqList } from "@/components/shared/faq-list";
import { Reveal } from "@/components/motion/reveal";
import { faqGroups } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about platforms, prices, timelines, payments, revisions and support.",
};

const slug = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={["Questions,", { em: "answered." }]}
        description="Platforms, prices, timelines, payments and support. If your question is not here, ask us and we reply within 1 to 3 hours."
      >
        <nav className="flex flex-wrap gap-2">
          {faqGroups.map((g) => (
            <a key={g.title} href={`#${slug(g.title)}`} className="rounded-full border border-white/10 px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>
      {faqGroups.map((g) => (
        <section key={g.title} id={slug(g.title)} className="container-x grid scroll-mt-28 gap-10 py-14 lg:grid-cols-[1fr_1.8fr]">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] lg:sticky lg:top-32">{g.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqList items={g.items} />
          </Reveal>
        </section>
      ))}
      <CtaBanner title={["Still have", { em: "a question?" }]} description="Send it over. We reply within 1 to 3 hours, every day." />
    </>
  );
}
