import { Marquee } from "@/components/motion/marquee";
import { BrandLogo, brandColor, type Brand } from "@/components/brand/brand-logo";

const items: Brand[] = ["Shopify", "WordPress", "WooCommerce", "Squarespace", "Webflow", "Wix", "Next.js", "React", "Figma", "Stripe", "Mailchimp", "Google Analytics"];

export function PlatformStrip() {
  return (
    <section className="relative border-y border-border bg-surface/40 py-10">
      <p className="mb-8 text-center text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
        Fluent on every platform and tool that matters
      </p>
      <Marquee duration={45}>
        {items.map((item) => (
          <span
            key={item}
            className="mr-4 flex items-center gap-3 rounded-full border border-white/[0.07] bg-white/[0.02] py-3 pr-6 pl-3 text-lg font-medium tracking-tight text-foreground/60 transition-colors hover:border-white/20 hover:text-foreground"
          >
            <span className="grid size-9 place-items-center rounded-full bg-white/[0.05]" style={{ boxShadow: `0 0 24px -6px ${brandColor(item)}66` }}>
              <BrandLogo name={item} colored className="size-[18px]" />
            </span>
            {item}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
