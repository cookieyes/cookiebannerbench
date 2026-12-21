// Ketch: the vendor's CDN install, same tag as apps/ketch, first in <head>.
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "ConsentBench",
      script: [
        {
          innerHTML:
            '!function(){window.semaphore=window.semaphore||[],window.ketch=function(){window.semaphore.push(arguments)};var n=document.createElement("script");n.type="text/javascript",n.src="https://global.ketchcdn.com/web/v3/config/kozilor/website_smart_tag/boot.js",n.defer=n.async=!0,document.getElementsByTagName("head")[0].appendChild(n)}();',
          tagPriority: "critical",
        },
      ],
    },
  },
});
