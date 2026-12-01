import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

const CSP = [
  "default-src 'self'",
  // No nonce: a nonce forces dynamic rendering, and this site is fully static with no user input.
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://va.vercel-scripts.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

// Start short and raise to two years after a week of verification. Never submit to the preload list.
const HSTS = process.env.HSTS_MAX_AGE ?? '300'

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  images: { remotePatterns: [], formats: ['image/avif', 'image/webp'] },
  // The create-next-app template enables cacheComponents and partialPrefetching. They are left
  // off on purpose: the site is fully static (generateStaticParams + dynamicParams = false), and
  // cacheComponents rejects dynamicParams. Tailwind v4 is compiled by this Turbopack loader
  // (there is no postcss.config).
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: CSP },
          { key: 'Strict-Transport-Security', value: `max-age=${HSTS}` },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default createMDX({})(nextConfig)
