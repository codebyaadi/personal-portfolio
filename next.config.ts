import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Pages that refresh on the server read these files again after deploy.
  outputFileTracingIncludes: { '/**': ['./src/content/blog/*.md'] },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/**' },
    ],
  },
};

export default nextConfig;
