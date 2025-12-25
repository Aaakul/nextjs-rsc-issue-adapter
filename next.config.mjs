import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const adapterPath = join(__dirname, 'build-adapter.mjs')

const nextConfig = {
  // … other configuration
  experimental: {
    adapterPath: adapterPath,
  },
};

export default nextConfig
