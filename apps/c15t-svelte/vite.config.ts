import { consentManifest } from "@c15t/svelte/vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    consentManifest({ backendURL: "https://consent-bench-test-consent-bench.inth.app" }),
    svelte(),
  ],
});
