"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import { BrandLogo, platformBrand } from "@/components/brand/brand-logo";

type ProjectCardProps = {
  project: Project;
  className?: string;
  size?: "default" | "large";
  priority?: boolean;
};

/** Portfolio tile: screenshot with a cursor-following "View case study" pill. */
export function ProjectCard({ project, className, size = "default", priority }: ProjectCardProps) {
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 28 });
  const sy = useSpring(y, { stiffness: 300, damping: 28 });

  return (
    <Link
      href={`/case-studies/${project.slug}`}
      className={cn("group block focus-visible:outline-none", className)}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-card ring-primary/60 transition-shadow group-focus-visible:ring-2">
        <div className="relative aspect-[1672/941] overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.name} website`}
            fill
            priority={priority}
            sizes={size === "large" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
          {platformBrand(project.platform) && <BrandLogo name={platformBrand(project.platform)!} colored className="size-3" />}
          {project.platform}
        </span>
        <AnimatePresence>
          {hover && (
            <motion.span
              className="pointer-events-none absolute top-0 left-0 z-10 hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground md:flex"
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              View case study <ArrowUpRight className="size-3.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        {/* w-0 + flex-1: the truncated summary never widens the card past its grid column */}
        <div className="w-0 min-w-0 flex-1">
          <h3 className={cn("font-semibold tracking-tight", size === "large" ? "text-2xl" : "text-lg")}>{project.name}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">{project.summary}</p>
        </div>
        <span className="mt-1 shrink-0 font-mono text-[11px] text-muted-foreground/70">{project.domain ?? project.industry}</span>
      </div>
    </Link>
  );
}
