"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { EASE } from "@/components/motion/reveal";
import { PhoneFrame } from "@/components/projects/devices";
import type { Project } from "@/lib/projects";

/** Case study hero: the project mockup on a lit stage, with an optional live phone screenshot floating in front. */
export function CaseStudyShowcase({ project, mobile }: { project: Project; mobile?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.92, 1]);
  // A gentle settle instead of an overscanned parallax, so the whole mockup stays in frame.
  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.04, 1]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <div ref={ref} className="relative [perspective:1800px]">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
        style={{ rotateX, scale }}
        className="relative origin-top"
      >
        <div className="relative aspect-[1672/941] overflow-hidden rounded-[28px] border border-white/10 bg-[#121214] shadow-[0_60px_140px_-40px_rgba(0,0,0,0.9)]">
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image
              src={project.image}
              alt={`${project.name} website on desktop and mobile`}
              fill
              priority
              sizes="(min-width: 1320px) 1280px, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-white/10 ring-inset" />
        </div>
      </motion.div>

      {mobile && (
        <motion.div
          style={{ y: phoneY }}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
          className="absolute -right-2 bottom-[-12%] z-10 hidden md:block lg:-right-10"
        >
          <PhoneFrame src={mobile} alt={`${project.name} on a phone`} className="w-[200px] lg:w-[240px]" />
        </motion.div>
      )}
    </div>
  );
}

/** The full project image as a wide visual break. It opens up as it scrolls in; it never pans or crops. */
export function ScreenshotPan({ src, caption }: { src: string; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0, 0.3], ["inset(6% 4% round 28px)", "inset(0% 0% round 28px)"]);

  return (
    <motion.div ref={ref} style={{ clipPath: clip }} className="relative aspect-[1672/941] overflow-hidden bg-[#121214]">
      <Image src={src} alt={caption} fill sizes="(min-width: 1320px) 1280px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <p className="absolute bottom-6 left-6 text-sm text-white/80 sm:bottom-10 sm:left-10">{caption}</p>
    </motion.div>
  );
}
