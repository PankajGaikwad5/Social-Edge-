/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Next blocks dev-only assets (the JS chunks) for any origin but localhost and the host it
  // started with, so opening the dev server from another PC by LAN IP served HTML with no JS:
  // the hero stayed at its framer-motion start state (invisible copy, static wall).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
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
