"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { EASE } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Step = { title: string; body: string };

/** Where the mockup zooms for each step when there are no live captures (originX, originY, scale). */
const ZOOMS = [
  { x: 0.5, y: 0.5, s: 1 },
  { x: 0.3, y: 0.3, s: 1.7 },
  { x: 0.75, y: 0.55, s: 1.8 },
  { x: 0.4, y: 0.8, s: 1.7 },
];

function Frame({ host, children }: { host: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141416] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-3.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#ff5f57]/70" />
          <i className="size-2.5 rounded-full bg-[#febc2e]/70" />
          <i className="size-2.5 rounded-full bg-[#28c840]/70" />
        </span>
        <span className="mx-auto flex h-5 max-w-[60%] items-center truncate rounded-md bg-white/[0.05] px-3 font-mono text-[10px] text-muted-foreground">{host}</span>
        <span className="w-[42px]" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

function Shot({ i, shots, mockup, alt, all }: { i: number; shots?: string[]; mockup: string; alt: string; all?: boolean }) {
  if (shots?.[i] && !all) {
    return <Image src={shots[i]} alt={alt} fill sizes="100vw" className="object-cover object-top" />;
  }
  if (shots?.[i]) {
    // Every shot stays mounted so switching steps never waits on a download.
    return (
      <>
        {shots.map((src, k) => (
          <motion.div
            key={src}
            initial={false}
            animate={{ opacity: k === i ? 1 : 0, scale: k === i ? 1 : 1.04 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0"
          >
            <Image src={src} alt={k === i ? alt : ""} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
          </motion.div>
        ))}
      </>
    );
  }
  const z = ZOOMS[i % ZOOMS.length];
  return (
    <motion.div
      className="absolute inset-0"
      animate={{ scale: z.s, originX: z.x, originY: z.y }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <Image src={mockup} alt={alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
    </motion.div>
  );
}

/** Scroll-driven tour: steps scroll on the left while a pinned browser on the right follows along. */
export function TourScroller({ steps, shots, mockup, host, name }: { steps: Step[]; shots?: string[]; mockup: string; host: string; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Large screens: pinned frame */}
      <div className="hidden gap-16 lg:grid lg:grid-cols-[1fr_1.35fr]">
        <div>
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.6 }}
              className="flex min-h-[70vh] flex-col justify-center"
            >
              <div className={cn("transition-opacity duration-500", active === i ? "opacity-100" : "opacity-30")}>
                <span className="font-serif text-6xl text-primary italic">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="relative">
          <div className="sticky top-0 flex h-screen flex-col justify-center">
            <Frame host={host}>
              <Shot all i={active} shots={shots} mockup={mockup} alt={`${name}: ${steps[active].title}`} />
            </Frame>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex flex-1 gap-1.5">
                {steps.map((s, i) => (
                  <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      className="block h-full rounded-full bg-primary"
                      animate={{ width: i <= active ? "100%" : "0%" }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: stacked */}
      <div className="flex flex-col gap-16 lg:hidden">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Frame host={host}>
              <Shot i={i} shots={shots} mockup={mockup} alt={`${name}: ${s.title}`} />
            </Frame>
            <span className="mt-6 block font-serif text-5xl text-primary italic">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
