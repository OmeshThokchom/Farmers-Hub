import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // 👈 REQUIRED for Cloud Run

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
