import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Rebuilt only on deploy, so it can be cached aggressively upstream
        // while still revalidating for returning visitors.
        source: "/search-index.json",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  // Pin the workspace root so Turbopack ignores unrelated lockfiles above it.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
};

export default nextConfig;
