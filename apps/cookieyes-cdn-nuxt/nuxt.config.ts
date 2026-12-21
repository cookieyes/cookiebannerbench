// CookieYes CDN install, the hosted script tag (same as apps/cookieyes-cdn), first in <head>.
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "ConsentBench",
      script: [
        {
          id: "cookieyes",
          type: "text/javascript",
          src: "https://cdn-cookieyes.com/client_data/95d31d16e5106aa3d00c0745018858fa/script.js",
          tagPriority: "critical",
        },
      ],
    },
  },
});
