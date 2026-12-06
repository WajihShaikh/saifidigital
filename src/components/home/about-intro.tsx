import { BadgeCheck, Globe2 } from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaLink } from "@/components/shared/cta-link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { site, stats } from "@/content/site";

/** Who we are: the team, the founder, partner badges and the numbers that back it up. */
export function AboutIntro() {
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="About Saifi Digital" title={["A senior team,", { em: "building since 2019." }]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/80">
              We are 12 designers and developers who build websites, online stores and web apps for small and growing businesses. Every
              project is designed and built by senior people, on the platform that fits the business best.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Clients across the US, Canada, Europe and Australia hire us directly or through Fiverr, and agencies in Germany and the US
              keep us on retainer to build for their own clients.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4 rounded-3xl border border-white/[0.07] bg-card p-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary font-serif text-2xl text-primary-foreground italic">AM</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{site.founder}</p>
              <p className="text-sm text-muted-foreground">Founder and lead designer · Top Rated on Fiverr</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs">
                <BrandLogo name="Squarespace" colored className="size-3.5" /> Platinum Partner
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs">
                <BrandLogo name="Shopify" colored className="size-3.5" /> Select Partner
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/about">More about us</CtaLink>
            <CtaLink href="/process" variant="outline">How we work</CtaLink>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4">
          <Stagger className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <StaggerItem
                key={s.label}
                className={`group relative overflow-hidden rounded-3xl border border-white/[0.07] p-6 sm:p-8 ${i === 0 ? "bg-primary text-primary-foreground" : "bg-card"}`}
              >
                <Counter
                  value={s.value}
                  decimals={"decimals" in s ? s.decimals : 0}
                  suffix={"suffix" in s ? s.suffix : ""}
                  className="block text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-6xl"
                />
                <p className={`mt-3 max-w-[20ch] text-sm ${i === 0 ? "opacity-75" : "text-muted-foreground"}`}>{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/[0.07] bg-card p-6">
              <Globe2 className="size-5 text-primary" />
              <p className="mt-4 font-semibold">Clients on four continents</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">North America, Europe, Australia and the Gulf.</p>
            </div>
            <div className="rounded-3xl border border-white/[0.07] bg-card p-6">
              <BadgeCheck className="size-5 text-primary" />
              <p className="mt-4 font-semibold">$56K+ in yearly contracts</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Agencies in Germany and the US keep us on retainer.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
