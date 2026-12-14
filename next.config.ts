import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // node:sqlite is a Node builtin; keep it out of the bundle
  serverExternalPackages: ["node:sqlite"],
  experimental: {
    // admin uploads (event photos, publication PDFs)
    serverActions: { bodySizeLimit: "10mb" },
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
