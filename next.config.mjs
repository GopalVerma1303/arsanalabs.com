/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  // Serve images directly from /public instead of the metered /_next/image optimizer
  images: { unoptimized: true },
};

export default nextConfig;

// added by create cloudflare to enable calling `getCloudflareContext()` in `next dev`
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
