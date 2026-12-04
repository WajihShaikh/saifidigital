export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: "services" },
  { label: "Our Work", href: "/work", mega: "work" },
  { label: "Case Studies", href: "/case-studies", mega: "case-studies" },
  { label: "Packages", href: "/packages" },
] as const;

export type MegaKey = "services" | "work" | "case-studies";
