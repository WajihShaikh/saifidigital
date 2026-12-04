import {
  siShopify,
  siWordpress,
  siSquarespace,
  siWebflow,
  siWix,
  siWoocommerce,
  siNextdotjs,
  siFigma,
  siReact,
  siStripe,
  siGoogleanalytics,
  siMailchimp,
  siCalendly,
  siFiverr,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

const icons = {
  Shopify: siShopify,
  WordPress: siWordpress,
  Squarespace: siSquarespace,
  Webflow: siWebflow,
  Wix: siWix,
  WooCommerce: siWoocommerce,
  "Next.js": siNextdotjs,
  Figma: siFigma,
  React: siReact,
  Stripe: siStripe,
  "Google Analytics": siGoogleanalytics,
  Mailchimp: siMailchimp,
  Calendly: siCalendly,
  Fiverr: siFiverr,
} satisfies Record<string, SimpleIcon>;

export type Brand = keyof typeof icons;

/** Brand colours tuned for a dark background (black marks become white). */
const darkSafe: Partial<Record<Brand, string>> = {
  Squarespace: "#ffffff",
  "Next.js": "#ffffff",
  Wix: "#ffffff",
  WordPress: "#3B9FD8",
};

export function brandColor(name: Brand) {
  return darkSafe[name] ?? `#${icons[name].hex}`;
}

export function isBrand(name: string): name is Brand {
  return name in icons;
}

/** A platform or tool logo from Simple Icons. `colored` paints it in the brand colour. */
export function BrandLogo({ name, className, colored }: { name: Brand; className?: string; colored?: boolean }) {
  const icon = icons[name];
  return (
    <svg
      role="img"
      aria-label={name}
      viewBox="0 0 24 24"
      className={cn("size-5 shrink-0", className)}
      fill={colored ? brandColor(name) : "currentColor"}
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Rounded glass tile holding a brand logo, with a soft glow in the brand colour. */
export function BrandTile({ name, className, logoClassName }: { name: Brand; className?: string; logoClassName?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-14 place-items-center rounded-2xl border border-white/10 bg-[#141416]/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md",
        className,
      )}
      style={{ boxShadow: `0 0 0 1px rgba(255,255,255,0.04) inset, 0 18px 50px -18px ${brandColor(name)}55` }}
    >
      <BrandLogo name={name} colored className={cn("size-7", logoClassName)} />
    </span>
  );
}

/** Maps a project platform to the logo to show for it ("Custom" has none). */
export function platformBrand(platform: string): Brand | null {
  if (platform === "Custom") return "Next.js";
  return isBrand(platform) ? platform : null;
}
