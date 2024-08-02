// @ts-check
/**
 * @type {import('next').NextConfig}
 * */
const nextConfig = {
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // compiler: {
  //   removeConsole: {
  //     // exclude: ['error'],
  //   },
  // },
  async rewrites() {
    return [
      {
        source: '/api/app/auth/:slug*',
        destination: `${process.env.BACKEND_URL}/auth/:slug*`,
      },
      {
        source: '/api/app/:slug*',
        destination: `${process.env.BACKEND_URL}/api/v1/:slug*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Powered-By',
            value: 'Global Airport Concierge',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.NEXT_PUBLIC_URL,
          },
        ],
      },
    ];
  },
  images: {
    domains: ['localhost'],
  },
  transpilePackages: ['mui-tel-input'],
};

module.exports = nextConfig;
