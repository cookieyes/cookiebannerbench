export default defineNuxtConfig({
  modules: ["@cookieyes/nuxt"],
  cookieyes: { mode: "cookie-only", regulation: "GDPR" },
  app: { head: { htmlAttrs: { lang: "en" }, title: "ConsentBench" } },
});
