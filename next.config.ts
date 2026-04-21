import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["172.16.17.207"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
