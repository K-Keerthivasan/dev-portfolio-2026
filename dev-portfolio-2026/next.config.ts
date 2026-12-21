import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // The Shorts Factory editor was renamed Reels Studio; keep old links alive.
  async redirects() {
    return [
      { source: "/projects/shorts-factory-ui", destination: "/projects/reels-studio-ui", permanent: true },
    ];
  },
};

export default nextConfig;
