function leavesOfMod(mod) {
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
