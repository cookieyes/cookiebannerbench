import { hosted } from "@c15t/vue";

export default defineNuxtConfig({
  app: { head: { htmlAttrs: { lang: "en" }, title: "ConsentBench" } },
  // c15t v3's Nuxt module, in hosted mode like the other c15t apps.
  c15t: { mode: hosted({ backendURL: "https://consent-bench-test-consent-bench.inth.app" }) },
  modules: ["@c15t/vue"],
});
