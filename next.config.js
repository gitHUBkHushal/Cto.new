/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static exports for fallback hosting option
  output: 'export',
  
  // Configure trailing slashes for better static hosting compatibility
  trailingSlash: true,
  
  // Set the output directory for static exports
  distDir: 'out',
  
  // Disable image optimization for static exports
  images: {
    unoptimized: true,
  },
  
  // Base path for when the app is deployed to a subdirectory
  // Uncomment and modify if needed: basePath: '/your-subdirectory',
  
  // Asset prefix for CDN usage
  // Uncomment and modify if needed: assetPrefix: 'https://your-cdn.com/',
  
  // Environment variables that should be available on the client side
  publicRuntimeConfig: {
    // Add any public environment variables here
  },
  
  // Webpack configuration for static exports
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Fix for static exports
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;