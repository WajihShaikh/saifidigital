"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { INDUSTRIES, PLATFORMS, projects } from "@/lib/projects";
import { ProjectCard } from "./project-card";

const ALL = "all";

function FilterPills({
  id,
  options,
  value,
  onChange,
  counts,
}: {
  id: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  counts: Record<string, number>;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {[ALL, ...options].map((o) => {
        const active = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm transition-colors",
              active ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId={`pill-${id}`}
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {o === ALL ? "All" : o}
              <span className={cn("font-mono text-[10px]", active ? "text-primary-foreground/70" : "text-muted-foreground")}>
                {counts[o] ?? 0}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function WorkGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const platform = PLATFORMS.find((p) => p.toLowerCase() === params.get("platform")?.toLowerCase()) ?? ALL;
  const industry = INDUSTRIES.find((i) => i === params.get("industry")) ?? ALL;

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === ALL) next.delete(key);
    else next.set(key, key === "platform" ? value.toLowerCase() : value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) => (platform === ALL || p.platform === platform) && (industry === ALL || p.industry === industry),
      ),
    [platform, industry],
  );

  const platformCounts = useMemo(() => {
    const base = projects.filter((p) => industry === ALL || p.industry === industry);
    const c: Record<string, number> = { [ALL]: base.length };
    base.forEach((p) => (c[p.platform] = (c[p.platform] ?? 0) + 1));
    return c;
  }, [industry]);

  const industryCounts = useMemo(() => {
    const base = projects.filter((p) => platform === ALL || p.platform === platform);
    const c: Record<string, number> = { [ALL]: base.length };
    base.forEach((p) => (c[p.industry] = (c[p.industry] ?? 0) + 1));
    return c;
  }, [platform]);

  return (
    <LayoutGroup>
      <div className="sticky top-24 z-30 -mx-2 mb-12 rounded-2xl border border-white/[0.07] bg-[#0d0d0f]/80 p-3 backdrop-blur-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <FilterPills id="platform" options={[...PLATFORMS]} value={platform} onChange={(v) => setParam("platform", v)} counts={platformCounts} />
          <p className="px-3 text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filtered.length}</span> of {projects.length} websites
          </p>
        </div>
        <div className="mt-2 hidden border-t border-white/[0.06] pt-2 md:block">
          <FilterPills id="industry" options={[...INDUSTRIES]} value={industry} onChange={(v) => setParam("industry", v)} counts={industryCounts} />
        </div>
      </div>

      <motion.div layout className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.04 }}
            >
              <ProjectCard project={p} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-white/10 py-24 text-center text-muted-foreground">
          No projects match these filters yet.{" "}
          <button className="text-primary underline-offset-4 hover:underline" onClick={() => router.replace(pathname, { scroll: false })}>
            Clear filters
          </button>
        </div>
      )}
    </LayoutGroup>
  );
}
