import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// F-21.R1: `npm run admin` runs the admin app next to `npm run dev`; in development it keeps its own build folder,
// so the two dev servers don't share (and lock) one. Production builds once and starts twice (see package.json).
export default function config(phase: string): NextConfig {
  return {
    cacheComponents: true,
    partialPrefetching: true,
    // NEXT_DIST_DIR: a side build (e.g. screenshot comparisons) that leaves the dev servers' folders alone.
    distDir: process.env.NEXT_DIST_DIR ?? (phase === PHASE_DEVELOPMENT_SERVER && process.env.ADMIN_SITE === "on" ? ".next-admin" : ".next"),
    // Work photos up to 8 MB plus form fields (F-11.R7); the image itself is size-checked in processImage.
    experimental: { serverActions: { bodySizeLimit: "9mb" } },
  };
}
