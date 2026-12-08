import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain HTML files in out/ for ordinary web hosting (Hostinger and the like):
// every page becomes <page>/index.html, and images are served as they are, already WebP.
const staticExport = !!process.env.STATIC_EXPORT;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(staticExport ? { output: "export" as const, trailingSlash: true } : {}),
  images: staticExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  // Prerendering on request needs a server, so a static export goes without it.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  experimental: {
    // Run the CSS loaders (Tailwind) in worker threads, not child processes that talk to the build over a
    // local TCP port: some hosts' build machines (Hostinger) block that port and the build fails.
    // On Node.js 24.13.1+ Next.js falls back to child processes on its own.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
