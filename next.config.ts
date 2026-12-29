import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every internal href is checked at compile time: no dead links.
  typedRoutes: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // CLAUDE.md is the agent guide for this repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // Masters are ~2 MB PNGs. The optimizer always serves resized WebP instead.
    formats: ["image/webp"],
    qualities: [75, 82, 90],
    deviceSizes: [420, 640, 828, 1080, 1280, 1536, 1920],
    imageSizes: [96, 160, 256, 320],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
