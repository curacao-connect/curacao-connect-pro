import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // pnpm junctions resolve to the monorepo-root .pnpm store, so the
    // Turbopack boundary must cover the whole workspace, not just apps/web.
    root: path.resolve(__dirname, "../.."),
  },
};

export default nextConfig;
