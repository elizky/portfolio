import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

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
