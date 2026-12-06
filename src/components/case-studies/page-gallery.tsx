"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { EASE } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import type { SitePage } from "@/lib/case-studies";

/**
 * Page-by-page tour of a live site: pick a page, see its best sections stacked in a browser
 * window, with the same page on a phone beside it.
 */
export function PageGallery({ pages, name, host }: { pages: SitePage[]; name: string; host: string }) {
  const [active, setActive] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setActive(i);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };
  const page = pages[active];
  const path = (() => {
    try {
      const u = new URL(page.url);
      return u.host.replace(/^www\./, "") + (u.pathname === "/" ? "" : u.pathname.replace(/\/$/, ""));
    } catch {
      return host;
    }
  })();

  return (
    <div ref={top}>
      <div role="tablist" aria-label={`${name} pages`} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {pages.map((p, i) => (
          <button
            key={p.key}
            role="tab"
            aria-selected={i === active}
            onClick={() => go(i)}
            className={cn(
              "relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
              i === active ? "border-primary text-primary-foreground" : "border-white/10 text-foreground/70 hover:border-white/25 hover:text-foreground",
            )}
          >
            {i === active && (
              <motion.span layoutId="page-gallery-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ duration: 0.45, ease: EASE }} />
            )}
            <span className="relative">{p.name}</span>
            <span className={cn("relative ml-2 font-mono text-[11px]", i === active ? "opacity-70" : "text-muted-foreground")}>{p.shots.length}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={page.key}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px] lg:gap-10"
        >
          {/* Desktop: each section of the page, with what we built in it */}
          <div className="min-w-0">
            <p className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Monitor className="size-4" /> Desktop · {page.shots.length} {page.shots.length === 1 ? "section" : "sections"}
            </p>
            <div className="flex flex-col gap-6 sm:gap-8">
              {page.shots.map((s, i) => (
                <figure
                  key={s.src}
                  id={`${page.key}-section-${i + 1}`}
                  className="scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 bg-[#141416] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
                >
                  {i === 0 && (
                    <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-3.5">
                      <span className="flex gap-1.5">
                        <i className="size-2.5 rounded-full bg-[#ff5f57]/70" />
                        <i className="size-2.5 rounded-full bg-[#febc2e]/70" />
                        <i className="size-2.5 rounded-full bg-[#28c840]/70" />
                      </span>
                      <span className="mx-auto flex h-5 max-w-[70%] items-center truncate rounded-md bg-white/[0.05] px-3 font-mono text-[10px] text-muted-foreground">
                        {path}
                      </span>
                      <span className="w-[42px]" />
                    </div>
                  )}
                  <Image
                    src={s.src}
                    alt={`${name}, ${page.name} page: ${s.title ?? `section ${i + 1}`}`}
                    width={s.w}
                    height={s.h}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="block h-auto w-full"
                  />
                  {(s.title || s.note) && (
                    <figcaption className="flex gap-4 border-t border-white/[0.06] p-5 sm:gap-6 sm:p-6">
                      <span className="font-mono text-xs leading-6 text-primary">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        {s.kind && s.kind !== s.title && (
                          <span className="mb-1 block text-[11px] tracking-[0.14em] text-muted-foreground uppercase">{s.kind}</span>
                        )}
                        {s.title && <span className="block font-semibold">{s.title}</span>}
                        {s.note && <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{s.note}</span>}
                      </span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>

          {/* Phone + page details, pinned while the desktop stack scrolls */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            {page.mobile && (
              <>
                <p className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Smartphone className="size-4" /> Mobile
                </p>
                <div className="mx-auto aspect-[390/844] w-[240px] rounded-[40px] bg-gradient-to-b from-[#3a3a3e] to-[#1b1b1e] p-[8px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.12)] lg:mx-0 lg:w-full">
                  <div className="relative h-full w-full overflow-hidden rounded-[33px] bg-black">
                    <Image src={page.mobile} alt={`${name}, ${page.name} page on a phone`} fill sizes="300px" className="object-cover object-top" />
                    <div className="pointer-events-none absolute top-2.5 left-1/2 h-[20px] w-[78px] -translate-x-1/2 rounded-full bg-black" />
                  </div>
                </div>
              </>
            )}
            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-card p-5">
              <p className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">Page {String(active + 1).padStart(2, "0")} of {String(pages.length).padStart(2, "0")}</p>
              <p className="mt-2 text-lg font-semibold">{page.name}</p>
              {page.shots.some((s) => s.title) && (
                <ol className="mt-4 space-y-1 border-t border-white/[0.06] pt-4">
                  {page.shots.map((s, i) => (
                    <li key={s.src}>
                      <a
                        href={`#${page.key}-section-${i + 1}`}
                        className="flex gap-3 rounded-lg py-1 text-sm text-foreground/75 transition-colors hover:text-foreground"
                      >
                        <span className="font-mono text-[11px] leading-5 text-primary">{String(i + 1).padStart(2, "0")}</span>
                        {s.title ?? `Section ${i + 1}`}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
              <a
                href={page.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-2 text-sm text-primary"
              >
                Open this page live <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </a>
              {active < pages.length - 1 && (
                <button
                  onClick={() => go(active + 1)}
                  className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-left text-sm transition-colors hover:border-primary/40"
                >
                  <span>
                    <span className="block text-[11px] text-muted-foreground">Next page</span>
                    {pages[active + 1].name}
                  </span>
                  <ArrowUpRight className="size-4 rotate-45" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
