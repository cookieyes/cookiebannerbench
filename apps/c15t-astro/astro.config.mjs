import svelte from "@astrojs/svelte";
import c15t, { hosted } from "@c15t/astro";
import { defineConfig } from "astro/config";

// c15t v3's Astro quickstart for static output. The Svelte integration renders
// the preference dialog island (the integration's default "ui").
export default defineConfig({
  integrations: [
    svelte(),
    c15t({ mode: hosted({ backendURL: "https://consent-bench-test-consent-bench.inth.app" }) }),
  ],
});
