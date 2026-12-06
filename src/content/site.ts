export const site = {
  name: "Saifi Digital",
  tagline: "We build websites that win clients.",
  description:
    "Saifi Digital is a 12 person team of senior designers and developers. Since 2019 we have delivered 5,000+ websites, online stores and web apps for clients across the US, Canada, Europe and Australia.",
  url: "https://saifidigital.com",
  email: "info@saifidigital.com",
  whatsapp: "https://wa.me/923156206739",
  founder: "Abdul Moiz Ghazanfar",
  socials: {
    fiverr: "https://www.fiverr.com/moiz54",
    linkedin: "https://www.linkedin.com/in/abdul-moiz-ghazanfar",
  },
} as const;

export const stats = [
  { value: 5000, suffix: "+", label: "Projects delivered since 2019" },
  { value: 5.0, decimals: 1, label: "Fiverr rating from 2,350+ reviews" },
  { value: 3278, label: "Fiverr orders completed" },
  { value: 12, label: "Senior designers and developers" },
] as const;

export const credentials = [
  {
    title: "5.0 on Fiverr",
    body: "A perfect rating across 2,350+ reviews from verified buyers around the world.",
    href: "https://www.fiverr.com/moiz54",
    cta: "Verify on Fiverr",
  },
  {
    title: "Platinum Squarespace Partner",
    body: "Squarespace Circle Platinum Partner, active through 2027, and a Shopify Select Partner.",
  },
  {
    title: "3,278 orders completed",
    body: "Every Fiverr order delivered, and 5,000+ projects in total since 2019.",
  },
  {
    title: "$56K+ in yearly contracts",
    body: "Agencies in Germany and the US keep us on retainer, year after year.",
  },
] as const;

export const partnerships = [
  {
    name: "Anterco",
    region: "Germany, since 2022",
    body: "Anterco wins the clients and we have been their Shopify team since 2022. We design and build every store in German, under the Anterco name.",
    figures: [
      { value: "$20K", label: "Contract per year" },
      { value: "700+", label: "Shopify stores built" },
      { value: "4+", label: "Years running" },
    ],
  },
  {
    name: "Skal Digital",
    region: "United States, since 2023",
    body: "We helped Skal Digital launch their business and have been their development team ever since. Their clients' Shopify, WordPress and Squarespace websites are built by us, under the Skal name.",
    figures: [
      { value: "$3–5K", label: "Business per month" },
      { value: "3", label: "Platforms covered" },
      { value: "2023", label: "Partner since" },
    ],
  },
] as const;

export const process = [
  { title: "Brief", body: "We learn what the site has to do, who it is for and what you already have.", points: ["A short call or a written brief, whichever suits you", "Your goals, audience, content and deadline", "Logins and files gathered in one place"] },
  { title: "Platform & quote", body: "We recommend the platform that fits and put the scope, price and timeline in writing.", points: ["A platform recommendation with the reason", "A written quote before any work starts", "70% to start, 30% on completion"] },
  { title: "Design", body: "Pages designed from your brand and agreed with you before the build starts.", points: ["Layouts made for your content", "Copywriting written with you", "Revisions within the agreed scope"] },
  { title: "Build", body: "Built properly on the chosen platform, with content loaded and every page checked.", points: ["Mobile layouts checked page by page", "Page titles, descriptions and redirects", "Forms, payments and emails tested"] },
  { title: "Handover", body: "You get the keys and everything you need to run the site yourself.", points: ["Logins and guidance for your team", "30 days of free support after delivery", "Monthly care if you want it"] },
] as const;

export const promises = [
  { stat: "100%", statLabel: "yours once paid", title: "You own everything", body: "Once paid in full, the site and its design are yours, on accounts in your name." },
  { stat: "Upfront", statLabel: "scope, price, timeline", title: "A clear price first", body: "Scope, price and timeline in writing before any work starts." },
  { stat: "1–3 h", statLabel: "reply time, every day", title: "Fast replies", body: "We reply within 1 to 3 hours, every day." },
  { stat: "No cap", statLabel: "on in-scope revisions", title: "Revisions within scope", body: "As many as you need within the scope agreed at the start." },
  { stat: "30 days", statLabel: "of free fixes", title: "30 days of support", body: "Any issue caused by our work is fixed at no charge for 30 days after delivery." },
  { stat: "No upsells", statLabel: "only what pays off", title: "Honest advice", body: "If another platform suits you better, or a feature is not worth the cost, we say so." },
] as const;

export const buildStandard = [
  { title: "Mobile first", body: "Every layout is designed and checked on a phone first, because that is where most visitors arrive." },
  { title: "Fast by default", body: "Images sized and compressed, fonts loaded once, and no apps or scripts the site does not use." },
  { title: "Accessible", body: "Contrast, headings, keyboard use and image descriptions checked against WCAG 2.2 AA before launch." },
  { title: "Search ready", body: "Page titles, descriptions, a sitemap and redirects for every old address, set up on every site." },
  { title: "Tested before launch", body: "Forms, checkout, emails and redirects tested on real phones and desktops before the switch." },
  { title: "Clean handover", body: "Logins, notes on what was set up, and a list of every app and subscription with its cost." },
] as const;

export const audiences = ["Contractors", "Clinics", "Coaches", "Law firms", "Nonprofits", "Online stores", "Agencies"];

export const regions = [
  "United States and Canada",
  "United Kingdom",
  "Australia",
  "Germany and Netherlands",
  "Norway, Sweden and Denmark",
  "UAE and Qatar",
];
