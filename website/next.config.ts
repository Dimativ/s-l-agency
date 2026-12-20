import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // the repository root has its own lockfile (shared tooling), so name this package explicitly
  turbopack: { root: __dirname },
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
};

export default nextConfig;
