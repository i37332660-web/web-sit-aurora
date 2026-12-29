import { inject, onScopeDispose, provide, ref } from "vue";

export const INFO_KEY = /* @__PURE__ */ Symbol("info-prompt");

export const provideInfoPrompt = () => {
  const open = ref(false);
  const api = {
    open,
    show: () => {
      open.value = true;
    },
    hide: () => {
      open.value = false;
    }
  };
  provide(INFO_KEY, api);
  return api;
};

export const useInfoPrompt = () => {
  const api = inject(INFO_KEY);
  if (!api) {
    throw new Error(
      "useInfoPrompt: no provider in tree. Call provideInfoPrompt() in the auth layout."
    );
  }
  return api;
};

export const BRANDS = ["majestic", "ro"];

export const PER_BRAND = 5;

export const HISTORY = 2;

export const ROTATE_MS = 12e4;

export function buildPool() {
  const picks = [];
  for (const brand of BRANDS) {
    for (let n = 1; n <= PER_BRAND; n++) picks.push({ brand, n });
  }
  return picks;
}

export function useAuthBackground() {
  const image = ref("");
  const logo = ref("");
  const captionKey = ref("");
  const recent = [];
  let timer;
  function pickNext() {
    const all = buildPool();
    const candidates = all.filter((p) => !recent.includes(`${p.brand}-${String(p.n)}`));
    const pool = candidates.length > 0 ? candidates : all;
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next === void 0) return;
    recent.push(`${next.brand}-${String(next.n)}`);
    if (recent.length > HISTORY) recent.shift();
    image.value = `img/launcher/auth/${next.brand}/${String(next.n)}.webp`;
    logo.value = `icons/launcher/logos/${next.brand}.svg`;
    captionKey.value = `auth.promo.locations.${next.brand}.${String(next.n)}`;
    if (timer !== void 0) clearTimeout(timer);
    timer = setTimeout(pickNext, ROTATE_MS);
  }
  pickNext();
  onScopeDispose(() => {
    if (timer !== void 0) clearTimeout(timer);
  });
  return { image, logo, captionKey, pickNext };
}
