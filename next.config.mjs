/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Legacy Cromize URLs
      {
        source: '/pages/free-design',
        destination: '/',
        permanent: true,
      },
      {
        source: '/products/audit',
        destination: '/landing-page-design',
        permanent: true,
      },
      {
        source: '/products/landing',
        destination: '/landing-page-design',
        permanent: true,
      },
      {
        source: '/cromize.com/:path*',
        destination: '/:path*',
        permanent: true,
      },
      // FAQ section redirect
      {
        source: '/#faqs',
        destination: '/#faq',
        permanent: true,
      },
      // Policy redirects
      {
        source: '/policies/refund-policy',
        destination: '/refund-policy',
        permanent: true,
      },
      {
        source: '/policies/privacy-policy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/policies/terms-of-service',
        destination: '/terms-of-service',
        permanent: true,
      },
      // Additional free design redirects
      {
        source: '/pages/free-design',
        destination: '/contact',
        permanent: true,
      },
      // Common variations
      {
        source: '/free-audit',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/audit',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/cro-audit',
        destination: '/contact',
        permanent: true,
      },
      // Service redirects
      {
        source: '/services/cro',
        destination: '/ongoing-cro',
        permanent: true,
      },
      {
        source: '/services/landing-pages',
        destination: '/landing-page-design',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/#pricing',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
