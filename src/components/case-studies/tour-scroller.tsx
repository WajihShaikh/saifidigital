"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { EASE } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Step = { title: string; body: string; kind?: string };

const Kind = ({ s }: { s: Step }) =>
  s.kind && s.kind !== s.title ? <span className="mt-4 block text-[11px] tracking-[0.14em] text-muted-foreground uppercase">{s.kind}</span> : null;
export type TourShot = { src: string; w: number; h: number };

function Chrome({ host }: { host: string }) {
  return (
    <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-3.5">
      <span className="flex gap-1.5">
        <i className="size-2.5 rounded-full bg-[#ff5f57]/70" />
        <i className="size-2.5 rounded-full bg-[#febc2e]/70" />
        <i className="size-2.5 rounded-full bg-[#28c840]/70" />
      </span>
      <span className="mx-auto flex h-5 max-w-[60%] items-center truncate rounded-md bg-white/[0.05] px-3 font-mono text-[10px] text-muted-foreground">{host}</span>
      <span className="w-[42px]" />
    </div>
  );
}

const WINDOW = "overflow-hidden rounded-2xl border border-white/10 bg-[#141416] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]";

/** A section screenshot at full width, anchored to the top: never cut at the sides or stretched. */
function ShotImage({ shot, alt, sizes, priority }: { shot: TourShot; alt: string; sizes: string; priority?: boolean }) {
  return <Image src={shot.src} alt={alt} width={shot.w} height={shot.h} sizes={sizes} priority={priority} className="block h-auto w-full" />;
}

/**
 * Scroll-driven tour of real sections of the live site: steps scroll on the left while a pinned
 * browser window on the right shows the matching section. Without live captures it falls back to
 * the full mockup, shown once and still, beside the list of steps.
 */
export function TourScroller({ steps, shots, mockup, host, name }: { steps: Step[]; shots?: TourShot[]; mockup: string; host: string; name: string }) {
  const [active, setActive] = useState(0);

  if (!shots?.length) {
    return (
      <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <div className={WINDOW}>
            <Chrome host={host} />
            <div className="relative aspect-[1672/941]">
              <Image src={mockup} alt={`${name} website design`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
              className="border-b border-white/[0.07] py-7 first:pt-0"
            >
              <span className="font-serif text-4xl text-primary italic">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    );
  }

  const count = Math.min(steps.length, shots.length);
  const list = steps.slice(0, count);
  // The window takes the shape of the widest shot (within reason), so no shot leaves an empty band.
  const ratio = Math.min(1.8, Math.max(1.5, ...shots.slice(0, count).map((s) => s.w / s.h)));

  return (
    <>
      {/* Large screens: pinned window */}
      <div className="hidden gap-16 lg:grid lg:grid-cols-[1fr_1.35fr]">
        <div>
          {list.map((s, i) => (
            <motion.div
              key={`${s.title}-${i}`}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.6 }}
              className="flex min-h-[70vh] flex-col justify-center"
            >
              <div className={cn("transition-opacity duration-500", active === i ? "opacity-100" : "opacity-30")}>
                <span className="font-serif text-6xl text-primary italic">{String(i + 1).padStart(2, "0")}</span>
                <Kind s={s} />
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="relative">
          <div className="sticky top-0 flex h-screen flex-col justify-center">
            <div className={WINDOW}>
              <Chrome host={host} />
              {/* Every shot stays mounted so switching steps never waits on a download. Tall sections show their top part. */}
              <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}>
                {list.map((s, k) => (
                  <motion.div
                    key={shots[k].src}
                    initial={false}
                    animate={{ opacity: k === active ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="absolute inset-x-0 top-0"
                    aria-hidden={k !== active}
                  >
                    <ShotImage shot={shots[k]} alt={k === active ? `${name}: ${s.title}` : ""} sizes="(min-width: 1024px) 55vw, 100vw" />
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex flex-1 gap-1.5">
                {list.map((s, i) => (
                  <span key={`${s.title}-${i}`} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      className="block h-full rounded-full bg-primary"
                      animate={{ width: i <= active ? "100%" : "0%" }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: each section shown whole, with its note underneath */}
      <div className="flex flex-col gap-14 lg:hidden">
        {list.map((s, i) => (
          <motion.div
            key={`${s.title}-${i}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className={WINDOW}>
              <Chrome host={host} />
              <ShotImage shot={shots[i]} alt={`${name}: ${s.title}`} sizes="100vw" />
            </div>
            <span className="mt-6 block font-serif text-5xl text-primary italic">{String(i + 1).padStart(2, "0")}</span>
            <Kind s={s} />
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
