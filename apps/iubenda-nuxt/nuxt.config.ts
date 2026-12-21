// Iubenda: the vendor's CDN install, same tag as apps/iubenda, first in <head>.
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "ConsentBench",
      script: [
        {
          src: "https://embeds.iubenda.com/widgets/db1399a1-c6bf-4944-9cbb-165a00597c2e.js",
          tagPriority: "critical",
        },
      ],
    },
  },
});
