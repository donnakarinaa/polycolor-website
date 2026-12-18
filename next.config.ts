import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The combined /products page was removed: each product has its own page.
  // Old links land on the home page's product section instead.
  redirects() {
    return [{ source: "/:lang(en|id)/products", destination: "/:lang#products", permanent: false }];
  },
  experimental: {
    // Job applications upload up to four files of 5 MB each (see src/lib/application.ts) through a Server Action.
    serverActions: { bodySizeLimit: "21mb" },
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
