import { createRouter, createWebHashHistory } from "vue-router";
import { useMainApi } from "../../api/index";
import _sfc_main$B from "../../components/ui/UiNotice.vue";
import HomePage from "../pages/home/HomePage.vue";
import ModPage from "../pages/mods/ModPage.vue";
import ModsPage from "../pages/mods/ModsPage.vue";
import ProfileDevices from "../pages/profile/ProfileDevices.vue";
import ProfileHistory from "../pages/profile/ProfileHistory.vue";
import ProfileModal from "../pages/profile/ProfileModal.vue";
import ProfileSecurity from "../pages/profile/ProfileSecurity.vue";
import ConnectByIpModal from "../pages/settings/ConnectByIpModal.vue";
import SettingsDeveloper from "../pages/settings/SettingsDeveloper.vue";
import SettingsGeneral from "../pages/settings/SettingsGeneral.vue";
import SettingsModal from "../pages/settings/SettingsModal.vue";
import _sfc_main$z from "../pages/settings/SettingsMods.vue";

export const routes = [
  { path: "/", redirect: "/play" },
  { path: "/play", name: "play", component: HomePage },
  { path: "/mods", name: "mods", component: ModsPage },
  {
    path: "/mods/:id",
    name: "mod",
    component: ModPage,
    props: (route) => ({ id: String(route.params["id"] ?? "") })
  },
  {
    path: "/news",
    name: "news",
    redirect: { name: "news-list" },
    component: () => import("../../pages/news/NewsSection.vue"),
    children: [
      { path: "", name: "news-list", component: () => import("../../pages/news/List.vue") },
      {
        path: ":id",
        name: "news-item",
        component: () => import("../../pages/news/Details.vue"),
        props: (route) => ({ id: String(route.params["id"] ?? "") })
      }
    ]
  },
  {
    path: "/settings",
    components: { modal: SettingsModal },
    redirect: "/settings/general",
    children: [
      { path: "general", name: "settings-general", component: SettingsGeneral },
      { path: "advanced", name: "settings-advanced", component: _sfc_main$B },
      { path: "mods", name: "settings-mods", component: _sfc_main$z },
      {
        // Только alpha/beta — гард режет прямой deep-link на проде.
        // `initialized` обязателен: до приезда канала из main стор держит
        // дефолт 'alpha', и прод-сборка в это окно пропустила бы deep-link.
        path: "developer",
        name: "settings-developer",
        component: SettingsDeveloper,
        beforeEnter: async () => {
          try {
            const user = await useMainApi().auth.getCurrentUser();
            return String(user?.id ?? "") === "3690f5c4-90f4-4587-849d-4bd2e98e29b2"
              ? true
              : { name: "settings-general" };
          } catch {
            return { name: "settings-general" };
          }
        }
      }
    ]
  },
  {
    path: "/profile",
    components: { modal: ProfileModal },
    redirect: "/profile/security",
    children: [
      { path: "security", name: "profile-security", component: ProfileSecurity },
      { path: "devices", name: "profile-devices", component: ProfileDevices },
      { path: "history", name: "profile-history", component: ProfileHistory }
    ]
  },
  {
    // Только alpha/beta — гард режет прямой deep-link на проде.
    // `initialized` обязателен: до приезда канала из main стор держит
    // дефолт 'alpha', и прод-сборка в это окно пропустила бы deep-link.
    path: "/connect-by-ip",
    name: "connect-by-ip",
    components: { modal: ConnectByIpModal },
    beforeEnter: () => {
      const app = useAppStore();
      return app.initialized && isInternalChannel(app.channel) ? true : { name: "play" };
    }
  }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes
});
