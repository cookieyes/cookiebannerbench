import { defineConsentConfig, local } from "@c15t/nextjs";

// Local mode: c15t v3's name for v2's offline mode. Choices stay in the
// browser; no backend request.
export default defineConsentConfig({ mode: local() });
