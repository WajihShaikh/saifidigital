import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/motion/marquee";
import { projects } from "@/lib/projects";

const rowA = projects.slice(4, 18);
const rowB = projects.slice(18, 32);

function Tile({ slug, image, name }: { slug: string; image: string; name: string }) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      className="group relative mr-5 block aspect-[1672/941] w-[300px] shrink-0 overflow-hidden rounded-xl border border-white/[0.08] sm:w-[400px]"
    >
      <Image src={image} alt={`${name} website`} fill sizes="400px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 to-transparent p-4 pt-10 text-sm font-medium transition-transform duration-500 group-hover:translate-y-0">
        {name}
      </span>
    </Link>
  );
}

export function WorkGallery() {
  return (
    <div className="flex flex-col gap-5">
      <Marquee duration={70}>
        {rowA.map((p) => (
          <Tile key={p.slug} {...p} />
        ))}
      </Marquee>
      <Marquee duration={70} reverse>
        {rowB.map((p) => (
          <Tile key={p.slug} {...p} />
        ))}
      </Marquee>
    </div>
  );
}
