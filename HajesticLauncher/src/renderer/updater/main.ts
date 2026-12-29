import { createPinia } from "pinia";
import { createApp } from "vue";
import { i18n } from "../i18n/index";
import App from "./App.vue";

import "../assets/styles/global.css";
import "../assets/styles/download-stats.css";

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.mount("#app");
