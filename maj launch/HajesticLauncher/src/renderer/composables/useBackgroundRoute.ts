import { computed, shallowRef } from "vue";
import { useRoute, useRouter } from "vue-router";

export const lastNonModal = shallowRef(null);

export let hookInstalled = false;

export function isModalRoute(route) {
  return typeof route.name === "string" && (route.name.startsWith("settings") || route.name.startsWith("profile") || route.name === "connect-by-ip");
}

export function useBackgroundRoute() {
  const route = useRoute();
  const router = useRouter();
  if (!hookInstalled) {
    hookInstalled = true;
    router.afterEach((to) => {
      if (!isModalRoute(to)) lastNonModal.value = to;
    });
  }
  return computed(() => isModalRoute(route) ? lastNonModal.value ?? route : route);
}

export function backgroundRoutePath() {
  return lastNonModal.value?.fullPath ?? "/play";
}
