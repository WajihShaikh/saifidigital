import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, Layers, Monitor, Quote, Smartphone, Target } from "lucide-react";
import { BrandTile, brandColor, platformBrand } from "@/components/brand/brand-logo";
import { SectionNav } from "@/components/case-studies/section-nav";
import { TourScroller } from "@/components/case-studies/tour-scroller";
import { SplitText } from "@/components/motion/split-text";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaLink } from "@/components/shared/cta-link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Eyebrow, SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { BrowserFrame } from "@/components/projects/browser-frame";
import { PhoneFrame, ScrollingBrowser } from "@/components/projects/devices";
import { CaseStudyShowcase, ScreenshotPan } from "@/components/case-studies/showcase";
import { getAdjacentProjects, getProject, getRelatedProjects, projectHost, projects } from "@/lib/projects";
import { getCaseStudy, getMedia, getSitePages } from "@/lib/case-studies";
import { PageGallery } from "@/components/case-studies/page-gallery";
import { services } from "@/content/services";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const cs = getCaseStudy(p);
  return {
    title: `${p.name}: ${cs.headline}`,
    description: cs.intro,
    openGraph: { images: [p.image] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = getCaseStudy(project);
  const media = getMedia(slug);
  const sitePages = getSitePages(slug);
  // Prefer the full-height home page phone capture from the page tour; it matches the frame exactly.
  const heroPhone = sitePages[0]?.mobile ?? media.mobile;
  // The tour walks through every section of the live home page, each a full screenshot with its own title
  // and note. The older fixed-size tour captures are only used for a site with no page capture.
  const homeShots = sitePages[0]?.shots ?? [];
  const tour = homeShots.length
    ? { steps: homeShots.map((sh, i) => ({ title: sh.title ?? `Section ${i + 1}`, body: sh.note ?? "", kind: sh.kind })), shots: homeShots.map(({ src, w, h }) => ({ src, w, h })) }
    : media.tour?.length
      ? { steps: cs.tour, shots: media.tour.map((src) => ({ src, w: 1280, h: 720 })) }
      : { steps: cs.tour, shots: undefined };
  const firstShot = sitePages[0]?.shots[0];
  const heroShot = firstShot?.src ?? media.tour?.[0];
  const heroSize = firstShot ? { w: firstShot.w, h: firstShot.h } : media.tour?.[0] ? { w: 1280, h: 720 } : undefined;
  const { next } = getAdjacentProjects(slug);
  const related = getRelatedProjects(project);
  const service = services.find((s) => s.platforms.includes(project.platform));
  const host = projectHost(project);

  const brand = platformBrand(project.platform);
  const live = cs.status === "Live";
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "Challenge" },
    { id: "approach", label: "Approach" },
    { id: "tour", label: "Tour" },
    ...(sitePages.length ? [{ id: "pages", label: "Pages" }] : media.desktopFull || media.mobileFull || media.mobile ? [{ id: "screens", label: "Screens" }] : []),
    { id: "built", label: "Built" },
    { id: "result", label: "Result" },
  ];
  const glance = [
    { label: "Sector", value: cs.sector },
    { label: "Market", value: cs.market },
    { label: "Platform", value: project.platformDetail },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
  ];

  return (
    <article>
      <SectionNav items={sections} />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden pt-36 sm:pt-44">
        <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 -z-10 h-[800px]" />
        <div
          aria-hidden
          className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/15 blur-[150px]"
        />
        <div className="container-x">
          <Reveal y={10}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="size-3.5" />
              <Link href="/case-studies" className="hover:text-foreground">Case studies</Link>
              <ChevronRight className="size-3.5" />
              <span className="text-foreground">{project.name}</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:items-end">
            <div>
              <Reveal y={10} delay={0.05}>
                <Eyebrow>Case study · {project.industry}</Eyebrow>
              </Reveal>
              <h1 className="mt-6">
                <SplitText
                  as="span"
                  immediate
                  delay={0.1}
                  segments={[`${project.name}`]}
                  className="block text-5xl leading-[0.95] font-semibold tracking-[-0.05em] sm:text-7xl lg:text-[5.5rem]"
                />
                <SplitText
                  as="span"
                  immediate
                  delay={0.3}
                  segments={[{ em: cs.headline }]}
                  className="mt-3 block text-3xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-[2.75rem]"
                />
              </h1>
              <Reveal delay={0.45}>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{cs.intro}</p>
              </Reveal>
              <Reveal delay={0.55} className="mt-10 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <CtaLink href={project.liveUrl} external size="lg">
                    Visit the live site
                  </CtaLink>
                )}
                <CtaLink href="/contact" variant="outline" size="lg">
                  Start a similar project
                </CtaLink>
              </Reveal>
            </div>

            <Reveal delay={0.4}>
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#121214]/80 backdrop-blur">
                <div aria-hidden className="absolute -top-20 -right-20 size-56 rounded-full blur-3xl" style={{ background: brand ? `${brandColor(brand)}30` : "transparent" }} />
                <div className="relative flex items-center gap-4 border-b border-white/[0.06] p-6">
                  {brand && <BrandTile name={brand} className="size-14" />}
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">Built on</p>
                    <p className="mt-0.5 truncate text-lg font-semibold">{project.platform}</p>
                  </div>
                  <span className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${live ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-white/10 text-muted-foreground"}`}>
                    {live && (
                      <span className="relative flex size-1.5">
                        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" />
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                      </span>
                    )}
                    {live ? "Live" : "Delivered"}
                  </span>
                </div>
                <dl className="relative grid grid-cols-2 gap-px bg-white/[0.06]">
                  {glance.map((g) => (
                    <div key={g.label} className="bg-[#121214] p-5">
                      <dt className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">{g.label}</dt>
                      <dd className="mt-1.5 text-sm leading-snug">{g.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="relative border-t border-white/[0.06] p-5">
                  <p className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">Services</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.services.map((sv) => (
                      <span key={sv} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs">{sv}</span>
                    ))}
                  </div>
                </div>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-between border-t border-white/[0.06] px-5 py-4 text-sm transition-colors hover:bg-white/[0.03]">
                    <span className="font-mono text-xs text-muted-foreground">{host}</span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          <div className="mt-16 sm:mt-20">
            <CaseStudyShowcase project={project} />
          </div>
        </div>
      </section>

      {/* ───────── Highlights ───────── */}
      <section className="container-x pt-16">
        <Stagger className="grid gap-4 sm:grid-cols-3">
          {cs.highlights.map((h, i) => (
            <StaggerItem
              key={h.label}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-7 transition-colors duration-500 hover:border-primary/40 sm:p-8"
            >
              <div aria-hidden className="absolute -top-16 -right-16 size-40 rounded-full bg-primary/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 sm:opacity-60" />
              <div className="relative flex items-center justify-between text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                <span>Key figure</span>
                <span className="font-mono text-primary/80">0{i + 1}</span>
              </div>
              <p
                className={`relative mt-5 truncate sm:mt-8 font-semibold tracking-[-0.045em] text-primary ${h.value.length > 6 ? "text-4xl sm:text-[2.6rem] lg:text-5xl" : "text-6xl lg:text-7xl"}`}
              >
                {h.value}
              </p>
              <p className="relative mt-4 max-w-[32ch] text-base leading-relaxed text-foreground/70">{h.label}</p>
              <span aria-hidden className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-700 group-hover:scale-x-100" />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ───────── Overview ───────── */}
      <section id="overview" className="container-x scroll-mt-24 pt-28 sm:pt-36">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="01 · Overview" title={["The", { em: "client." }]} />
            <Reveal delay={0.05}>
              <p className="mt-10 text-xl leading-[1.35] font-medium tracking-[-0.02em] text-balance sm:text-[1.9rem] sm:leading-[1.3]">{cs.overview[0]}</p>
            </Reveal>
            {cs.overview.slice(1).map((para, i) => (
              <Reveal key={i} delay={0.12}>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{para}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-3 divide-x divide-white/[0.07] rounded-2xl border border-white/[0.07] bg-card">
                {[
                  { label: "Deliverables", value: String(cs.built.length) },
                  { label: "Key sections", value: String(tour.steps.length) },
                  { label: "Services", value: String(project.services.length) },
                ].map((f) => (
                  <div key={f.label} className="p-5">
                    <dd className="text-3xl font-semibold tracking-tight">{f.value}</dd>
                    <dt className="mt-1 text-xs text-muted-foreground">{f.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:sticky lg:top-28 lg:self-start lg:pt-24">
            <div className="relative pb-10 lg:pb-16">
              <div aria-hidden className="absolute inset-10 rounded-full bg-primary/15 blur-[90px]" />
              {heroShot ? (
                <BrowserFrame src={heroShot} size={heroSize} alt={`${project.name} home page`} url={host} className="relative" />
              ) : (
                <div className="relative aspect-[1672/941] overflow-hidden rounded-3xl border border-white/10 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]">
                  <Image src={project.image} alt={`${project.name} on desktop and mobile`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
              )}
              {heroPhone && heroShot && (
                <div className="absolute -bottom-2 -left-4 hidden sm:block lg:-left-10">
                  <PhoneFrame src={heroPhone} alt={`${project.name} on a phone`} className="w-[150px] rounded-[30px] p-[6px] [&>div]:rounded-[25px]" />
                </div>
              )}
              <div className="absolute right-4 -bottom-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#141416]/90 px-4 py-3 shadow-2xl backdrop-blur lg:-right-6">
                {brand && <BrandTile name={brand} className="size-10 rounded-xl" logoClassName="size-5" />}
                <div>
                  <p className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">{live ? "Live on" : "Built on"}</p>
                  <p className="text-sm font-semibold">{project.platformDetail}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Challenge ───────── */}
      <section id="challenge" className="container-x scroll-mt-24 py-28 sm:py-36">
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#0e0e10] p-5 sm:p-12 lg:p-16">
          <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 opacity-60" />
          <div aria-hidden className="absolute -top-40 left-1/3 h-80 w-[600px] rounded-full bg-primary/10 blur-[120px]" />

          <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading eyebrow="02 · The challenge" title={["What they", { em: "needed." }]} />
            <Reveal delay={0.1}>
              <figure className="relative">
                <Quote aria-hidden className="size-10 text-primary" strokeWidth={1.5} />
                <blockquote className="mt-5 font-serif text-2xl leading-[1.3] text-foreground italic sm:text-[2rem]">{project.brief[0]}</blockquote>
                {project.brief[1] && <p className="mt-5 max-w-2xl leading-relaxed text-foreground/70">{project.brief[1]}</p>}
                <figcaption className="mt-6 flex items-center gap-3 text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  <span className="h-px w-8 bg-primary" /> From the original brief
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <Stagger className="relative mt-14 grid gap-4 md:grid-cols-2">
            {cs.challenge.map((para, i) => {
              const Icon = i === 0 ? Target : Layers;
              return (
                <StaggerItem key={i} className="rounded-3xl border border-white/[0.07] bg-[#141416]/80 p-6 backdrop-blur sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <p className="text-sm font-semibold">{i === 0 ? "The core problem" : "What made it harder"}</p>
                  </div>
                  <p className="mt-5 text-[17px] leading-relaxed text-foreground/80">{para}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ───────── Visual break ───────── */}
      <section className="container-x">
        <ScreenshotPan src={project.image} caption={`${project.name} · ${project.platformDetail}`} />
      </section>

      {/* ───────── Approach ───────── */}
      <section id="approach" className="container-x scroll-mt-24 py-28 sm:py-36">
        <SectionHeading eyebrow="03 · The approach" title={["How we", { em: "solved it." }]} className="mb-14" />
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {cs.approach.map((a, i) => {
            const n = cs.approach.length;
            const span = n === 4 ? "lg:col-span-3" : n === 5 ? (i < 2 ? "lg:col-span-3" : "lg:col-span-2") : "lg:col-span-2";
            return (
              <StaggerItem
                key={a.title}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-card p-8 transition-colors duration-500 hover:border-primary/40 ${span} ${n % 2 === 1 && i === n - 1 ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <div aria-hidden className="absolute -right-16 -bottom-16 size-48 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl bg-primary font-mono text-sm font-semibold text-primary-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 translate-x-3 bg-gradient-to-r from-white/15 to-transparent" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{a.body}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* ───────── Tour ───────── */}
      <section id="tour" className="relative scroll-mt-24 py-24 sm:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-surface" />
        <div className="container-x">
          <SectionHeading
            eyebrow="04 · Inside the site"
            title={["A tour of", { em: "what we built." }]}
            description={tour.shots ? "Real screenshots of the live site, section by section." : "The key sections of the design, one at a time."}
          />
          <div className="mt-12 lg:mt-0">
            <TourScroller steps={tour.steps} shots={tour.shots} mockup={project.image} host={host} name={project.name} />
          </div>
        </div>
      </section>

      {/* ───────── Page by page ───────── */}
      {sitePages.length > 0 && (
        <section id="pages" className="container-x scroll-mt-24 py-24 sm:py-32">
          <SectionHeading
            eyebrow="05 · Page by page"
            title={[sitePages.length === 1 ? "One page," : `${sitePages.length} pages,`, { em: "section by section." }]}
            description={
              sitePages.length === 1
                ? `Real screenshots of the live ${project.name} site: what we built on the page, and the same page on a phone.`
                : `Real screenshots of the live ${project.name} site. Pick a page to see its key sections, what we built in each one, and the same page on a phone.`
            }
            className="mb-12"
          />
          <PageGallery pages={sitePages} name={project.name} host={host} />
        </section>
      )}

      {/* ───────── Every screen ───────── */}
      {sitePages.length === 0 && (media.desktopFull || media.mobileFull || media.mobile) && (
        <section id="screens" className="container-x scroll-mt-24 py-24 sm:py-32">
          <SectionHeading
            eyebrow="05 · Live on every screen"
            title={["Desktop and", { em: "mobile." }]}
            description="Real screenshots of the live site. Hover to pause, scroll to explore."
            className="mb-16"
          />
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.07] bg-[#0e0e10] px-5 pt-12 pb-0 sm:px-12 sm:pt-16">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(245,184,0,0.18),transparent)]" />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-4 flex items-center gap-2 text-xs text-muted-foreground"><Monitor className="size-4" /> Desktop</p>
                {media.desktopFull ? (
                  <ScrollingBrowser src={media.desktopFull} alt={`${project.name} full home page on desktop`} url={host} className="rounded-b-none border-b-0" />
                ) : (
                  <BrowserFrame src={project.image} alt={`${project.name} on desktop`} url={host} className="rounded-b-none border-b-0" />
                )}
              </div>
              <div className="flex flex-col items-center pb-12">
                <p className="mb-4 flex items-center gap-2 text-xs text-muted-foreground"><Smartphone className="size-4" /> Mobile</p>
                <PhoneFrame
                  src={(media.mobileFull ?? media.mobile)!}
                  scroll={!!media.mobileFull}
                  alt={`${project.name} home page on a phone`}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ───────── What we built ───────── */}
      <section id="built" className="container-x scroll-mt-24 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="06 · Deliverables" title={["What we", { em: "built." }]} />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
                {cs.built.length} things shipped on {project.platform}, tested on phones and desktops before launch.
              </p>
            </Reveal>
          </div>
          <Stagger className="grid gap-3 sm:grid-cols-2" stagger={0.05}>
            {cs.built.map((b, i) => (
              <StaggerItem key={b} className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-card p-5 transition-colors hover:border-primary/40">
                <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-[15px] leading-snug">{b}</span>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ───────── Result ───────── */}
      <section id="result" className="container-x scroll-mt-24 pb-24 sm:pb-32">
        <div className="relative overflow-hidden rounded-[32px] bg-primary p-8 text-primary-foreground sm:p-16 lg:p-20">
          <div aria-hidden className="absolute -right-20 -bottom-40 size-[420px] rounded-full border-[60px] border-black/10" />
          <div aria-hidden className="absolute -top-24 right-40 size-[220px] rounded-full border-[30px] border-black/5" />
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.18em] uppercase opacity-70">07 · Outcome</span>
          </Reveal>
          <SplitText segments={["The result."]} className="mt-4 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl" />
          <div className="relative mt-10 grid gap-8 lg:grid-cols-2">
            {cs.result.map((r, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className={i === 0 ? "text-xl leading-snug font-medium sm:text-2xl" : "text-lg leading-relaxed opacity-80"}>{r}</p>
              </Reveal>
            ))}
          </div>
          {project.liveUrl && (
            <Reveal delay={0.3} className="relative mt-12">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary-foreground px-6 text-sm font-medium text-primary transition-transform hover:scale-[1.03]"
              >
                See it live at {host} <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          )}
        </div>
      </section>

      <div id="case-end" />

      {/* ───────── Service behind it ───────── */}
      {service && (
        <section className="container-x pb-24">
          <Link
            href={`/services/${service.slug}`}
            className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-white/[0.07] bg-card p-8 transition-colors hover:border-primary/30 sm:flex-row sm:items-center sm:p-10"
          >
            {brand && (
              <div aria-hidden className="absolute -left-20 -top-20 size-64 rounded-full opacity-30 blur-3xl transition-opacity duration-700 group-hover:opacity-60" style={{ background: brandColor(brand) }} />
            )}
            <div className="relative flex items-center gap-6">
              {brand && <BrandTile name={brand} className="hidden size-16 rounded-2xl sm:grid" logoClassName="size-8" />}
              <div>
                <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">The service behind this project</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">{service.title}</p>
                <p className="mt-1 max-w-xl text-muted-foreground">{service.short}</p>
              </div>
            </div>
            <span className="relative grid size-14 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        </section>
      )}

      {/* ───────── Related ───────── */}
      {related.length > 0 && (
        <section className="container-x pb-24">
          <SectionHeading eyebrow="More work" title={["Projects like", { em: "this one." }]} className="mb-12" />
          <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <StaggerItem key={p.slug}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* ───────── Next ───────── */}
      <section className="border-t border-border">
        <Link href={`/case-studies/${next.slug}`} className="group container-x grid items-center gap-10 py-20 lg:grid-cols-2">
          <div>
            <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">Next case study</p>
            <p className="mt-4 text-5xl font-semibold tracking-[-0.045em] transition-colors duration-500 group-hover:text-primary sm:text-7xl">
              {next.name}
            </p>
            <p className="mt-3 text-muted-foreground">{next.summary}</p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={next.image}
              alt={`${next.name} website`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top grayscale transition-all duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>
        </Link>
        <div className="container-x pb-10">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> All case studies
          </Link>
        </div>
      </section>

      <CtaBanner
        title={["Want a website", { em: "like this one?" }]}
        description="Tell us about your business and what the website needs to do. We reply within 1 to 3 hours with next steps."
      />
    </article>
  );
}
