/** @type {import('next').NextConfig} */
const nextConfig = {
  // … other configuration
  experimental: {
    adapterPath: require.resolve("./build-adapter.mjs"),
  },
};

module.exports = nextConfig;
