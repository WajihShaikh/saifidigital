import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type CtaLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "outline" | "ghost";
  size?: "md" | "lg";
  icon?: boolean;
  external?: boolean;
};

/** Pill-shaped link button with a sliding arrow. Server-safe. */
export function CtaLink({
  variant = "primary",
  size = "md",
  icon = true,
  external,
  className,
  children,
  ...props
}: CtaLinkProps) {
  return (
    <Link
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group/cta relative inline-flex items-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition-[background,color,border,transform] duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]",
        size === "md" ? "h-11 px-5 text-sm" : "h-14 px-7 text-base",
        variant === "primary" && "bg-primary text-primary-foreground hover:bg-[#ffc824]",
        variant === "outline" && "border border-white/15 text-foreground hover:border-white/40 hover:bg-white/5",
        variant === "ghost" && "text-foreground hover:text-primary",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <span className="relative grid size-4 place-items-center overflow-hidden">
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/cta:translate-x-4 group-hover/cta:-translate-y-4" />
          <ArrowUpRight className="absolute size-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0" />
        </span>
      )}
    </Link>
  );
}
