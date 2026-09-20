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
  async redirects() {
    return [
      {
        source: '/work',
        destination: '/#featured-work',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
