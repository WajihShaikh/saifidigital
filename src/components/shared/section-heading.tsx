import { cn } from "@/lib/utils";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import type { ReactNode } from "react";

type Segment = string | { em: string };

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase",
        className,
      )}
    >
      <span className="size-1.5 rounded-[2px] bg-primary" />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: Segment[];
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className, action }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        action && "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("flex max-w-3xl flex-col gap-5", align === "center" && "items-center")}>
        {eyebrow && (
          <Reveal y={12}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <SplitText
          segments={title}
          className="text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl"
        />
        {description && (
          <Reveal delay={0.15}>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
          </Reveal>
        )}
      </div>
      {action && <Reveal delay={0.2}>{action}</Reveal>}
    </div>
  );
}
