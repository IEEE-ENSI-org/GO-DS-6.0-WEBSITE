import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is hosted as plain files at ensi.ieee.tn/go-ds, with no Node server.
  output: "export",
  basePath: "/go-ds",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
