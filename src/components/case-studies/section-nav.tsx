"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string };

/**
 * Reading aids for long case studies: a thin progress bar at the top of the window and a
 * floating pill that shows where you are and jumps between sections.
 */
export function SectionNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const first = document.getElementById(items[0].id);
    const end = document.getElementById("case-end");
    const startY = first ? first.offsetTop - window.innerHeight * 0.6 : 900;
    const endY = end ? end.offsetTop - window.innerHeight : Infinity;
    setVisible(y > startY && y < endY);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary" />
      <AnimatePresence>
        {visible && (
          <motion.nav
            aria-label="Case study sections"
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 30, x: "-50%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-1/2 z-40 hidden max-w-[calc(100vw-2rem)] items-center gap-0.5 overflow-x-auto rounded-full border border-white/10 bg-[#121214]/85 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl md:flex"
          >
            {items.map((i) => (
              <a
                key={i.id}
                href={`#${i.id}`}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors",
                  active === i.id ? "text-primary-foreground" : "text-foreground/60 hover:text-foreground",
                )}
              >
                {active === i.id && (
                  <motion.span layoutId="cs-nav-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
                )}
                <span className="relative">{i.label}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
