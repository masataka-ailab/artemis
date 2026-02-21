/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  transpilePackages: ['@artemis/shared'],
};

module.exports = nextConfig;
