import { MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaLink } from "@/components/shared/cta-link";
import { FaqList } from "@/components/shared/faq-list";
import { faqGroups } from "@/content/faq";
import { site } from "@/content/site";

const items = faqGroups[0].items.slice(0, 6);

/** The questions most clients ask first, with a link to the full FAQ. */
export function HomeFaq() {
  return (
    <section className="container-x grid gap-12 py-24 sm:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading eyebrow="FAQ" title={["Questions,", { em: "answered." }]} description="The things clients usually ask before we start." />
        <Reveal delay={0.15} className="mt-10 rounded-3xl border border-white/[0.07] bg-card p-6">
          <MessageCircle className="size-5 text-primary" />
          <p className="mt-4 font-semibold">Still have a question?</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Message us on WhatsApp and we will reply within 1 to 3 hours.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CtaLink href={site.whatsapp} external>Chat on WhatsApp</CtaLink>
            <CtaLink href="/faq" variant="outline">All questions</CtaLink>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <FaqList items={items} />
      </Reveal>
    </section>
  );
}
