import type { NextConfig } from "next";

const API_URL: string = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "i.ibb.co.com" },
    ],
  },
  // Proxy API + auth through the client domain so auth cookies stay first-party.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/logo.png", destination: "/logo.svg" },
        { source: "/favicon.ico", destination: "/favicon.svg" },
      ],
      afterFiles: [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }],
    };
  },
};

export default nextConfig;
