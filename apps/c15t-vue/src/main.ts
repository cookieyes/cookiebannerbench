import { c15tVue, hosted } from "@c15t/vue/vue-plugin";
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
app.use(router);
// c15t v3's Vue quickstart: hosted() reads the backend URL from consentManifest() in vite.config.ts.
app.use(c15tVue, { mode: hosted() });
app.mount("#app");
