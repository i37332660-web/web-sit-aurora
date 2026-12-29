import { useI18n } from "vue-i18n";

export function useModText() {
  const { t } = useI18n();
  function raw(id, field) {
    const key = `mods.items.${id}.${field}`;
    const value = t(key);
    return value === key ? null : value;
  }
  return {
    title: (id, fallback) => raw(id, "title") ?? fallback,
    description: (id) => raw(id, "description"),
    info: (id) => raw(id, "info"),
    category: (slug) => {
      const key = `mods.categories.${slug}`;
      const value = t(key);
      return value === key ? slug : value;
    }
  };
}

export function modPriorityTier(mod) {
  return (mod.isNew === true ? 2 : 0) + (mod.isPopular === true ? 1 : 0);
}

export function modActivityScore(mod) {
  return (mod.downloads ?? 0) + (mod.likes ?? 0);
}

export function sortModsByPriority(mods) {
  return mods.map((mod, index) => ({ mod, index })).sort((a, b2) => {
    const tier = modPriorityTier(b2.mod) - modPriorityTier(a.mod);
    if (tier !== 0) return tier;
    const activity = modActivityScore(b2.mod) - modActivityScore(a.mod);
    if (activity !== 0) return activity;
    const likes = (b2.mod.likes ?? 0) - (a.mod.likes ?? 0);
    if (likes !== 0) return likes;
    return a.index - b2.index;
  }).map((entry) => entry.mod);
}
