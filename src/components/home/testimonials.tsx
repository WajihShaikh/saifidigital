import { ArrowUpRight, Quote, Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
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

/** Real Fiverr reviews: a rating summary beside a featured quote and the rest as cards. */
export function Testimonials() {
  const [featured, ...rest] = testimonials;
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

        <div className="flex flex-col gap-4">
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-primary p-8 text-primary-foreground sm:p-10">
            <Quote aria-hidden className="absolute -top-3 right-6 size-28 opacity-15" strokeWidth={1.2} />
            <Stars className="size-4 text-primary-foreground" />
            {featured.highlight && (
              <p className="relative mt-6 font-serif text-3xl leading-[1.15] italic sm:text-4xl">“{featured.highlight}”</p>
            )}
            <p className="relative mt-5 max-w-3xl leading-relaxed opacity-80">{featured.quote}</p>
            <Author t={featured} dark />
          </Reveal>
          <Stagger className="grid gap-4 md:grid-cols-2">
            {rest.map((t) => (
              <StaggerItem key={t.author} className="flex flex-col rounded-[28px] border border-white/[0.07] bg-card p-7">
                <Stars />
                <p className="mt-5 flex-1 leading-relaxed text-foreground/85">“{t.quote}”</p>
                <Author t={t} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function Author({ t, dark }: { t: (typeof testimonials)[number]; dark?: boolean }) {
  return (
    <div className={`relative mt-6 flex flex-wrap items-center gap-3 border-t pt-5 ${dark ? "border-black/15" : "border-white/[0.07]"}`}>
      <span
        className={`grid size-10 place-items-center rounded-full text-sm font-semibold uppercase ${dark ? "bg-primary-foreground text-primary" : "bg-white/10"}`}
      >
        {t.author[0]}
      </span>
      <div className="min-w-[8rem] flex-1">
        <p className="truncate text-sm font-semibold">{t.author}</p>
        <p className={`text-xs ${dark ? "opacity-70" : "text-muted-foreground"}`}>{t.country}</p>
      </div>
      <span className={`shrink-0 rounded-full border px-3 py-1 text-xs ${dark ? "border-black/20" : "border-white/10 text-muted-foreground"}`}>
        {t.platform} · {t.duration}
      </span>
    </div>
  );
}
