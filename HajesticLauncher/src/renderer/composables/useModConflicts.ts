import { computed } from "vue";
import { useModsStore } from "../stores/mods";
import { useModText } from "./useModText";

export function leavesOfMod(mod) {
  if (mod.parameters.length === 0) return [mod.id];
  const out = [];
  for (const param of mod.parameters) {
    if (param.mods.length === 0) {
      out.push(param.id);
    } else {
      for (const variant of param.mods) out.push(variant.id);
    }
  }
  return out;
}

export function conflictingInstalledIds(catalog, unsupported, installedIds) {
  if (unsupported.length === 0 || installedIds.size === 0) return [];
  const entries = new Set(unsupported);
  const result = /* @__PURE__ */ new Set();
  for (const entry of entries) {
    if (installedIds.has(entry)) result.add(entry);
  }
  for (const mod of catalog) {
    if (!entries.has(mod.category)) continue;
    for (const leaf of leavesOfMod(mod)) {
      if (installedIds.has(leaf)) result.add(leaf);
    }
  }
  return [...result];
}

export function useModConflicts(args) {
  const store = useModsStore();
  const modText = useModText();
  const conflictingInstalled = computed(() => {
    const m2 = args.mod.value;
    if (!m2) return [];
    const extra = args.hasParams.value ? [
      ...args.selectedParam.value?.unsupportedMods ?? [],
      ...args.selectedLeaf.value?.unsupportedMods ?? []
    ] : [];
    return conflictingInstalledIds(
      store.catalog,
      [...m2.unsupportedMods, ...extra],
      store.installedIds
    );
  });
  const currentConflict = computed(() => conflictingInstalled.value.length > 0);
  function conflictLabel(leafId) {
    for (const m2 of store.catalog) {
      if (m2.id === leafId) return modText.title(m2.id, m2.name ?? m2.id);
      for (const p of m2.parameters) {
        if (p.id === leafId) {
          return `${modText.title(m2.id, m2.name ?? m2.id)} (${modText.title(p.id, p.title ?? p.id)})`;
        }
        for (const v2 of p.mods) {
          if (v2.id === leafId) {
            return `${modText.title(m2.id, m2.name ?? m2.id)} (${modText.title(v2.id, v2.title ?? v2.id)})`;
          }
        }
      }
    }
    return modText.title(leafId, leafId);
  }
  const conflictingMods = computed(
    () => conflictingInstalled.value.map((id) => conflictLabel(id))
  );
  const showConflict = computed(
    () => currentConflict.value && !args.currentInstalled.value && conflictingMods.value.length > 0
  );
  function isParamConflict(p) {
    const ids = [...args.mod.value?.unsupportedMods ?? [], ...p.unsupportedMods];
    return conflictingInstalledIds(store.catalog, ids, store.installedIds).length > 0;
  }
  return { currentConflict, conflictingMods, showConflict, isParamConflict };
}
