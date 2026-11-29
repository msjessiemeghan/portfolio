import type { NextConfig } from "next";

// GitHub Pages serves from /portfolio until the custom domain is live.
// The deploy workflow passes the right value in BASE_PATH.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
