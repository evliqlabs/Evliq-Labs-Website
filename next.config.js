/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['remotion'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'aceternity.com',
      },
    ],
  },
}

module.exports = nextConfig
