import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack ignores unrelated lockfiles above it.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
};

export default nextConfig;
