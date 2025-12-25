// import { NextConfig } from "next";

const config = {
  // … other configuration
  experimental: {
    adapterPath: require.resolve("./build-adapter.mjs"),
  },
};
