import type { NextConfig } from "next";
import { SECURITY_HEADERS } from "./src/lib/core/api";

const nextConfig: NextConfig = {
  // Cache Components (opt-in) streams per-request parts behind <Suspense>, and a browser without JavaScript never
  // sees them (it keeps the fallback). This starter leaves it off and renders "/" whole on each request, so the page
  // and its form work without JavaScript. Kept explicit so turning it on is a deliberate choice. (The measured
  // comparison with the Nuxt and SvelteKit starters is kept with the benchmark, not in this repository.)
  cacheComponents: false,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: Object.entries(SECURITY_HEADERS).map(([key, value]) => ({ key, value })) }];
  },
};

export default nextConfig;
