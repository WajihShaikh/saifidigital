"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Star } from "lucide-react";
import { SplitText } from "@/components/motion/split-text";
import { Magnetic } from "@/components/motion/magnetic";
import { EASE } from "@/components/motion/reveal";
import { CtaLink } from "@/components/shared/cta-link";
import { BrowserFrame } from "@/components/projects/browser-frame";
import { getProject } from "@/lib/projects";
import { BrandLogo, platformBrand } from "@/components/brand/brand-logo";
import { FloatingLogos, LogoRow } from "./floating-logos";

const stack = ["bellum-creations", "hawlader-law", "semsem"].map((s) => getProject(s)!);

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.88, 1]);
  const sideX = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);
  const leftX = useTransform(sideX, (v) => `${-8 - v * 10}%`);
  const rightX = useTransform(sideX, (v) => `${8 + v * 10}%`);

  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 -z-10 h-[900px]" />
      <motion.div
        aria-hidden
        className="absolute top-[-200px] left-1/2 -z-10 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,184,0,0.22),transparent)]"
        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative flex flex-col items-center text-center">
        <FloatingLogos />
        <motion.a
          href="https://www.fiverr.com/moiz54"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-4 pl-1.5 text-xs backdrop-blur"
        >
          <span className="flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 font-semibold text-primary-foreground">
            <Star className="size-3 fill-current" /> 5.0
          </span>
          <span className="text-muted-foreground transition-colors group-hover:text-foreground">
            2,350+ verified reviews · Booking new projects
          </span>
        </motion.a>

        <SplitText
          as="h1"
          immediate
          delay={0.15}
          segments={["We build websites", "that", { em: "win clients." }]}
          className="mt-8 max-w-5xl text-[3.25rem] leading-[0.95] font-semibold tracking-[-0.05em] text-balance sm:text-7xl lg:text-[6.5rem]"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          A 12 person senior team of designers and developers. Since 2019 we have shipped 5,000+ websites, online stores
          and web apps for clients across the US, Canada, Europe and Australia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <CtaLink href="/contact" size="lg">
              Start a project
            </CtaLink>
          </Magnetic>
          <CtaLink href="/case-studies" size="lg" variant="outline">
            See the case studies
          </CtaLink>
        </motion.div>
        <LogoRow className="mt-10" />
      </div>

      <div ref={ref} className="container-x relative mt-20 [perspective:1600px] sm:mt-24">
        <motion.div
          style={{ rotateX, scale }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
          className="relative mx-auto max-w-5xl origin-top [transform-style:preserve-3d]"
        >
          <motion.div style={{ x: leftX }} className="absolute top-10 left-0 hidden w-[62%] opacity-60 md:block">
            <BrowserFrame src={stack[0].image} alt={`${stack[0].name} website`} url={stack[0].domain ?? ""} sizes="50vw" />
          </motion.div>
          <motion.div style={{ x: rightX }} className="absolute top-10 right-0 hidden w-[62%] opacity-60 md:block">
            <BrowserFrame src={stack[2].image} alt={`${stack[2].name} website`} url={stack[2].domain ?? ""} sizes="50vw" />
          </motion.div>
          <div className="relative z-10 mx-auto md:w-[78%]">
            <BrowserFrame
              src={stack[1].image}
              alt={`${stack[1].name} website`}
              url={stack[1].domain ?? ""}
              priority
              sizes="(min-width: 1024px) 800px, 100vw"
            />
            <FloatingChip className="-left-4 top-[22%] sm:-left-16" delay={1.6}>
              <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" /><span className="size-2 rounded-full bg-emerald-400" /></span>
              Live on {stack[1].platform}
              {platformBrand(stack[1].platform) && <BrandLogo name={platformBrand(stack[1].platform)!} colored className="size-4" />}
            </FloatingChip>
            <FloatingChip className="-right-3 bottom-[18%] sm:-right-14" delay={1.8} float={-8}>
              <BrandLogo name="Squarespace" className="size-4" /> <span className="font-semibold">Platinum</span> Squarespace Partner
            </FloatingChip>
          </div>
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>
    </section>
  );
}

function FloatingChip({
  children,
  className,
  delay,
  float = 8,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
  float?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, float, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        scale: { delay, duration: 0.6, ease: EASE },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`absolute z-20 flex items-center gap-2 rounded-full border border-white/10 bg-[#1a1a1d]/90 px-4 py-2.5 text-xs whitespace-nowrap shadow-2xl backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
}

