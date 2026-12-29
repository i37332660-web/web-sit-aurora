import { createPinia } from "pinia";
import { createApp } from "vue";
import VueVirtualScroller from "vue-virtual-scroller";
import { i18n } from "../i18n/index";
import App from "./App.vue";
import { router } from "./router/index";

import "vue-virtual-scroller/dist/vue-virtual-scroller.css";
import "swiper/css";
import "../assets/styles/global.css";
import "../assets/styles/download-stats.css";
import "../assets/styles/main.css";

const app = createApp(App);
app.use(VueVirtualScroller);
app.use(createPinia());
app.use(i18n);
app.use(router);
app.mount("#app");
