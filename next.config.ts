import type { NextConfig } from "next";
import createMDX from '@next/mdx'

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
})
 

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  experimental: {
    mdxRs: true,
    viewTransition: true,
  },
  turbopack: {
    root: __dirname,
  },
  images: {
    // El plan gratuito de Vercel ya no optimiza imágenes nuevas: se sirven como están.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.microlink.io',
      },
    ],
  },
};

export default withMDX(nextConfig)
