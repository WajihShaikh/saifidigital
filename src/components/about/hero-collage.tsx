import Image from "next/image";
import { Float } from "@/components/motion/float";
import { getProject } from "@/lib/projects";

const SLUGS = ["bellum-creations", "hawlader-law", "semsem"];

/** Three tilted project screenshots floating beside the About headline. */
export function HeroCollage() {
  const shots = SLUGS.map((s) => getProject(s)).filter((p) => !!p);
  const layout = [
    "top-0 right-0 w-[300px] rotate-[4deg]",
    "top-40 right-48 w-[260px] -rotate-[5deg]",
    "top-[300px] right-8 w-[240px] rotate-[2deg]",
  ];
  return (
    <div className="relative h-[460px] w-[560px]">
      {shots.map((p, i) => (
        <Float key={p.slug} delay={i * 0.7} className={`absolute ${layout[i]}`}>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141416] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
            <div className="flex h-6 items-center gap-1 border-b border-white/[0.06] px-2.5">
              <i className="size-1.5 rounded-full bg-white/20" />
              <i className="size-1.5 rounded-full bg-white/20" />
              <i className="size-1.5 rounded-full bg-white/20" />
            </div>
            <div className="relative aspect-[1672/941]">
              <Image src={p.image} alt="" fill sizes="300px" className="object-cover object-top" />
            </div>
          </div>
        </Float>
      ))}
    </div>
  );
}
