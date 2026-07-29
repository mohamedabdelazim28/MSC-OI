import createNextIntlPlugin from 'next-intl/plugin';
import {fileURLToPath} from 'node:url';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const projectRoot = fileURLToPath(new URL('.', import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  outputFileTracingRoot: projectRoot
};

export default withNextIntl(nextConfig);
