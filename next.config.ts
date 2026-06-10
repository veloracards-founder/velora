import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Suppress Turbopack workspace root warning on Vercel
  experimental: {},
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
