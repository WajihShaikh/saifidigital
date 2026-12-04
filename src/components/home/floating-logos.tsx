"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect } from "react";
import { BrandTile, type Brand } from "@/components/brand/brand-logo";
import { EASE } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Item = { name: Brand; className: string; depth: number; size: string; rotate: number; delay: number };

const items: Item[] = [
  { name: "Shopify", className: "left-[3%] top-[6%]", depth: 38, size: "size-20", rotate: -10, delay: 0.9 },
  { name: "WordPress", className: "left-[13%] top-[48%]", depth: 22, size: "size-16", rotate: 8, delay: 1.05 },
  { name: "Wix", className: "left-[4%] top-[82%]", depth: 30, size: "size-14", rotate: -4, delay: 1.2 },
  { name: "Squarespace", className: "right-[4%] top-[4%]", depth: 34, size: "size-[72px]", rotate: 9, delay: 0.95 },
  { name: "Webflow", className: "right-[13%] top-[46%]", depth: 24, size: "size-16", rotate: -8, delay: 1.1 },
  { name: "WooCommerce", className: "right-[3%] top-[80%]", depth: 28, size: "size-14", rotate: 6, delay: 1.25 },
];

/** Platform logos floating around the hero headline, drifting with the pointer. */
export function FloatingLogos() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 bottom-0 hidden lg:block">
      {items.map((it) => (
        <Tile key={it.name} item={it} x={sx} y={sy} />
      ))}
    </div>
  );
}

function Tile({ item, x, y }: { item: Item; x: MotionValue<number>; y: MotionValue<number> }) {
  const tx = useTransform(x, (v) => v * item.depth);
  const ty = useTransform(y, (v) => v * item.depth);
  return (
    <motion.div style={{ x: tx, y: ty }} className={cn("absolute", item.className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: item.rotate, y: [0, -12, 0] }}
        transition={{
          opacity: { delay: item.delay, duration: 0.8 },
          scale: { delay: item.delay, duration: 0.9, ease: EASE },
          rotate: { delay: item.delay, duration: 0.9, ease: EASE },
          y: { delay: item.delay, duration: 5 + item.depth / 10, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <BrandTile name={item.name} className={cn(item.size, "rounded-[22px]")} logoClassName="size-[45%]" />
      </motion.div>
    </motion.div>
  );
}

/** Compact logo row for small screens, where the floating tiles are hidden. */
export function LogoRow({ className }: { className?: string }) {
  const names: Brand[] = ["Shopify", "WordPress", "Squarespace", "Webflow", "Wix"];
  return (
    <div className={cn("flex items-center justify-center gap-2.5 lg:hidden", className)}>
      {names.map((n, i) => (
        <motion.span
          key={n}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 + i * 0.07, duration: 0.6, ease: EASE }}
        >
          <BrandTile name={n} className="size-11 rounded-xl" logoClassName="size-5" />
        </motion.span>
      ))}
    </div>
  );
}
