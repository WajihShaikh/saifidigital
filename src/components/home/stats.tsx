import { Counter } from "@/components/motion/counter";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { stats } from "@/content/site";

export function Stats() {
  return (
    <section className="container-x py-24 sm:py-32">
      <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="group relative bg-background p-5 sm:p-10">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(400px_circle_at_50%_120%,rgba(245,184,0,0.12),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
            <Counter
              value={s.value}
              decimals={"decimals" in s ? s.decimals : 0}
              suffix={"suffix" in s ? s.suffix : ""}
              className="block text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-6xl"
            />
            <p className="mt-3 max-w-[18ch] text-sm text-muted-foreground">{s.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
