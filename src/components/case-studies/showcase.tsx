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
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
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
        <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] border border-white/10 bg-[#121214] shadow-[0_60px_140px_-40px_rgba(0,0,0,0.9)]">
          <motion.div style={{ y: imgY }} className="absolute -inset-y-[5%] inset-x-0">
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

/** Large zoomed detail of an image that pans sideways as you scroll. */
export function ScreenshotPan({ src, caption }: { src: string; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const clip = useTransform(scrollYProgress, [0, 0.3], ["inset(10% 6% round 28px)", "inset(0% 0% round 28px)"]);

  return (
    <motion.div ref={ref} style={{ clipPath: clip }} className="relative h-[55vh] overflow-hidden bg-[#121214] sm:h-[75vh]">
      <motion.div style={{ x }} className="absolute inset-y-0 left-0 w-[170%]">
        <Image src={src} alt={caption} fill sizes="170vw" className="object-cover object-left-top" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <p className="absolute bottom-6 left-6 text-sm text-white/80 sm:bottom-10 sm:left-10">{caption}</p>
    </motion.div>
  );
}

/** A zoomed crop of the mockup, used for the tour when no live captures exist. */
export function MockupDetail({ src, alt, position }: { src: string; alt: string; position: string }) {
  return (
    <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#121214]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="scale-[1.7] object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.85]"
        style={{ objectPosition: position, transformOrigin: position }}
      />
    </div>
  );
}
