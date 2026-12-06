"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/motion/reveal";
import type { Project } from "@/lib/projects";

/** Editorial featured case study: parallax screenshot beside the story. */
export function FeaturedRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(12% 8% 12% 8% round 24px)", "inset(0% 0% 0% 0% round 24px)"]);
  const flip = index % 2 === 1;

  return (
    <Link ref={ref} href={`/case-studies/${project.slug}`} className="group grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <motion.div style={{ clipPath: clip }} className={`relative aspect-[16/11] overflow-hidden bg-[#121214] ${flip ? "lg:order-2" : ""}`}>
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_30%,rgba(245,184,0,0.2),transparent)]" />
        <motion.div style={{ y }} className="absolute inset-x-[6%] top-[12%] aspect-[1672/941] overflow-hidden rounded-xl border border-white/10 shadow-2xl">
          <Image
            src={project.image}
            alt={`${project.name} website`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1, ease: EASE }}
      >
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="font-mono text-primary">0{index + 1}</span>
          <span className="h-px w-10 bg-white/20" />
          {project.industry}
        </div>
        <h2 className="mt-6 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">{project.name}</h2>
        <p className="mt-3 text-lg text-muted-foreground">{project.summary}</p>
        <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-foreground/80">{project.brief[0]}</p>
        <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6 text-sm">
          <div>
            <dt className="text-muted-foreground">Platform</dt>
            <dd className="mt-1 font-medium">{project.platform}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="mt-1 font-medium text-primary">{project.domain ? "Live" : "Delivered"}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Scope</dt>
            <dd className="mt-1 font-medium">{project.delivered.length} deliverables</dd>
          </div>
        </dl>
        <span className="mt-10 inline-flex items-center gap-3 font-medium">
          <span className="grid size-12 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="size-5" />
          </span>
          Read the case study
        </span>
      </motion.div>
    </Link>
  );
}
