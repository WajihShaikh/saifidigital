"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, CircleHelp, Compass, Layers, Sparkles, Star } from "lucide-react";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { BrandLogo, BrandTile, brandColor, platformBrand } from "@/components/brand/brand-logo";
import { services } from "@/content/services";
import { featuredProjects, INDUSTRIES, PLATFORMS, countBy, industrySlug, projects, type Platform } from "@/lib/projects";
import type { MegaKey } from "@/content/navigation";
import { cn } from "@/lib/utils";

const platformCounts = countBy((p) => p.platform);
const industryCounts = countBy((p) => p.industry);
const EASE = [0.22, 1, 0.36, 1] as const;

function MenuLink({ href, children, className, onHover }: { href: string; children: React.ReactNode; className?: string; onHover?: () => void }) {
  return (
    <NavigationMenuLink render={<Link href={href} />} className={className} onPointerEnter={onHover} onFocus={onHover}>
      {children}
    </NavigationMenuLink>
  );
}

function ColumnTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mb-3 px-3 text-[10.5px] font-medium tracking-[0.18em] text-muted-foreground uppercase", className)}>{children}</p>;
}

/** Thin strip at the bottom of every menu: proof on the left, the main action on the right. */
function MenuFooter({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] bg-white/[0.015] px-6 py-3.5 text-xs text-muted-foreground">
      <span className="flex items-center gap-2">
        <span className="flex items-center gap-0.5 text-primary">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-3 fill-current" />
          ))}
        </span>
        5.0 from 2,350+ reviews · Replies within 1 to 3 hours
      </span>
      {children ?? (
        <MenuLink href="/contact" className="gap-1.5 p-0 text-xs font-medium text-foreground hover:bg-transparent hover:text-primary">
          Start a project <ArrowRight className="size-3.5" />
        </MenuLink>
      )}
    </div>
  );
}

