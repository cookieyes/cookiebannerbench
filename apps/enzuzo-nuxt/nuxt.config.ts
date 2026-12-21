// Enzuzo: the vendor's CDN install, same tag as apps/enzuzo, first in <head>.
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "ConsentBench",
      script: [
        {
          src: "https://app.enzuzo.com/scripts/cookiebar/270140fe-6a36-11f1-ac49-a348dec6caeb",
          tagPriority: "critical",
        },
      ],
    },
  },
});
