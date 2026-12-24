import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 95 is for the app screens, where compression blurs the small text.
    qualities: [75, 95],
  },
  // Pages that moved; search engines and shared links still know the old addresses.
  async redirects() {
    return [
      ["/bike-maintenance-schedule-bangladesh", "/bike-maintenance-schedule"],
      ["/blog/how-to-calculate-bike-mileage-in-bangladesh", "/blog/how-to-calculate-bike-mileage"],
      ["/blog/motorcycle-service-checklist-bangladesh", "/blog/motorcycle-service-checklist"],
      ["/blog/brta-vehicle-document-renewal-guide", "/blog/vehicle-document-renewal-guide"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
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
