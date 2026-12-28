import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/store", destination: "/stores", permanent: false },
      { source: "/store/", destination: "/stores", permanent: false },
    ];
  },
};

export default nextConfig;
