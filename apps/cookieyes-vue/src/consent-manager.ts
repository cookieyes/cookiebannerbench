import { CookieYes, type CookieYesConfig } from "@cookieyes/vue";
import type { App } from "vue";
import "@cookieyes/vue/styles.css";

const config: CookieYesConfig = { mode: "cookie-only", regulation: "GDPR" };

export function setupConsent(app: App): void {
  app.use(CookieYes, config);
}
