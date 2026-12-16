/** @type {import('next').NextConfig} */
const nextConfig = {
  // The page is fully static, so it exports to a plain folder of files
  // that any host will serve. Remove this to deploy as a Node app.
  output: 'export',
  // relative asset URLs so the export works at a domain root or any sub-path
  assetPrefix: './',
  images: { unoptimized: true },
};

export default nextConfig;
