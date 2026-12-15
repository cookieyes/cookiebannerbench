import { createApp } from "vue";
import App from "./App.vue";
import { setupConsent } from "./consent-manager";
import router from "./router";

const app = createApp(App);
app.use(router);
setupConsent(app);
app.mount("#app");
