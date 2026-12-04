import type { Metadata } from "next";
import { CtaLink } from "@/components/shared/cta-link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-serif text-[9rem] leading-none text-primary italic sm:text-[14rem]">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">This page took a wrong turn.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">The page you are looking for has moved or never existed. Our work, however, is all still here.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <CtaLink href="/">Back home</CtaLink>
        <CtaLink href="/work" variant="outline">See our work</CtaLink>
      </div>
    </section>
  );
}
