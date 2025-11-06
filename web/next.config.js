/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    domains: ['localhost'],
    unoptimized: true, // Required for static export
  },
  // Configure basePath for GitHub Pages deployment
  // This will be set via environment variable in GitHub Actions
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
  // Ensure trailing slashes for GitHub Pages compatibility
  trailingSlash: true,
}

module.exports = nextConfig