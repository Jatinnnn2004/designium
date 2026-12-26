import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
  images: {
    localPatterns: [
      {
        pathname: '/**',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/real-estate',
        destination: '/construction',
        statusCode: 301,
      },
      {
        source: '/consultancy',
        destination: '/bim-solutions',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
