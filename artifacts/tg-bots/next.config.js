/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  allowedDevOrigins: ['*'],
  async headers() {
    if (process.env.NODE_ENV !== 'production') {
      return [{ source: '/(.*)', headers: [{ key: 'Cache-Control', value: 'no-store' }] }];
    }
    return [];
  },
};

module.exports = nextConfig;
