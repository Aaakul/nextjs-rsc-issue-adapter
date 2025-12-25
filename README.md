## A Solution for the Issue: [Next.js 16: Mismatch in RSC File Paths Causing 404 Errors in Static Exports](https://github.com/vercel/next.js/issues/85374)

**Inspired by https://blog.axiorema.com/engineering/uncurious-case-broken-static-exports-404s-nextjs-16/**

The build adapter renames RSC payload files to resolve the 404 error issue. Additionally, it can clean up empty directories from the output folder (default: `process.cwd() + '/out'`).

### Usage:

Reference the adapter file in your Next.js configuration:

#### next.config.js (CommonJS)

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // … other configurations
  experimental: {
    adapterPath: require.resolve("./build-adapter.mjs"),
  },
};

module.exports = nextConfig;
```

#### next.config.ts

```ts
import { NextConfig } from "next";

const config: NextConfig = {
  // … other configuration
  experimental: {
    adapterPath: require.resolve("./build-adapter.mjs"),
  },
};
```

#### next.config.mjs

```js
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const adapterPath = join(__dirname, "build-adapter.mjs");

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // … other configuration
  experimental: {
    adapterPath: adapterPath,
  },
};

export default nextConfig;
```
