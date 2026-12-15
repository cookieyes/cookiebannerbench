import { start } from "@cookieyes/vanilla";
import "@cookieyes/vanilla/styles.css";

const cy = start({ mode: "cookie-only", regulation: "GDPR" });

cy.consentStore.subscribe((state) => {
  if (state.has("analytics")) {
    // load analytics here
  }
});
