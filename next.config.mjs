import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/projects/adp_atp',
        destination: '/work',
        statusCode: 308,
      },
      {
        source: '/projects/planizky',
        destination: '/work',
        statusCode: 308,
      },
      {
        source: '/projects/:slug',
        destination: '/work/:slug',
        statusCode: 308,
      },
      {
        source: '/projects',
        destination: '/work',
        statusCode: 308,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
