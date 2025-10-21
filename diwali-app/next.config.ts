import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for optimal performance
  output: 'export',
  trailingSlash: true,
  
  // Optimize images
  images: {
    unoptimized: true, // Required for static export
  },
  
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ['framer-motion'],
  },
  
  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Bundle analyzer (only in development)
  ...(process.env.ANALYZE === 'true' && {
    webpack: (config: { plugins: unknown[] }) => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const BundleAnalyzer = require('@next/bundle-analyzer');
      config.plugins.push(
        new BundleAnalyzer({
          enabled: true,
        })
      );
      return config;
    },
  }),
};

export default nextConfig;
