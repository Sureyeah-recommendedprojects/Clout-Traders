import type { NextConfig } from 'next';

const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  disable: false,
  register: true,
  skipWaiting: true,
});

const nextConfig: NextConfig = {
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ['**/public/sw.js', '**/public/workbox-*.js', '**/public/swe-worker-*.js'],
      };
    }
    return config;
  },
  /* eslint: {
    ignoreDuringBuilds: true,
  }, */
};

export default withPWA(nextConfig);
