// Osano: the vendor's CDN install, same tag as apps/osano, first in <head>.
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "ConsentBench",
      script: [
        {
          src: "https://cmp.osano.com/2sUBzx7wRdAfu6J2kkS/8e547744-886f-4a9b-a90f-7e96a47aa604/osano.js",
          tagPriority: "critical",
        },
      ],
    },
  },
});
