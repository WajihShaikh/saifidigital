"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { projects } from "@/lib/projects";
import { BrandLogo, brandColor, platformBrand } from "@/components/brand/brand-logo";
import { EASE } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const rows = services.map((s) => {
  const list = projects.filter((p) => (s.platforms as string[]).includes(p.platform));
  return { ...s, brand: platformBrand(s.platforms[0])!, showcase: list[0], count: list.length };
});

/** Service rows on the left, a live preview of matching work on the right. */
export function ServicesList() {
  const [active, setActive] = useState(0);
  const current = rows[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="border-t border-border">
        {rows.map((s, i) => {
          const open = active === i;
          return (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="relative border-b border-border"
            >
              {open && (
                <motion.span layoutId="service-rail" className="absolute top-0 bottom-0 -left-px w-0.5 bg-primary" transition={{ duration: 0.5, ease: EASE }} />
              )}
              <Link href={`/services/${s.slug}`} className="group block py-7 pl-6 sm:py-8">
                <div className="flex items-center gap-5">
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-2xl border transition-all duration-500",
                      open ? "border-white/15 bg-white/[0.06]" : "border-white/[0.06] bg-transparent opacity-60",
                    )}
                    style={open ? { boxShadow: `0 12px 40px -12px ${brandColor(s.brand)}` } : undefined}
                  >
                    <BrandLogo name={s.brand} colored={open} className="size-6" />
                  </span>
                  <h3 className={cn("flex-1 text-2xl font-semibold tracking-[-0.035em] transition-colors duration-500 sm:text-4xl", open ? "text-foreground" : "text-foreground/40")}>
                    {s.title}
                  </h3>
                  <span
                    className={cn(
                      "hidden size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 sm:grid",
                      open ? "rotate-45 border-primary bg-primary text-primary-foreground" : "border-white/15",
                    )}
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-lg pt-5 sm:pl-[68px] leading-relaxed text-muted-foreground">{s.description}</p>
                      <ul className="flex flex-wrap gap-2 pt-5 sm:pl-[68px]">
                        {s.deliverables.slice(0, 4).map((d) => (
                          <li key={d} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/80">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-32">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0f0f11]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(70% 60% at 70% 20%, ${brandColor(current.brand)}33, transparent 70%)` }}
                />
                {current.showcase && (
                  <Image src={current.showcase.image} alt={`${current.showcase.name} website`} fill sizes="45vw" className="object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] via-[#0f0f11]/20 to-transparent" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
              <div>
                <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">Recent {current.platforms.join(" / ")} work</p>
                <p className="mt-1 text-xl font-semibold">{current.showcase?.name}</p>
              </div>
              <span className="rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm backdrop-blur">
                <span className="font-semibold text-primary">{current.count}</span> case studies
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
