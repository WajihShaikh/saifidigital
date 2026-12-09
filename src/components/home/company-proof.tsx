import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaLink } from "@/components/shared/cta-link";
import { audiences, partnerships, regions } from "@/content/site";

/**
 * The company behind the work: the two agencies that put their own name on our builds,
 * who we build for and where our clients are.
 */
export function CompanyProof() {
  return (
    <section className="relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-surface" />
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Trusted by agencies"
            title={["The team behind", { em: "two agencies." }]}
            description="An agency in Germany and an agency in the US hand us their own clients and put their name on our work. That only lasts when the work holds up, year after year."
          />
          <Reveal delay={0.1} className="mt-10">
            <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">Who we build for</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <li key={a} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-foreground/80">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="mt-9">
            <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">Where our clients are</p>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {regions.map((r) => (
                <li key={r} className="flex items-center gap-3 border-b border-white/[0.07] py-3 text-sm text-foreground/85">
                  <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <CtaLink href="/about">More about the company</CtaLink>
          </Reveal>
        </div>

        <Stagger className="flex flex-col gap-4">
          {partnerships.map((p) => (
            <StaggerItem
              key={p.name}
              className="group relative overflow-hidden rounded-[28px] border border-white/[0.07] bg-background p-7 transition-colors duration-500 hover:border-primary/40 sm:p-10"
            >
              <div aria-hidden className="absolute -top-24 -right-24 size-64 rounded-full bg-primary/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 sm:opacity-60" />
              <div className="relative flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary font-mono text-lg font-semibold text-primary-foreground">
                  {p.code}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.region}</p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-xs text-foreground/75 sm:inline">White label partner</span>
              </div>
              <p className="relative mt-6 leading-relaxed text-muted-foreground">{p.body}</p>
              <dl className="relative mt-8 grid gap-4 border-t border-white/[0.07] pt-6" style={{ gridTemplateColumns: `repeat(${p.figures.length}, minmax(0, 1fr))` }}>
                {p.figures.map((f) => (
                  <div key={f.label} className="flex min-w-0 flex-col-reverse justify-end">
                    <dt className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">{f.label}</dt>
                    <dd className="text-2xl font-semibold tracking-tight text-primary sm:text-4xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
