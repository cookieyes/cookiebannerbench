import { consentManifest } from "@c15t/svelte/vite";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    consentManifest({ backendURL: "https://consent-bench-test-consent-bench.inth.app" }),
    sveltekit({ adapter: adapter() }),
  ],
});
