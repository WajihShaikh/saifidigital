import { Clock3, FileText, KeyRound, LifeBuoy, MessageCircleHeart, RefreshCcw } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { promises } from "@/content/site";

const icons = [KeyRound, FileText, Clock3, RefreshCcw, LifeBuoy, MessageCircleHeart];

/** The promises every client gets, as a six-card grid. */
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
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem
                key={p.title}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-background p-7 transition-colors duration-500 hover:border-primary/40 sm:p-8"
              >
                <div aria-hidden className="absolute -right-12 -bottom-12 size-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
                <span className="grid size-12 place-items-center rounded-2xl bg-primary/12 text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
