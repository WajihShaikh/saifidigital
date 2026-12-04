"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { EASE } from "@/components/motion/reveal";

const milestones = [
  { year: "2019", title: "First websites shipped", body: "Started building websites for small businesses, one client at a time." },
  { year: "2020", title: "Top Rated on Fiverr", body: "Earned Top Rated status, and have kept it every year since." },
  { year: "2022", title: "Anterco, Germany", body: "Became the white label Shopify team for Anterco. 700+ German stores and counting." },
  { year: "2023", title: "Skal Digital, USA", body: "Helped Skal Digital launch, and have been their development team ever since." },
  { year: "Today", title: "5,000+ projects", body: "A 12 person senior team, Platinum Squarespace Partner, with clients in 56% of the world's countries." },
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative pl-10 sm:pl-0">
      <div className="absolute top-0 bottom-0 left-[11px] w-px bg-white/10 sm:left-1/2">
        <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-primary" />
      </div>
      <div className="flex flex-col gap-16">
        {milestones.map((m, i) => {
          const right = i % 2 === 1;
          return (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: right ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
              className={`relative sm:w-1/2 ${right ? "sm:ml-auto sm:pl-16" : "sm:pr-16 sm:text-right"}`}
            >
              <span
                className={`absolute top-2 -left-10 size-[23px] rounded-full border-4 border-background bg-primary sm:left-auto ${
                  right ? "sm:-left-[11.5px]" : "sm:-right-[11.5px]"
                }`}
              />
              <span className="font-serif text-5xl text-primary italic">{m.year}</span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{m.title}</h3>
              <p className="mt-2 text-muted-foreground">{m.body}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
