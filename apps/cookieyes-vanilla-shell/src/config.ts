import type { CookieYesConfig } from "@cookieyes/vanilla";

/** One config object, read by the build (renderShell) and by the browser (start). */
export const config: CookieYesConfig = { mode: "cookie-only", regulation: "GDPR" };
