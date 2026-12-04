import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Saifi Digital, home" className={cn("relative block h-9 w-[76px] shrink-0", className)}>
      <Image src="/images/logo-light.png" alt="Saifi Digital" fill sizes="120px" className="object-contain" priority />
    </Link>
  );
}
