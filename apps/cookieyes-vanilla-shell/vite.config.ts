import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { renderShell } from "@cookieyes/vanilla";
import { defineConfig, type Plugin } from "vite";
import { config } from "./src/config.ts";

const require = createRequire(import.meta.url);

/**
 * "Show the banner before any script runs" from the @cookieyes/vanilla README:
 * critical.css inlined in a <style> in <head>, and renderShell(config) at the
 * start of <body>, both written into the HTML at build time. Runs after Vite has
 * added its own tags, so the inline critical CSS sits ahead of the stylesheet.
 */
function cookieyesShell(): Plugin {
  return {
    name: "cookieyes-shell",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const critical = readFileSync(require.resolve("@cookieyes/vanilla/critical.css"), "utf8");
        return html
          .replace("</title>", `</title>\n    <style>${critical}</style>`)
          .replace("<body>", `<body>\n    ${renderShell(config)}`);
      },
    },
  };
}

export default defineConfig({ plugins: [cookieyesShell()] });
