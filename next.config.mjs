/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NEXT_OUTPUT_STANDALONE === 'true' ? { output: 'standalone' } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  outputFileTracingRoot: process.cwd(),
  outputFileTracingExcludes: {
    '*': [
      'node_modules/typescript/**',
      'node_modules/eslint/**',
      'node_modules/eslint-config-next/**',
      'node_modules/@eslint/**',
      'node_modules/@img/sharp-win32-x64/**',
      'node_modules/@img/sharp-libvips-win32-x64/**',
    ],
  },
  // Strict in-memory cache limit for memory-constrained containers
  cacheMaxMemorySize: 20 * 1024 * 1024,
  productionBrowserSourceMaps: false,
  experimental: {
    // Tree-shake icons so unused icons are never loaded into server heap (only lucide-react, NOT framer-motion)
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    // Prevent Sharp from allocating 60MB+ memory buffers for 3840px/2048px images on 512MB containers
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days immutable image caching
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'kairos2027.in',
          },
        ],
        destination: 'https://www.kairos2027.in/:path*',
        permanent: true,
      },
      {
        source: '/tracks/:path+',
        destination: '/tracks',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || 'https://nwdpzcaxmfvcobnfwdwa.supabase.co';
    return [
      {
        source: '/assets/kairos-logo-reveal.mp4',
        destination: `${supabaseUrl}/storage/v1/object/public/assets/kairos-logo-reveal.mp4`,
      },
      {
        source: '/docs/KAIROS_2027_Sponsorship_Prospectus.pdf',
        destination: '/api/prospectus',
      },
      {
        source: '/docs/:path*',
        destination: '/assets/downloads/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              process.env.NODE_ENV === 'production'
                ? "script-src 'self' 'unsafe-inline'"
                : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "img-src 'self' data: blob: https://*.supabase.co",
              "media-src 'self' data: blob: https://*.supabase.co",
              "connect-src 'self' https://generativelanguage.googleapis.com https://*.supabase.co",
              "frame-src 'self' https://www.loom.com",
              "worker-src 'self' blob:",
              "frame-ancestors 'self'",
              "form-action 'self'",
              "object-src 'none'",
              "base-uri 'self'",
              ...(process.env.NODE_ENV === 'production' ? ['upgrade-insecure-requests'] : []),
            ].join('; '),
          },
        ],
      },
      {
        source: '/((?!api|_next|assets|docs|favicon\\.ico|og-whatsapp\\.jpg|opengraph-image\\.png).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/og-whatsapp.jpg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/opengraph-image.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
