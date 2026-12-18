import type { NextConfig } from "next";

// Set STATIC_EXPORT=1 to produce a fully static site in /out (any static host works).
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isExport ? { output: "export", trailingSlash: true } : {}),
  images: { unoptimized: isExport },
};

export default nextConfig;
