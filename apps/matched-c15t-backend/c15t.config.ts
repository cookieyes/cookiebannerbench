import { defineConsentConfig } from "@c15t/nextjs";

// No mode: the v3 default, manifest(), as the Next.js quickstart sets it up.
// backendURL here instead of NEXT_PUBLIC_C15T_BACKEND_URL (the documented
// alternative) because the apps' .gitignore keeps every .env file out of the
// repo. The build reads it from here to download the manifest.
export default defineConsentConfig({
  backendURL: "https://consent-bench-test-consent-bench.inth.app",
});
