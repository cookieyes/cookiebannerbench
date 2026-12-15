import cookieyes from "@cookieyes/astro";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [cookieyes({ mode: "cookie-only", regulation: "GDPR" })],
});
