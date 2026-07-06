import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Serve modern formats for better LCP / smaller payloads.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
