import { withConsentManifest } from "@c15t/nextjs/build";
import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  // Identical across every benchmark app: the page under test must differ
  // only by the consent SDK it loads.
  poweredByHeader: false,
};

// c15t v3's documented Next.js setup: the build downloads the policy and finds
// c15t.config.ts, so the server never fetches it at request time.
export default withConsentManifest(config);
