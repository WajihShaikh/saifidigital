"use client";

import { motion } from "motion/react";
import { Fragment, type ReactNode } from "react";
import { EASE } from "./reveal";

type Segment = string | { em: string };

type SplitTextProps = {
  /** Plain words, or `{ em }` segments rendered in the serif italic accent. */
  segments: Segment[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
};

/** Word-by-word masked reveal used for display headings. */
export function SplitText({ segments, className, delay = 0, as = "h2", immediate = false }: SplitTextProps) {
  const Tag = motion[as];
  let i = 0;
  const words: ReactNode[] = [];

  segments.forEach((seg, si) => {
    const isEm = typeof seg !== "string";
    const text = isEm ? seg.em : seg;
    text.split(" ").filter(Boolean).forEach((word, wi) => {
      const index = i++;
      words.push(
        <Fragment key={`${si}-${wi}`}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={isEm ? "serif-em inline-block pr-[0.04em] text-primary" : "inline-block"}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE, delay: delay + index * 0.055 } },
              }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </Fragment>,
      );
    });
  });

  const trigger = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className} initial="hidden" {...trigger}>
      {words}
    </Tag>
  );
}
