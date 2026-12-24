import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 95 is for the app screens, where compression blurs the small text.
    qualities: [75, 95],
  },
  async headers() {
    return [
      {
        source: "/app-ads.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
