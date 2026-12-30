import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactStrictMode: true,
  poweredByHeader: false,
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
