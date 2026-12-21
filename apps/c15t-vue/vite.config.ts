import { consentManifest } from "@c15t/vue/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    vue(),
    consentManifest({ backendURL: "https://consent-bench-test-consent-bench.inth.app" }),
  ],
});
