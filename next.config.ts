import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*", // Allow all HTTPS hosts for AI images
      },
      {
        protocol: "http",
        hostname: "*", // Allow all HTTP hosts for AI images
      },
    ],
  },
};

export default nextConfig;
