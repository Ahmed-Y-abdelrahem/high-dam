import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.js');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve bundled images directly when Vercel image optimization is unavailable.
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);