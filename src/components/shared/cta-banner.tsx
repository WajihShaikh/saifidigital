import { Marquee } from "@/components/motion/marquee";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Float } from "@/components/motion/float";
import { BrandTile, type Brand } from "@/components/brand/brand-logo";
import { CtaLink } from "./cta-link";
import { site } from "@/content/site";

const orbit: { name: Brand; className: string; delay: number }[] = [
  { name: "Shopify", className: "left-[6%] top-[18%]", delay: 0 },
  { name: "WordPress", className: "left-[12%] bottom-[16%]", delay: 0.6 },
  { name: "Squarespace", className: "right-[7%] top-[16%]", delay: 0.3 },
  { name: "Webflow", className: "right-[12%] bottom-[18%]", delay: 0.9 },
];

export function CtaBanner({
  title = ["Let's build", { em: "yours" }, "next."],
  description = "Tell us about your business, your timeline and what success looks like. We reply within 1 to 3 hours.",
}: {
  title?: (string | { em: string })[];
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Marquee duration={30} className="mb-16 select-none" pauseOnHover={false}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="flex items-center gap-8 pr-8 text-[13vw] leading-none font-semibold tracking-[-0.05em] text-white/[0.04] sm:text-[9vw]"
          >
            Start your project <span className="size-[0.35em] rounded-[0.08em] bg-primary/80" /> Let&apos;s talk
            <span className="size-[0.35em] rounded-[0.08em] bg-primary/80" />
          </span>
        ))}
      </Marquee>
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] border border-white/[0.08] bg-[#0f0f11] px-6 py-20 sm:px-12 sm:py-28">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />
          <div aria-hidden className="absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
          {orbit.map((o) => (
            <Float key={o.name} delay={o.delay} className={`absolute hidden lg:block ${o.className}`}>
              <BrandTile name={o.name} className="size-16 rounded-[20px]" />
            </Float>
          ))}
          <div className="relative flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                <span className="size-2 rounded-full bg-emerald-400" />
              </span>
              Booking new projects now
            </span>
            <SplitText
              segments={title}
              className="mt-8 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-7xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">{description}</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <CtaLink href="/contact" size="lg">
                  Start a project
                </CtaLink>
              </Magnetic>
              <CtaLink href={`mailto:${site.email}`} external variant="outline" size="lg">
                Email us
              </CtaLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
