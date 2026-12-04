import type { ReactNode } from "react";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "./section-heading";

type PageHeroProps = {
  eyebrow: string;
  title: (string | { em: string })[];
  description?: ReactNode;
  children?: ReactNode;
  /** Optional decoration shown on the right on large screens. */
  visual?: ReactNode;
};

/** Shared opening block for inner pages: grid backdrop, glow, masked headline. */
export function PageHero({ eyebrow, title, description, children, visual }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-24">
      <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]"
      />
      <div className="container-x relative">
        {visual && <div className="pointer-events-none absolute top-0 right-6 hidden xl:block">{visual}</div>}
        <Reveal y={12}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText
          as="h1"
          immediate
          delay={0.1}
          segments={title}
          className="mt-6 max-w-5xl text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-7xl lg:text-[5.75rem]"
        />
        {description && (
          <Reveal delay={0.35}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.45} className="mt-10">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
