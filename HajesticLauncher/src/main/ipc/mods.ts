import { ModsContract } from "../../shared/api/mods";
import { emitEventToAll, registerInvoke } from "./bus";

function toMutableMod(mod) {
  return {
    id: mod.id,
    category: mod.category,
    ...mod.categoryTitle !== void 0 ? { categoryTitle: mod.categoryTitle } : {},
    unsupportedMods: [...mod.unsupportedMods],
    imgs: mod.imgs.map((i) => ({ id: i.id, url: i.url })),
    author: mod.author === null ? null : {
      name: mod.author.name,
      social: mod.author.social.map((s) => ({ id: s.id, url: s.url }))
    },
    parameters: mod.parameters.map((p) => ({
      id: p.id,
      isBase: p.isBase,
      imgUrl: p.imgUrl,
      ...p.title !== void 0 ? { title: p.title } : {},
      ...p.description !== void 0 ? { description: p.description } : {},
      unsupportedMods: [...p.unsupportedMods],
      mods: p.mods.map(
        (s) => ({
          id: s.id,
          imgUrl: s.imgUrl,
          ...s.title !== void 0 ? { title: s.title } : {},
          ...s.description !== void 0 ? { description: s.description } : {},
          unsupportedMods: [...s.unsupportedMods]
        })
      )
    })),
    ...mod.name !== void 0 ? { name: mod.name } : {},
    ...mod.description !== void 0 ? { description: mod.description } : {},
    ...mod.downloads !== void 0 ? { downloads: mod.downloads } : {},
    ...mod.likes !== void 0 ? { likes: mod.likes } : {},
    ...mod.isNew !== void 0 ? { isNew: mod.isNew } : {},
    ...mod.isPopular !== void 0 ? { isPopular: mod.isPopular } : {},
    ...mod.createdAt !== void 0 ? { createdAt: mod.createdAt } : {}
  };
}

function toMutableState(state) {
  return {
    modId: state.modId,
    reaction: state.reaction,
    everInstalled: state.everInstalled
  };
}

function toMutableCategory(c) {
  return { id: c.id, title: c.title, position: c.position };
}

function toMutableInstalled(installed) {
  return {
    id: installed.id,
    filename: installed.filename,
    hash: installed.hash,
    size: installed.size,
    version: installed.version
  };
}

export function registerModsHandlers(container, opts = {}) {
  const mods = container.resolve("modsService");
  const project = container.resolve("projectService");
  const region = container.resolve("regionService");
  registerInvoke(
    ModsContract.listCatalog,
    () => {
      const cached = mods.listCatalog();
      return (cached ?? []).map(toMutableMod);
    },
    opts
  );
  registerInvoke(
    ModsContract.refreshCatalog,
    async () => {
      const fresh = await mods.refreshCatalog();
      return (fresh ?? []).map(toMutableMod);
    },
    opts
  );
  registerInvoke(
    ModsContract.listCategories,
    () => (mods.listCategories() ?? []).map(toMutableCategory),
    opts
  );
  registerInvoke(
    ModsContract.refreshCategories,
    async () => {
      const fresh = await mods.refreshCategories();
      return (fresh ?? []).map(toMutableCategory);
    },
    opts
  );
  registerInvoke(
    ModsContract.listInstalled,
    // Перечитываем реестр на каждый запрос, чтобы renderer видел моды,
    // (де)установленные снаружи (напр. прод-лаунчером), без перезапуска
    // приложения. `refreshInstalled` пропускает чтение, пока летит наша
    // собственная install/uninstall операция.
    async () => (await mods.refreshInstalled()).map(toMutableInstalled),
    opts
  );
  registerInvoke(
    ModsContract.install,
    async ({ modId }) => {
      const result = await mods.install(modId);
      return {
        ok: result.ok,
        modId: result.modId,
        ...result.reason !== void 0 ? { reason: result.reason } : {},
        ...result.message !== void 0 ? { message: result.message } : {}
      };
    },
    opts
  );
  registerInvoke(
    ModsContract.uninstall,
    async ({ modId }) => {
      const result = await mods.uninstall(modId);
      return {
        ok: result.ok,
        modId: result.modId,
        ...result.reason !== void 0 ? { reason: result.reason } : {},
        ...result.message !== void 0 ? { message: result.message } : {}
      };
    },
    opts
  );
  registerInvoke(
    ModsContract.cancel,
    async () => {
      await mods.cancel();
    },
    opts
  );
  registerInvoke(
    ModsContract.refreshState,
    async () => (await mods.refreshState()).map(toMutableState),
    opts
  );
  registerInvoke(
    ModsContract.setReaction,
    async ({ modId, reaction }) => {
      const result = await mods.setReaction(modId, reaction);
      return { ok: result.ok, state: result.state.map(toMutableState) };
    },
    opts
  );
  registerInvoke(
    ModsContract.checkAndUpdate,
    async () => {
      const result = await mods.checkAndUpdate();
      return {
        updated: [...result.updated],
        removed: [...result.removed],
        failed: result.failed.map((f) => ({ id: f.id, reason: f.reason }))
      };
    },
    opts
  );
  mods.onProgress((progress) => {
    emitEventToAll(ModsContract.onProgress, progress);
  });
  mods.onInstalledChange((installed) => {
    emitEventToAll(ModsContract.onInstalledChange, installed.map(toMutableInstalled));
  });
  project.onChange((current) => {
    if (current !== null) {
      mods.invalidate();
    }
  });
  region.onChange(() => {
    mods.invalidate();
  });
  mods.onCatalogInvalidated(() => {
    emitEventToAll(ModsContract.onCatalogInvalidated, null);
  });
}