function ServicesMenu() {
  const quick = [
    { label: "Our process", desc: "Five steps, brief to launch", href: "/process", icon: Layers },
    { label: "Industries", desc: "Work by sector", href: "/industries", icon: Compass },
    { label: "FAQ", desc: "Prices, timelines, support", href: "/faq", icon: CircleHelp },
  ];
  return (
    <div className="w-[940px]">
      <div className="grid grid-cols-[1.55fr_1fr] gap-3 p-3">
        <div className="grid grid-cols-2 gap-2">
          {services.map((s) => {
            const brand = platformBrand(s.platforms[0])!;
            const count = projects.filter((p) => (s.platforms as string[]).includes(p.platform)).length;
            return (
              <MenuLink
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group/svc relative flex-col items-start gap-0 overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5 hover:border-white/[0.12] hover:bg-white/[0.035]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover/svc:opacity-40"
                  style={{ background: brandColor(brand) }}
                />
                <div className="flex w-full items-start justify-between">
                  <BrandTile name={brand} className="size-11 rounded-xl" logoClassName="size-5" />
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-500 group-hover/svc:rotate-45 group-hover/svc:text-foreground" />
                </div>
                <span className="mt-5 block text-[15px] font-semibold text-foreground">{s.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{s.short}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-foreground/70">
                  {count} case studies
                </span>
              </MenuLink>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          <MenuLink
            href="/packages"
            className="group/pk relative flex-col items-start gap-0 overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/[0.16] via-primary/[0.05] to-transparent p-5 hover:border-primary/60 hover:bg-primary/[0.08]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
              <Sparkles className="size-3" /> Packages
            </span>
            <span className="mt-4 block text-3xl font-semibold tracking-[-0.04em] text-foreground">
              From $130
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">Clear prices in US dollars and a written quote before any work starts.</span>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
              Compare packages <ArrowRight className="size-3.5 transition-transform group-hover/pk:translate-x-1" />
            </span>
          </MenuLink>
          {quick.map((q) => (
            <MenuLink key={q.href} href={q.href} className="group/q items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.04]">
              <span className="grid size-9 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-foreground/70 transition-colors group-hover/q:text-primary">
                <q.icon className="size-4" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-medium text-foreground">{q.label}</span>
                <span className="block text-xs text-muted-foreground">{q.desc}</span>
              </span>
              <ArrowRight className="size-3.5 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover/q:translate-x-0 group-hover/q:opacity-100" />
            </MenuLink>
          ))}
        </div>
      </div>
      <MenuFooter />
    </div>
  );
}

function WorkMenu() {
  const [platform, setPlatform] = useState<Platform | null>(null);
  const pool = platform ? projects.filter((p) => p.platform === platform) : projects;
  const preview = pool.slice(0, 3);
  const lead = preview[0];

  return (
    <div className="w-[980px]">
      <div className="grid grid-cols-[0.95fr_1fr_1.5fr] gap-2 p-3">
        <div className="py-2">
          <ColumnTitle>By platform</ColumnTitle>
          <MenuLink href="/work" onHover={() => setPlatform(null)} className="justify-between rounded-xl px-3 py-2.5 hover:bg-white/[0.04]">
            <span className="flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">All</span>
              All projects
            </span>
            <span className="font-mono text-xs text-muted-foreground">{projects.length}</span>
          </MenuLink>
          {PLATFORMS.map((p) => {
            const brand = platformBrand(p);
            return (
              <MenuLink
                key={p}
                href={`/work?platform=${p.toLowerCase()}`}
                onHover={() => setPlatform(p)}
                className={cn("justify-between rounded-xl px-3 py-2.5 hover:bg-white/[0.04]", platform === p && "bg-white/[0.05]")}
              >
                <span className="flex items-center gap-3">
                  <span className="grid size-7 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03]">
                    {brand && <BrandLogo name={brand} colored className="size-3.5" />}
                  </span>
                  {p}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{platformCounts[p] ?? 0}</span>
              </MenuLink>
            );
          })}
        </div>

        <div className="border-l border-white/[0.05] py-2 pl-2">
          <ColumnTitle>By industry</ColumnTitle>
          {INDUSTRIES.map((i) => (
            <MenuLink key={i} href={`/industries/${industrySlug(i)}`} className="group/ind justify-between rounded-xl px-3 py-2 hover:bg-white/[0.04]">
              <span className="transition-transform duration-300 group-hover/ind:translate-x-0.5">{i}</span>
              <span className="font-mono text-xs text-muted-foreground">{industryCounts[i] ?? 0}</span>
            </MenuLink>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <MenuLink
            href={`/case-studies/${lead.slug}`}
            className="group/spot relative block aspect-[1672/941] overflow-hidden rounded-2xl border border-white/[0.06] p-0 hover:bg-transparent"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={lead.slug}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute inset-0"
              >
                <Image src={lead.image} alt="" fill sizes="380px" className="object-cover transition-transform duration-700 group-hover/spot:scale-105" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] via-[#0f0f11]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
              <span>
                <span className="text-[10px] tracking-[0.16em] text-primary uppercase">{platform ? `Top ${platform} project` : "Spotlight"}</span>
                <span className="mt-0.5 block font-medium">{lead.name}</span>
              </span>
              <ArrowUpRight className="size-4 transition-transform group-hover/spot:rotate-45" />
            </div>
          </MenuLink>
          <div className="grid grid-cols-2 gap-2">
            {preview.slice(1, 3).map((p) => (
              <MenuLink key={p.slug} href={`/case-studies/${p.slug}`} className="group/mini relative block aspect-[1672/941] overflow-hidden rounded-xl border border-white/[0.06] p-0 hover:bg-transparent">
                <Image src={p.image} alt="" fill sizes="190px" className="object-cover transition-transform duration-700 group-hover/mini:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] to-transparent" />
                <span className="absolute bottom-2 left-3 text-xs font-medium">{p.name}</span>
              </MenuLink>
            ))}
          </div>
        </div>
      </div>
      <MenuFooter>
        <MenuLink href="/work" className="gap-1.5 p-0 text-xs font-medium text-foreground hover:bg-transparent hover:text-primary">
          Browse all {projects.length} projects <ArrowRight className="size-3.5" />
        </MenuLink>
      </MenuFooter>
    </div>
  );
}

function CaseStudiesMenu() {
  const top = featuredProjects.slice(0, 3);
  const more = projects.filter((p) => !top.includes(p)).slice(0, 6);
  return (
    <div className="w-[980px]">
      <div className="grid grid-cols-[2.3fr_1fr] gap-3 p-3">
        <div className="grid grid-cols-3 gap-2">
          {top.map((p, i) => {
            const brand = platformBrand(p.platform);
            return (
              <MenuLink
                key={p.slug}
                href={`/case-studies/${p.slug}`}
                className="group/cs flex-col items-stretch gap-0 overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.02] p-0 hover:border-white/[0.14] hover:bg-white/[0.03]"
              >
                <div className="relative aspect-[1672/941] overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="220px" className="object-cover transition-transform duration-700 group-hover/cs:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[10px] backdrop-blur">
                    {brand && <BrandLogo name={brand} colored className="size-3" />}
                    {p.platform}
                  </span>
                </div>
                <div className="p-4 pt-2">
                  <span className="font-mono text-[10px] text-primary">0{i + 1}</span>
                  <span className="mt-0.5 flex items-center justify-between font-medium">
                    {p.name}
                    <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover/cs:rotate-45 group-hover/cs:text-foreground" />
                  </span>
                  <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">{p.summary}</span>
                </div>
              </MenuLink>
            );
          })}
        </div>
        <div className="rounded-2xl border border-white/[0.05] bg-white/[0.015] py-3">
          <ColumnTitle>More case studies</ColumnTitle>
          {more.map((p) => (
            <MenuLink key={p.slug} href={`/case-studies/${p.slug}`} className="group/m items-center gap-3 rounded-xl px-3 py-1.5 hover:bg-white/[0.04]">
              <span className="relative size-9 shrink-0 overflow-hidden rounded-lg">
                <Image src={p.image} alt="" fill sizes="36px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{p.name}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{p.industry}</span>
              </span>
            </MenuLink>
          ))}
        </div>
      </div>
      <MenuFooter>
        <MenuLink href="/case-studies" className="gap-1.5 p-0 text-xs font-medium text-foreground hover:bg-transparent hover:text-primary">
          View all {projects.length} case studies <ArrowRight className="size-3.5" />
        </MenuLink>
      </MenuFooter>
    </div>
  );
}

export function MegaMenuContent({ kind }: { kind: MegaKey }) {
  if (kind === "services") return <ServicesMenu />;
  if (kind === "work") return <WorkMenu />;
  return <CaseStudiesMenu />;
}
