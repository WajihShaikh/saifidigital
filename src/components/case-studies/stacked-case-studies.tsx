"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { BrandLogo, platformBrand } from "@/components/brand/brand-logo";

type Highlight = { value: string; label: string };

/** Case study cards that pin and stack on top of each other while scrolling. */
export function StackedCaseStudies({ items, highlights = {} }: { items: Project[]; highlights?: Record<string, Highlight[]> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative">
      {items.map((p, i) => (
        <StackCard key={p.slug} project={p} index={i} total={items.length} progress={scrollYProgress} highlights={highlights[p.slug] ?? []} />
      ))}
    </div>
  );
}

function StackCard({
  project,
  index,
  total,
  progress,
  highlights,
}: {
  highlights: Highlight[];
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, index === total - 1 ? 0 : 0.5]);

  return (
    <div className="relative flex items-start justify-center py-3 lg:sticky lg:top-28 lg:h-[min(76vh,720px)] lg:py-0 lg:pt-4">
      <motion.article
        style={{ scale, top: index * 22 }}
        className="relative w-full origin-top overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#121214] max-lg:!top-0 max-lg:!scale-100 lg:h-full"
      >
        <Link href={`/case-studies/${project.slug}`} className="group grid h-full lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
            <div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="font-mono text-primary">0{index + 1}</span>
                <span className="h-px w-8 bg-white/20" />
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                  {platformBrand(project.platform) && <BrandLogo name={platformBrand(project.platform)!} colored className="size-3.5" />}
                  {project.platformDetail}
                </span>
                <span>{project.industry}</span>
              </div>
              <h3 className="mt-6 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">{project.name}</h3>
              <p className="mt-2 text-muted-foreground">{project.summary}</p>
              <p className="mt-6 line-clamp-4 max-w-md text-[15px] leading-relaxed text-foreground/75">{project.brief[0]}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.services.slice(0, 4).map((s) => (
                  <li key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-foreground/70">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {highlights.length > 0 ? (
                <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07]">
                  {highlights.slice(0, 3).map((h) => (
                    <div key={h.label} className="min-w-0 bg-[#121214] p-3 sm:p-4">
                      <dt className="sr-only">{h.label}</dt>
                      <dd className={cn("truncate font-semibold tracking-tight text-primary", h.value.length > 6 ? "text-base sm:text-lg" : "text-xl sm:text-2xl")}>{h.value}</dd>
                      <dd className="mt-1 line-clamp-2 text-xs leading-snug text-muted-foreground">{h.label}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-sm text-muted-foreground">{project.services.join(" · ")}</p>
              )}
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                Read the full case study
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </div>
          </div>
          <div className="relative min-h-[260px] overflow-hidden bg-[#0e0e10] lg:min-h-0">
            <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(245,184,0,0.18),transparent)]" />
            <div className="absolute inset-x-6 top-1/2 aspect-[1672/941] -translate-y-1/2 overflow-hidden rounded-xl border border-white/10 shadow-2xl sm:inset-x-10">
              <Image
                src={project.image}
                alt={`${project.name} website`}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </Link>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
      </motion.article>
    </div>
  );
}
