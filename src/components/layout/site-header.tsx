"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Logo } from "@/components/shared/logo";
import { CtaLink } from "@/components/shared/cta-link";
import { mainNav } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { MegaMenuContent } from "./mega-menu";
import { MobileNav } from "./mobile-nav";

const triggerClass =
  "h-9 rounded-full bg-transparent px-4 text-[13px] font-medium text-foreground/75 hover:bg-white/[0.06] hover:text-foreground focus:bg-white/[0.06] data-popup-open:bg-white/[0.06] data-popup-open:text-foreground data-open:bg-white/[0.06]";

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      animate={{ y: hidden ? "-120%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-2xl border px-3 pl-5 transition-[background,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-white/[0.08] bg-[#0d0d0f]/75 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <Logo />

        <NavigationMenu align="center" className="hidden lg:flex">
          <NavigationMenuList className="gap-0.5">
            {mainNav.map((item) =>
              "mega" in item ? (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuTrigger className={cn(triggerClass, isActive(item.href) && "text-foreground")}>
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <MegaMenuContent kind={item.mega} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    render={<Link href={item.href} />}
                    className={cn(triggerClass, "inline-flex items-center", isActive(item.href) && "text-foreground")}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden px-3 text-[13px] font-medium text-foreground/75 transition-colors hover:text-foreground md:inline"
          >
            Contact
          </Link>
          <CtaLink href="/contact" className="hidden h-10 sm:inline-flex">
            Start a project
          </CtaLink>
          <MobileNav />
        </div>
      </motion.div>
    </motion.header>
  );
}
