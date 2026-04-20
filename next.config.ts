// FILE: next.config.ts
// PURPOSE: Next.js configuration for the AntiGravity app.
// OWNER NOTE: This file is read by Next.js at build time. Changes require a restart.

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for better development warnings
  reactStrictMode: true,

  // Images from external domains (profile site photos)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.shabeer.online",
      },
    ],
  },

  // Redirect /app to homepage (in case someone navigates there)
  async redirects() {
    return [];
  },
};

export default nextConfig;
