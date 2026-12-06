import { ArrowUpRight, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { SectionHeading } from "@/components/shared/section-heading";
import { BrandLogo } from "@/components/brand/brand-logo";
import { fiverrProfile, testimonials } from "@/content/testimonials";

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} fill-current`} />
      ))}
    </span>
  );
}

/** Real Fiverr reviews: a rating summary beside a carousel of quotes. */
export function Testimonials() {
  return (
    <section className="container-x py-24 sm:py-32">
      <SectionHeading
        eyebrow="Testimonials"
        title={["What clients say,", { em: "in their words." }]}
        description="Verified reviews from buyers on Fiverr, quoted as written."
        className="mb-14"
      />

      <div className="grid gap-4 lg:grid-cols-[0.75fr_1.6fr]">
        <Reveal className="relative flex flex-col overflow-hidden rounded-[28px] border border-white/[0.08] bg-card p-8">
          <div aria-hidden className="absolute -top-20 -left-20 size-64 rounded-full bg-[#1dbf73]/15 blur-3xl" />
          <div className="relative flex items-center gap-3 text-sm text-muted-foreground">
            <BrandLogo name="Fiverr" colored className="size-5" /> Fiverr · Top Rated seller
          </div>
          <p className="relative mt-8 text-7xl font-semibold tracking-[-0.05em]">{fiverrProfile.rating.toFixed(1)}</p>
          <div className="relative mt-3">
            <Stars className="size-5" />
          </div>
          <p className="relative mt-3 text-muted-foreground">
            From {fiverrProfile.reviews.toLocaleString("en-US")} reviews, {fiverrProfile.fiveStar.toLocaleString("en-US")} of them five stars.
          </p>
          <dl className="relative mt-8 flex flex-col gap-4 border-t border-white/[0.07] pt-6">
            {fiverrProfile.scores.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-sm">
                  <dt className="text-foreground/80">{s.label}</dt>
                  <dd className="font-mono text-primary">{s.value.toFixed(1)}</dd>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(s.value / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
          <a
            href={fiverrProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium transition-colors hover:text-primary"
          >
            Read every review on Fiverr <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="flex min-w-0">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
