import { consentManifest } from "@c15t/tanstack-start/build";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

// c15t v3's TanStack Start quickstart: the policy manifest bundled at build
// time, before tanstackStart(). Same backend as the other c15t apps; passing
// backendURL here sets VITE_C15T_BACKEND_URL, as the quickstart describes.
export default defineConfig({
  plugins: [
    consentManifest({ backendURL: "https://consent-bench-test-consent-bench.inth.app" }),
    tanstackStart(),
    nitro(),
    viteReact(),
  ],
});
