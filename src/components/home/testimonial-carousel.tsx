"use client";

import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { EASE } from "@/components/motion/reveal";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 8000;

/** Short country names for the small review tabs. */
const shortCountry = (c: string) => ({ "United States": "USA", "United Kingdom": "UK", "United Arab Emirates": "UAE" })[c] ?? c;

/**
 * One review at a time on a brand-coloured card, with arrows, swipe and a row of tabs (country
 * and platform; reviewers are not named). Every slide sits in the same grid cell, so the card keeps the height of the longest
 * review and never jumps. Autoplay pauses on hover, focus, or when motion is reduced.
 */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = items.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client reviews"
      className="flex w-full min-w-0 flex-col gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative flex-1 overflow-hidden rounded-[28px] bg-primary p-7 text-primary-foreground sm:p-10">
        <Quote aria-hidden className="absolute -top-3 right-6 size-28 opacity-15" strokeWidth={1.2} />

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(index + 1);
            else if (info.offset.x > 60) go(index - 1);
          }}
          aria-live={paused ? "polite" : "off"}
          className="relative grid cursor-grab touch-pan-y active:cursor-grabbing"
        >
          {items.map((t, i) => {
            const on = i === index;
            return (
              <motion.figure
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!on}
                inert={!on}
                initial={false}
                animate={{ opacity: on ? 1 : 0, x: on ? 0 : i < index ? -32 : 32 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
                className={cn("flex flex-col [grid-area:1/1]", !on && "pointer-events-none")}
              >
                <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} className="size-4 fill-current" />
                  ))}
                </span>
                {t.highlight && (
                  <p className="relative mt-6 font-serif text-[1.75rem] leading-[1.15] italic sm:text-4xl">“{t.highlight}”</p>
                )}
                <blockquote className="relative mt-5 mb-6 max-w-3xl leading-relaxed opacity-80">{t.quote}</blockquote>
                <figcaption className="mt-auto flex flex-wrap items-center gap-3 border-t border-black/15 pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-primary-foreground text-primary">
                    <Quote className="size-4" />
                  </span>
                  <span className="min-w-[8rem] flex-1">
                    <span className="block truncate text-sm font-semibold">Verified client</span>
                    <span className="block text-xs opacity-70">{t.country}</span>
                  </span>
                  <span className="shrink-0 rounded-full border border-black/20 px-3 py-1 text-xs">
                    {t.platform} · {t.duration}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>

        <div className="relative mt-6 flex items-center gap-4">
          <span className="font-mono text-xs tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-black/15">
            <motion.span
              className="block h-full origin-left bg-primary-foreground"
              animate={{ scaleX: (index + 1) / count }}
              transition={{ duration: 0.6, ease: EASE }}
            />
          </span>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous review"
            className="grid size-11 place-items-center rounded-full border border-black/25 transition-colors hover:bg-primary-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next review"
            className="grid size-11 place-items-center rounded-full bg-primary-foreground text-primary transition-opacity hover:opacity-85"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <div role="group" aria-label="Choose a review" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 sm:pb-0">
        {items.map((t, i) => {
          const on = i === index;
          return (
            <button
              key={i}
              type="button"
              aria-current={on}
              aria-label={`Review ${i + 1}, ${t.platform} client in ${t.country}`}
              onClick={() => go(i)}
              className={cn(
                "flex min-w-0 shrink-0 items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-colors duration-300",
                on ? "border-primary/60 bg-primary/[0.08]" : "border-white/[0.07] bg-card hover:border-white/20",
              )}
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold uppercase transition-colors",
                  on ? "bg-primary text-primary-foreground" : "bg-white/10",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{shortCountry(t.country)}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{t.platform}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
