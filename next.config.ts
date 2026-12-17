import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/collections/rings",
        destination: "/collections/connoisseurs-collection",
        permanent: true,
      },
      {
        source: "/collections/necklaces",
        destination: "/collections/south-asia",
        permanent: true,
      },
      {
        source: "/collections/earrings",
        destination: "/collections/connoisseurs-collection",
        permanent: true,
      },
      {
        source: "/collections/bracelets",
        destination: "/collections/central-asia",
        permanent: true,
      },
      {
        source: "/collections/antique-gold",
        destination: "/collections/south-asia",
        permanent: true,
      },
      {
        source: "/collections/bridal",
        destination: "/collections/south-asia",
        permanent: true,
      },
      {
        source: "/collections/jade-artifacts",
        destination: "/collections/east-asia",
        permanent: true,
      },
      {
        source: "/collections/silk-road",
        destination: "/collections/central-asia",
        permanent: true,
      },
      {
        source: "/products/retired/:slug*",
        destination: "/collections/connoisseurs-collection",
        permanent: true,
      },
    ];
  },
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
