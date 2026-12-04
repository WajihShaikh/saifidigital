import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Package } from "@/content/packages";

export function PackageCard({ pkg, compact }: { pkg: Package; compact?: boolean }) {
  const shown = compact ? pkg.includes.slice(0, 4) : pkg.includes;
  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-500 sm:p-8",
        pkg.recommended
          ? "border-primary/60 bg-gradient-to-b from-primary/[0.12] to-card shadow-[0_30px_80px_-30px_rgba(245,184,0,0.35)]"
          : "border-white/[0.08] bg-card hover:border-white/20",
      )}
    >
      {pkg.recommended && (
        <span className="absolute top-6 right-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
          <Sparkles className="size-3" /> Recommended
        </span>
      )}
      <h3 className="pr-28 text-xl font-semibold tracking-tight">{pkg.name}</h3>
      <p className="mt-6 flex items-baseline gap-2">
        <span className={cn("font-semibold tracking-[-0.04em]", pkg.price === "Quoted" ? "text-3xl" : "text-5xl")}>{pkg.price}</span>
        {pkg.priceNote && <span className="text-sm text-muted-foreground">{pkg.priceNote}</span>}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{pkg.summary}</p>
      <ul className="mt-7 flex flex-1 flex-col gap-3 border-t border-white/[0.07] pt-7 text-sm">
        {shown.map((i) => (
          <li key={i} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            {i}
          </li>
        ))}
        {compact && pkg.includes.length > shown.length && (
          <li className="pl-6.5 text-muted-foreground">and {pkg.includes.length - shown.length} more</li>
        )}
      </ul>
      <span
        className={cn(
          "mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors",
          pkg.recommended ? "bg-primary text-primary-foreground" : "border border-white/15 group-hover:border-primary group-hover:text-primary",
        )}
      >
        View details <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
      </span>
    </Link>
  );
}
