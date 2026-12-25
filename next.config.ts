import type { NextConfig } from "next";

const workspaceRoot = "/home/dulshan/Desktop/BEYOND Software Creation";

const nextConfig: NextConfig = {
  outputFileTracingRoot: workspaceRoot,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "a0.muscache.com" },
    ],
  },
};

export default nextConfig;
