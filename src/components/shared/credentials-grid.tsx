import { ArrowUpRight, Star } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { BrandTile } from "@/components/brand/brand-logo";
import { credentials } from "@/content/site";
import { cn } from "@/lib/utils";

const card = "group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-card p-8 transition-colors duration-500 hover:border-primary/30";
const glow = (
  <div aria-hidden className="absolute -top-24 -right-24 size-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 sm:opacity-40" />
);

/** Bento of verifiable proof: rating, partnerships, volume and retainers. */
export function CredentialsGrid() {
  const [rating, partner, orders, retainers] = credentials;
  return (
    <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
      <StaggerItem className={cn(card, "lg:col-span-2 lg:row-span-2 lg:p-10")}>
        {glow}
        <div className="flex items-center justify-between">
          <BrandTile name="Fiverr" className="size-16 rounded-2xl" logoClassName="size-10" />
          <span className="flex gap-1 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-current" />
            ))}
          </span>
        </div>
        <p className="mt-12 text-[7rem] leading-none font-semibold tracking-[-0.06em] lg:text-[9rem]">
          5.0<span className="text-primary">.</span>
        </p>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight">{rating.title}</h3>
        <p className="mt-2 max-w-sm flex-1 leading-relaxed text-muted-foreground">{rating.body}</p>
        <a href={rating.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#ffc824]">
          {rating.cta} <ArrowUpRight className="size-4" />
        </a>
      </StaggerItem>

      <StaggerItem className={cn(card, "lg:col-span-2")}>
        {glow}
        <div className="flex items-center gap-2">
          <BrandTile name="Squarespace" className="size-12 rounded-xl" logoClassName="size-6" />
          <BrandTile name="Shopify" className="size-12 rounded-xl" logoClassName="size-6" />
        </div>
        <h3 className="mt-8 text-2xl font-semibold tracking-tight">{partner.title}</h3>
        <p className="mt-2 text-muted-foreground">{partner.body}</p>
      </StaggerItem>

      {[orders, retainers].map((c) => {
        const [big, ...rest] = c.title.split(" ");
        return (
          <StaggerItem key={c.title} className={card}>
            {glow}
            <p className="text-5xl font-semibold tracking-[-0.05em] text-primary">{big}</p>
            <h3 className="mt-3 text-lg font-semibold">{rest.join(" ")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
