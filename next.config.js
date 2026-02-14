/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Reduce file watcher load to prevent EMFILE errors on macOS
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ["**/node_modules", "**/.git"],
      };
    }
    return config;
  },
};

module.exports = nextConfig;
