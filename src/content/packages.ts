// Prices and inclusions mirror saifidigital.com/packages. Update here and every page follows.

export type Package = {
  slug: string;
  name: string;
  price: string;
  priceNote?: string;
  summary: string;
  recommended?: boolean;
  timeline: string;
  bestFor: string;
  includes: string[];
  excludes: string[];
  faq: { q: string; a: string }[];
};

export type PackageGroup = {
  id: "websites" | "stores" | "care" | "quoted";
  title: string;
  blurb: string;
  terms: string;
  platforms: string;
  packages: Package[];
};

const websiteExcludes = ["Platform plan and domain", "Online store (see store packages)", "Custom features (quoted)"];
const storeExcludes = ["Platform plan, paid theme and apps", "Product photography", "Custom features (quoted)"];

export const packageGroups: PackageGroup[] = [
  {
    id: "websites",
    title: "Websites",
    blurb: "Designed and built on Squarespace, Wix or WordPress, with copywriting included.",
    terms: "70% before work starts, 30% on completion. Revisions within the agreed scope are included.",
    platforms: "Squarespace, Wix or WordPress",
    packages: [
      {
        slug: "landing-page",
        name: "Landing page",
        price: "Quoted",
        summary: "One focused page for a launch, a campaign or a single service.",
        timeline: "Agreed with your quote",
        bestFor: "Launches, campaigns and single services",
        includes: [
          "One page designed from your brand",
          "Copywriting for the page",
          "Contact or signup form",
          "Mobile layout and page title",
          "30 days of support after delivery",
        ],
        excludes: websiteExcludes,
        faq: [
          { q: "Can a landing page grow into a full site later?", a: "Yes. We build it on the same platform and structure, so adding pages later is simple." },
        ],
      },
      {
        slug: "website",
        name: "Business website",
        price: "From $200",
        summary: "A complete website for a service business or brand, designed and built in 5 to 10 days.",
        recommended: true,
        timeline: "5 to 10 days",
        bestFor: "Service businesses and brands that need enquiries",
        includes: [
          "Multiple pages designed from your brand",
          "Copywriting for every page",
          "Contact form and enquiry emails",
          "Mobile layouts, page titles and descriptions",
          "Redirects from any old addresses",
          "Handover with logins and guidance",
          "30 days of support after delivery",
        ],
        excludes: websiteExcludes,
        faq: [
          { q: "What does the final price depend on?", a: "The number of pages, the design and any features or integrations. Most projects cost between $200 and $3,000, and you get a written quote before work starts." },
          { q: "Is copywriting included?", a: "Yes. We write the page copy with you, or edit and load the content you provide." },
          { q: "Can I edit the site myself afterwards?", a: "Yes. Every site is handed over with the logins and guidance your team needs to change text, images and pages." },
        ],
      },
      {
        slug: "larger-website",
        name: "Larger website",
        price: "Quoted",
        summary: "A bigger site with more pages, a blog or booking, built to the same standard.",
        timeline: "Agreed with your quote",
        bestFor: "Growing businesses with more to say",
        includes: [
          "More pages designed from your brand",
          "Copywriting for every page",
          "Blog or booking set up",
          "Forms and integrations",
          "30 days of support after delivery",
        ],
        excludes: websiteExcludes,
        faq: [{ q: "Can you add booking or memberships?", a: "Yes. We set up booking, scheduling or memberships on the platform that fits, and quote it up front." }],
      },
    ],
  },
  {
    id: "stores",
    title: "Online stores",
    blurb: "Priced by the number of products we set up, on Shopify or Squarespace Commerce.",
    terms: "70% before work starts, 30% on completion. Larger catalogues are quoted individually.",
    platforms: "Shopify or Squarespace Commerce",
    packages: [
      {
        slug: "store-1",
        name: "Single product store",
        price: "$130",
        summary: "A store built around one product, from theme to test order.",
        timeline: "Agreed with your quote",
        bestFor: "One hero product or a launch",
        includes: [
          "Theme set up and styled to your brand",
          "1 product loaded with its variants",
          "Payments, shipping and tax set up",
          "Policies and email notifications",
          "A test order before launch",
        ],
        excludes: storeExcludes,
        faq: [{ q: "What counts as a product?", a: "One item with its variants, such as a shirt in four sizes and two colours." }],
      },
      {
        slug: "store-5",
        name: "Starter store",
        price: "$200",
        summary: "A small catalogue of up to 5 products, set up properly the first time.",
        timeline: "Agreed with your quote",
        bestFor: "New brands with a small range",
        includes: [
          "Theme set up and styled to your brand",
          "Up to 5 products with variants",
          "Collections and navigation",
          "Payments, shipping and tax set up",
          "Policies, notifications and a test order",
        ],
        excludes: storeExcludes,
        faq: [{ q: "Who pays for the theme and apps?", a: "Platform plans, paid themes and apps are billed to you by their providers. We tell you the costs before anything is bought." }],
      },
      {
        slug: "store-20",
        name: "Growing store",
        price: "$250",
        summary: "Up to 20 products, organised into collections that are easy to shop.",
        recommended: true,
        timeline: "Agreed with your quote",
        bestFor: "Brands with a growing range",
        includes: [
          "Theme set up and styled to your brand",
          "Up to 20 products with variants",
          "Collections, filters and navigation",
          "Payments, shipping and tax set up",
          "Policies, notifications and a test order",
        ],
        excludes: storeExcludes,
        faq: [
          { q: "What counts as a product?", a: "One item with its variants, such as a shirt in four sizes and two colours. Each extra item counts as one more product." },
          { q: "Who pays for the theme and apps?", a: "Platform plans, paid themes and apps are billed to you by their providers. We tell you the costs before anything is bought." },
        ],
      },
      {
        slug: "store-50",
        name: "Full store",
        price: "$500",
        summary: "Up to 50 products, with the apps and checks a full catalogue needs.",
        timeline: "Agreed with your quote",
        bestFor: "Established catalogues moving online",
        includes: [
          "Theme set up and styled to your brand",
          "Up to 50 products with variants",
          "Collections, filters and navigation",
          "Apps installed and configured",
          "Payments, shipping and tax set up",
          "Policies, notifications and a test order",
        ],
        excludes: storeExcludes,
        faq: [{ q: "I have more than 50 products. Can you help?", a: "Yes. Larger catalogues are quoted individually, often with a bulk import." }],
      },
    ],
  },
  {
    id: "care",
    title: "Care",
    blurb: "Monthly hours for changes, checks and small improvements, on any platform.",
    terms: "Billed monthly. Notice period agreed when you sign up.",
    platforms: "All platforms, including sites we did not build",
    packages: [
      {
        slug: "care",
        name: "Monthly care",
        price: "$150",
        priceNote: "a month",
        summary: "10 hours each month for changes, checks and small improvements.",
        timeline: "10 hours a month",
        bestFor: "Teams without a developer, on any platform",
        includes: [
          "10 hours of work each month",
          "Fixes and content changes",
          "New pages and sections",
          "Regular checks of forms and pages",
          "Requests confirmed before work starts",
        ],
        excludes: ["Platform plans and apps", "Large new features (quoted)"],
        faq: [
          { q: "Do you look after sites you did not build?", a: "Yes. We look at the site first and tell you honestly what we find." },
          { q: "How do I send requests?", a: "By email or WhatsApp. Each request is confirmed before work starts, so you always know how many hours are left." },
        ],
      },
    ],
  },
  {
    id: "quoted",
    title: "Quoted work",
    blurb: "Migrations, custom features and agency work, scoped and priced in writing before anything starts.",
    terms: "A written quote first. Payment follows the same 70/30 split.",
    platforms: "Any platform",
    packages: [
      {
        slug: "migration",
        name: "Redesign or migration",
        price: "Quoted",
        summary: "A fresh design, or a move between platforms with every old address redirected.",
        timeline: "Agreed with your quote",
        bestFor: "Tired sites and platform moves",
        includes: [
          "An honest audit first",
          "Content moved page by page",
          "Redirects for every old address",
          "Redesign on the new platform",
          "30 days of support after delivery",
        ],
        excludes: ["Platform plan and domain"],
        faq: [{ q: "Will I lose my Google rankings?", a: "Every old address is redirected to its new page, which is how rankings carry over." }],
      },
      {
        slug: "partner",
        name: "Partner delivery",
        price: "Quoted",
        summary: "White-label design and build for agencies and freelancers, under your brand.",
        timeline: "Agreed per project",
        bestFor: "Agencies and freelancers",
        includes: [
          "Work under your brand, in your tools",
          "No contact with your client unless you ask",
          "A named project lead",
          "NDA on request",
        ],
        excludes: [],
        faq: [{ q: "Who do you already partner with?", a: "We are the white-label team behind Anterco in Germany and Skal Digital in the United States." }],
      },
    ],
  },
];

export const allPackages = packageGroups.flatMap((g) => g.packages.map((p) => ({ ...p, group: g })));

export function getPackage(slug: string) {
  return allPackages.find((p) => p.slug === slug);
}

export const orderingSteps = [
  { title: "Send the brief", body: "Choose a package or describe the project. We reply within 1 to 3 hours." },
  { title: "Get a written quote", body: "Scope, price and timeline in writing, so nothing is a surprise." },
  { title: "Pay 70% to start", body: "Work starts once the first payment arrives. The remaining 30% is paid on completion." },
  { title: "Review and launch", body: "Revisions within the agreed scope, then handover and 30 days of support." },
];

export const priceFaq = [
  { q: "Are prices in US dollars?", a: "Yes. Every price on this site is in US dollars." },
  { q: "How do payments work?", a: "For projects agreed directly with us, 70% is paid before work starts and 30% on completion. Fiverr orders are paid through Fiverr." },
  { q: "What if my project does not fit a package?", a: "Send the brief and we will quote it. Most projects cost between $200 and $3,000." },
  { q: "How many revisions are included?", a: "As many as you need within the scope agreed at the start. Changes outside that scope are quoted before we make them." },
];
