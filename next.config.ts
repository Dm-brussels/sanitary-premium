import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "randomuser.me" },
      { protocol: "https", hostname: "tile.openstreetmap.org" },
      { protocol: "https", hostname: "a.tile.openstreetmap.fr" },
      { protocol: "https", hostname: "b.tile.openstreetmap.fr" },
      { protocol: "https", hostname: "tiles.stadiamaps.com" },
      { protocol: "https", hostname: "api.maptiler.com" },
    ],
  },
};

export default nextConfig;
