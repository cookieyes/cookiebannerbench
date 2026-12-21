// OneTrust: the vendor's CDN install, same tag as apps/onetrust, first in <head>.
// Without charset="UTF-8": Unhead treats any tag carrying charset as the page's
// <meta charset> and drops the script. The attribute is obsolete on <script>.
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "ConsentBench",
      script: [
        {
          src: "https://cdn.cookielaw.org/scripttemplates/otSDKStub.js",
          "data-domain-script": "fff8df06-1dd2-491b-88f6-01cae248cd17",
          async: true,
          tagPriority: "critical",
        },
        { innerHTML: "function OptanonWrapper() {}", tagPriority: "critical" },
      ],
    },
  },
});
