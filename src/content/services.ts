import type { Platform } from "@/lib/projects";

export type Service = {
  slug: string;
  title: string;
  short: string;
  headline: string;
  description: string;
  platforms: Platform[];
  highlight: { value: string; label: string };
  deliverables: string[];
  outcomes: { title: string; body: string }[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "shopify",
    title: "Shopify stores",
    short: "Custom stores, themes and migrations built to sell.",
    headline: "Online stores engineered to convert.",
    description:
      "3,000+ stores for our German agency partner, plus hundreds more for direct clients. We design and build Shopify stores that make the product the hero and the checkout effortless.",
    platforms: ["Shopify"],
    highlight: { value: "3,000+", label: "Shopify stores shipped" },
    deliverables: [
      "Custom theme design and development",
      "Product, collection and landing templates",
      "Store migrations from WooCommerce, Wix and Squarespace",
      "Apps, subscriptions and bundles setup",
      "Multi-language and multi-currency stores",
      "Speed and conversion optimisation",
    ],
    outcomes: [
      { title: "Product-first pages", body: "Galleries, reviews and specs arranged in the order buyers ask questions." },
      { title: "Frictionless checkout", body: "Fewer steps between add to cart and paid, on every device." },
      { title: "Run it yourself", body: "Sections your team can edit without calling a developer." },
    ],
    faq: [
      { q: "Can you migrate my existing store?", a: "Yes. Products, customers, orders and redirects move with you so you keep your rankings." },
      { q: "Do you build custom themes or use templates?", a: "Both. We start from a performant base and customise it until it is unmistakably your brand." },
    ],
  },
  {
    slug: "wordpress",
    title: "WordPress & WooCommerce",
    short: "Elementor and WooCommerce builds owners can edit.",
    headline: "WordPress sites your team can actually run.",
    description:
      "200+ Elementor and WooCommerce builds for e-commerce, healthcare and service businesses. Structured so owners edit every page, price and package themselves.",
    platforms: ["WordPress"],
    highlight: { value: "200+", label: "WordPress builds" },
    deliverables: [
      "Elementor design and development",
      "WooCommerce stores and booking flows",
      "Quote forms, CRM and email integrations",
      "Multilingual content and SEO setup",
      "Speed, security and hosting hardening",
      "Capability and service page systems",
    ],
    outcomes: [
      { title: "Built for leads", body: "Every page ends at a booking, a call or a quote form." },
      { title: "Editable by you", body: "Global styles and reusable blocks keep changes safe and fast." },
      { title: "Fast and secure", body: "Lean plugins, caching and sensible hosting from day one." },
    ],
    faq: [
      { q: "Will I be able to edit the site?", a: "Yes. We build with Elementor and hand over a short training so you can change text, prices and images." },
      { q: "Do you handle hosting?", a: "We set up and harden hosting, or deploy to the host you already use." },
    ],
  },
  {
    slug: "squarespace",
    title: "Squarespace",
    short: "Platinum Partner design, redesign and migrations.",
    headline: "Squarespace, done to Platinum standard.",
    description:
      "3,000+ sites as a Platinum Squarespace Partner. Design, redesign and migrations for coaches, clinics, law firms and local businesses, delivered to launch.",
    platforms: ["Squarespace"],
    highlight: { value: "Platinum", label: "Squarespace Partner" },
    deliverables: [
      "Custom Squarespace design",
      "Redesigns of tired, slow sites",
      "Migrations from Wix, WordPress and GoDaddy",
      "Scheduling, memberships and commerce",
      "Custom code and CSS beyond templates",
      "Lead magnets and email capture",
    ],
    outcomes: [
      { title: "Premium, not templated", body: "Custom layouts and type that do not look like every other Squarespace site." },
      { title: "Clear funnels", body: "Separate paths for each audience so every visitor knows the next step." },
      { title: "Low maintenance", body: "Hosting, security and updates handled by the platform." },
    ],
    faq: [
      { q: "Is Squarespace right for my business?", a: "For service businesses that want a beautiful site they can edit easily, it is usually the best value." },
      { q: "How long does a build take?", a: "Most Squarespace sites launch in two to four weeks from the signed brief." },
    ],
  },
  {
    slug: "webflow-custom",
    title: "Webflow & custom code",
    short: "Webflow builds, Wix redesigns and hand-coded web apps.",
    headline: "When a template will not do.",
    description:
      "Webflow builds, Wix redesigns, and hand-coded sites and web applications. For brands that need motion, CMS-driven content or functionality off-the-shelf platforms cannot handle.",
    platforms: ["Webflow", "Custom"],
    highlight: { value: "Custom", label: "Webflow, Next.js, React" },
    deliverables: [
      "Webflow design, CMS and interactions",
      "Next.js and React web applications",
      "Headless commerce and CMS setups",
      "Dashboards, portals and internal tools",
      "API, CRM and payment integrations",
      "Wix redesigns and rebuilds",
    ],
    outcomes: [
      { title: "Motion that sells", body: "Interactions that guide attention instead of distracting from it." },
      { title: "Scales with you", body: "CMS collections and components built for the next hundred pages." },
      { title: "Any integration", body: "If it has an API, we can connect it to your site." },
    ],
    faq: [
      { q: "Can you build a custom web app?", a: "Yes. We build portals, dashboards and booking tools in Next.js and React." },
      { q: "Do you redesign Wix sites?", a: "Yes, either inside Wix or by moving you to a platform that fits better." },
    ],
  },
];

export const capabilities = [
  "Business websites",
  "Online stores",
  "Landing pages",
  "Custom web apps",
  "Redesigns",
  "Migrations",
  "CRM and integrations",
  "SEO setup",
  "Mobile optimisation",
  "Multilingual sites",
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
