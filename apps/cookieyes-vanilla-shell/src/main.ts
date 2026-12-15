import { start } from "@cookieyes/vanilla";
import "@cookieyes/vanilla/styles.css";
import { config } from "./config";

const cy = start(config);

cy.consentStore.subscribe((state) => {
  if (state.has("analytics")) {
    // load analytics here
  }
});
