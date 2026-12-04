"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Gentle, endless up-and-down drift. */
export function Float({ children, className, delay = 0, distance = 10 }: { children: ReactNode; className?: string; delay?: number; distance?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -distance, 0] }}
      transition={{
        opacity: { delay, duration: 0.8 },
        scale: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {children}
    </motion.div>
  );
}
