import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/projects/adp_atp',
        destination: '/projects',
        statusCode: 308,
      },
      {
        source: '/projects/planizky',
        destination: '/projects',
        statusCode: 308,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
