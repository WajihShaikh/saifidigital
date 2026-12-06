import { Clock3, FileText, KeyRound, LifeBuoy, MessageCircleHeart, RefreshCcw } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { promises } from "@/content/site";
import { cn } from "@/lib/utils";

const icons = [KeyRound, FileText, Clock3, RefreshCcw, LifeBuoy, MessageCircleHeart];

/**
 * The promises every client gets. Each leads with the figure behind it; the first is set in
 * the brand colour. On phones the cards become compact rows so the list stays short.
 */
export function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-surface" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Why clients choose us"
          title={["Six promises,", { em: "on every project." }]}
          description="The same terms whether you hire us here or through Fiverr, and whether the project is $200 or $3,000."
          className="mb-14"
        />
        <Stagger className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {promises.map((p, i) => {
            const Icon = icons[i % icons.length];
            const lead = i === 0;
            return (
              <StaggerItem
                key={p.title}
                className={cn(
                  "group relative flex gap-5 overflow-hidden rounded-3xl border p-5 transition-colors duration-500 sm:block sm:p-8",
                  lead ? "border-primary bg-primary text-primary-foreground" : "border-white/[0.07] bg-background hover:border-primary/40",
                )}
              >
                {!lead && (
                  <div aria-hidden className="absolute -right-12 -bottom-12 size-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
                )}
                <div className="relative w-[6.5rem] shrink-0 sm:flex sm:w-auto sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <p className={cn("text-xl font-semibold tracking-[-0.04em] sm:text-5xl", !lead && "text-primary")}>{p.stat}</p>
                    <p className={cn("mt-1 text-xs leading-snug sm:mt-2 sm:text-sm", lead ? "text-primary-foreground/70" : "text-muted-foreground")}>{p.statLabel}</p>
                  </div>
                  <span
                    className={cn(
                      "hidden size-11 shrink-0 place-items-center rounded-2xl transition-colors duration-500 sm:grid",
                      lead ? "bg-primary-foreground/10" : "bg-primary/12 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                </div>
                <div className={cn("relative min-w-0 sm:mt-8 sm:border-t sm:pt-6", lead ? "sm:border-primary-foreground/15" : "sm:border-white/[0.07]")}>
                  <h3 className="text-base font-semibold tracking-tight sm:text-xl">{p.title}</h3>
                  <p className={cn("mt-1.5 text-sm leading-relaxed sm:mt-2 sm:text-base", lead ? "text-primary-foreground/75" : "text-muted-foreground")}>{p.body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
