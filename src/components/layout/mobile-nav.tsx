"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaLink } from "@/components/shared/cta-link";
import { mainNav } from "@/content/navigation";
import { services } from "@/content/services";
import { featuredProjects, PLATFORMS } from "@/lib/projects";
import { site } from "@/content/site";

const subLinks: Record<string, { label: string; href: string }[]> = {
  services: [
    { label: "All services", href: "/services" },
    ...services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    { label: "Our process", href: "/process" },
    { label: "Industries", href: "/industries" },
    { label: "FAQ", href: "/faq" },
  ],
  work: [{ label: "All projects", href: "/work" }, ...PLATFORMS.map((p) => ({ label: p, href: `/work?platform=${p.toLowerCase()}` }))],
  "case-studies": [
    { label: "All case studies", href: "/case-studies" },
    ...featuredProjects.map((p) => ({ label: p.name, href: `/case-studies/${p.slug}` })),
  ],
};

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="grid size-10 place-items-center rounded-full border border-white/10 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-4" />
      </SheetTrigger>
      <SheetContent side="right" className="border-white/10 bg-[#0d0d0f] p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="flex h-full flex-col overflow-y-auto px-6 pt-16 pb-8">
          <Accordion className="flex flex-col">
            {mainNav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i + 0.1, duration: 0.5 }}
                className="border-b border-white/[0.07]"
              >
                {"mega" in item ? (
                  <AccordionItem value={item.href} className="border-0">
                    <AccordionTrigger className="py-4 text-2xl font-semibold tracking-tight hover:no-underline">
                      {item.label}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="flex flex-col gap-1 pb-3">
                        {subLinks[item.mega].map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className="block py-1.5 text-muted-foreground hover:text-foreground">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ) : (
                  <Link href={item.href} className="block py-4 text-2xl font-semibold tracking-tight">
                    {item.label}
                  </Link>
                )}
              </motion.div>
            ))}
          </Accordion>
          <div className="mt-auto flex flex-col gap-3 pt-10">
            <CtaLink href="/contact" size="lg" className="justify-center">
              Start a project
            </CtaLink>
            <a href={`mailto:${site.email}`} className="text-center text-sm text-muted-foreground">
              {site.email}
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
