"use client";

import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows a tall full-page screenshot inside a fixed-ratio window and pans it slowly
 * from top to bottom and back. Hovering pauses; the user can also scroll it with the wheel.
 */
function AutoScroll({ src, alt, sizes, speed = 40 }: { src: string; alt: string; sizes: string; speed?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const dir = useRef(1);
  const [paused, setPaused] = useState(false);
  const pauseUntil = useRef(0);

  useAnimationFrame((t, delta) => {
    if (!box.current || !img.current) return;
    const max = img.current.offsetHeight - box.current.offsetHeight;
    if (max <= 0) return;
    if (paused || t < pauseUntil.current) return;
    let next = y.get() - dir.current * (speed * delta) / 1000;
    if (next <= -max) {
      next = -max;
      dir.current = -1;
      pauseUntil.current = t + 1500;
    } else if (next >= 0) {
      next = 0;
      dir.current = 1;
      pauseUntil.current = t + 1500;
    }
    y.set(next);
  });

  return (
    <div
      ref={box}
      className="relative h-full w-full overflow-hidden"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onWheel={(e) => {
        if (!box.current || !img.current) return;
        const max = img.current.offsetHeight - box.current.offsetHeight;
        y.set(Math.max(-max, Math.min(0, y.get() - e.deltaY)));
      }}
    >
      <motion.div ref={img} style={{ y }} className="absolute inset-x-0 top-0">
        <Image src={src} alt={alt} width={1440} height={5000} sizes={sizes} className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

type PhoneProps = {
  src: string;
  alt: string;
  /** A tall screenshot to auto-scroll instead of a single screen. */
  scroll?: boolean;
  className?: string;
  priority?: boolean;
};

/** Modern phone frame (titanium edge, dynamic island). */
export function PhoneFrame({ src, alt, scroll, className, priority }: PhoneProps) {
  return (
    <div
      className={cn(
        "relative aspect-[390/844] w-[260px] rounded-[44px] bg-gradient-to-b from-[#3a3a3e] to-[#1b1b1e] p-[9px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.12)]",
        className,
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-black">
        {scroll ? (
          <AutoScroll src={src} alt={alt} sizes="300px" speed={60} />
        ) : (
          // Full width, anchored to the top: a capture never loses its sides to the frame.
          <Image src={src} alt={alt} width={390} height={844} sizes="300px" priority={priority} className="absolute inset-x-0 top-0 h-auto w-full" />
        )}
        <div className="pointer-events-none absolute top-2.5 left-1/2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

/** Browser window whose content is a full-page screenshot that scrolls by itself. */
export function ScrollingBrowser({ src, alt, url, className }: { src: string; alt: string; url: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-white/10 bg-[#161618] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]", className)}>
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-3.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <i className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <i className="size-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="mx-auto flex h-5 max-w-[60%] items-center truncate rounded-md bg-white/[0.05] px-3 font-mono text-[10px] text-muted-foreground">
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      <div className="relative aspect-[16/10]">
        <AutoScroll src={src} alt={alt} sizes="(min-width: 1024px) 900px, 100vw" />
      </div>
    </div>
  );
}
