"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

/** Index-style list of every case study with a floating screenshot that follows the cursor. */
export function CaseStudyList({ items }: { items: Project[] }) {
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <div className="hidden grid-cols-[60px_1.4fr_1fr_120px_100px_40px] gap-4 border-b border-border pb-4 text-[11px] tracking-[0.16em] text-muted-foreground uppercase md:grid">
        <span>No.</span>
        <span>Client</span>
        <span>Industry</span>
        <span>Platform</span>
        <span className="text-right">Status</span>
        <span />
      </div>
      <ul>
        {items.map((p, i) => (
          <motion.li
            key={p.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 6) * 0.03 }}
            onPointerEnter={() => setHovered(p)}
          >
            <Link
              href={`/case-studies/${p.slug}`}
              className="group relative grid grid-cols-[40px_1fr_32px] items-center gap-4 border-b border-border py-6 transition-colors md:grid-cols-[60px_1.4fr_1fr_120px_100px_40px]"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-white/[0.025] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
              <span className="relative font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative min-w-0">
                <span className="block truncate text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl">
                  {p.name}
                </span>
                <span className="mt-1 block truncate text-sm text-muted-foreground md:hidden">{p.summary}</span>
              </span>
              <span className="relative hidden text-sm text-muted-foreground md:block">{p.industry}</span>
              <span className="relative hidden text-sm md:block">{p.platform}</span>
              <span className="relative hidden text-right text-sm md:block">
                {p.domain ? (
                  <span className="inline-flex items-center gap-1.5 text-primary">
                    <span className="size-1.5 rounded-full bg-primary" /> Live
                  </span>
                ) : (
                  <span className="text-muted-foreground">Delivered</span>
                )}
              </span>
              <ArrowUpRight className="relative size-5 justify-self-end text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-primary" />
            </Link>
          </motion.li>
        ))}
      </ul>

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[340px] lg:block"
        style={{ x: sx, y: sy, translateX: "24px", translateY: "-50%" }}
      >
        <AnimatePresence mode="wait">
          {hovered && (
            <motion.div
              key={hovered.slug}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[1672/941] overflow-hidden rounded-xl border border-white/10 shadow-2xl"
            >
              <Image src={hovered.image} alt="" fill sizes="340px" className="object-cover object-top" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
