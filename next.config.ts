// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "redtape.com",
      },
      {
        protocol: "https",
        hostname: "www.redshoes.com.bd",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
    ],
  },
  experimental: {
    turbo: false, // disable Turbopack on Vercel, use Webpack instead
  },
};

module.exports = nextConfig;
