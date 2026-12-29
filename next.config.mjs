import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), clipboard-write=(self)',
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
];

const WORK_SLUGS = [
  'kinecta',
  'calculizky',
  'bitacorizky',
  'dividizky',
  'fondo-agencia',
  'fulbito',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [...SECURITY_HEADERS],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/opengraph-image',
        destination: '/opengraph-image/en',
        statusCode: 308,
      },
      {
        source: '/blog',
        destination: '/',
        statusCode: 308,
      },
      {
        source: '/blog/me',
        destination: '/',
        statusCode: 308,
      },
      {
        source: '/about',
        destination: '/',
        statusCode: 308,
      },
      {
        source: '/contact',
        destination: '/#contact',
        statusCode: 308,
      },
      {
        source: '/projects',
        destination: '/work',
        statusCode: 308,
      },
      ...WORK_SLUGS.map((slug) => ({
        source: `/projects/${slug}`,
        destination: `/work/${slug}`,
        statusCode: 308,
      })),
      {
        source: '/projects/:slug',
        destination: '/work',
        statusCode: 308,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
