import Image from "next/image";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  src: string;
  alt: string;
  url: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  /** The screenshot's own size. When given, it is shown whole at its own shape instead of in a fixed window. */
  size?: { w: number; h: number };
};

/** A minimal browser window used to present website screenshots. */
export function BrowserFrame({ src, alt, url, className, imageClassName, priority, sizes = "(min-width: 1024px) 60vw, 100vw", size }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-[#161618] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-3.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-white/15" />
          <i className="size-2.5 rounded-full bg-white/15" />
          <i className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto flex h-5 max-w-[60%] items-center truncate rounded-md bg-white/[0.05] px-3 font-mono text-[10px] text-muted-foreground">
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      {size ? (
        <Image src={src} alt={alt} width={size.w} height={size.h} sizes={sizes} priority={priority} className={cn("block h-auto w-full", imageClassName)} />
      ) : (
        <div className="relative aspect-[1672/941] overflow-hidden">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover object-top", imageClassName)} />
        </div>
      )}
    </div>
  );
}
