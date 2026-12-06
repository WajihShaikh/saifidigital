"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { process } from "@/content/site";
import { EASE } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Five-step process with a progress rail that fills as the section scrolls past. Each step's
 * number lights up once the rail reaches it. Wide screens run left to right; smaller screens
 * get a vertical timeline with the number beside the title.
 */
export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(fill, "change", (v) => {
    const n = v <= 0.01 ? 0 : Math.min(process.length, Math.floor(v * process.length) + 1);
    setReached((r) => (r === n ? r : n));
  });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute top-6 right-0 left-0 hidden h-px bg-white/10 lg:block">
        <motion.div style={{ scaleX: fill }} className="h-full origin-left bg-primary" />
      </div>
      <ol className="grid gap-10 lg:grid-cols-5 lg:gap-8">
      {process.map((step, i) => {
        const lit = i < reached;
        const last = i === process.length - 1;
        return (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
            className="relative pl-[4.5rem] lg:pl-0"
          >
            {/* Vertical rail segment down to the next step (small screens) */}
            {!last && (
              <span aria-hidden className="absolute top-14 -bottom-8 left-6 w-px bg-white/10 lg:hidden">
                <span
                  className={cn("block h-full origin-top bg-primary transition-transform duration-700", i + 1 < reached ? "scale-y-100" : "scale-y-0")}
                />
              </span>
            )}
            <span
              className={cn(
                "absolute top-0 left-0 z-10 grid size-12 place-items-center rounded-full border font-mono text-sm transition-colors duration-500 lg:relative",
                lit ? "border-primary bg-primary text-primary-foreground" : "border-white/15 bg-background",
              )}
            >
              0{i + 1}
            </span>
            <h3 className="pt-3 text-xl font-semibold tracking-tight lg:mt-8 lg:pt-0">{step.title}</h3>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground lg:max-w-xs">{step.body}</p>
            <ul className="mt-5 flex flex-col gap-2 text-sm text-foreground/75">
              {step.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                  {pt}
                </li>
              ))}
            </ul>
          </motion.li>
        );
      })}
      </ol>
    </div>
  );
}
