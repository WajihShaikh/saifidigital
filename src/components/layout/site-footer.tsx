import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { featuredProjects } from "@/lib/projects";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Our Work", href: "/work" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Packages", href: "/packages" },
      { label: "Process", href: "/process" },
      { label: "Industries", href: "/industries" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  { title: "Case studies", links: featuredProjects.slice(0, 6).map((p) => ({ label: p.name, href: `/case-studies/${p.slug}` })) },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="container-x grid gap-14 py-20 lg:grid-cols-[1.4fr_2fr]">
        <div className="flex flex-col gap-6">
          <Logo className="h-11 w-[92px]" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{site.description}</p>
          <a href={`mailto:${site.email}`} className="w-fit text-lg font-medium underline-offset-4 hover:text-primary hover:underline">
            {site.email}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">{col.title}</p>
              <ul className="flex flex-col gap-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-foreground/80 transition-colors hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col gap-4 border-t border-border py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© 2019–2026 Saifi Digital. All rights reserved.</p>
        <div className="flex gap-6">
          <a href={site.socials.fiverr} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            Fiverr
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            LinkedIn
          </a>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none -mb-[3vw] text-center text-[18vw] leading-[0.8] font-semibold tracking-[-0.06em] text-white/[0.03] select-none"
      >
        saifi digital
      </div>
    </footer>
  );
}
