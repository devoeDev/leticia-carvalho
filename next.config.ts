import path from 'path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  allowedDevOrigins: ['10.0.0.118', 'localhost'],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
