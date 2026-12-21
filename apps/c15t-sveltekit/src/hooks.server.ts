import { c15tHandle, hosted } from "@c15t/svelte/kit";

// c15t v3's SvelteKit quickstart, in hosted mode like the other c15t apps:
// hosted() reads the backend URL from consentManifest() in vite.config.ts.
export const handle = c15tHandle({ mode: hosted() });
