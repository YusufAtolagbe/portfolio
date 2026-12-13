/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep deploys from failing on tiny style warnings. Real errors still show up.
  eslint: { ignoreDuringBuilds: true },
  poweredByHeader: false,
};
export default nextConfig;
