import type { NextConfig } from "next";

// Deployed as a GitHub Pages project site at /Portfolio, so every internal
// path needs this prefix. Only set in CI (see .github/workflows/deploy.yml) —
// local dev/build stays unprefixed.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
