import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Work photos up to 8 MB plus form fields (F-11.R7); the image itself is size-checked in processImage.
  experimental: { serverActions: { bodySizeLimit: "9mb" } },
};

export default nextConfig;
