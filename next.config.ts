import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Disable dist dir locking — WSL cannot create lockfiles on Windows filesystems
    lockDistDir: false,
  },
};

export default nextConfig;
