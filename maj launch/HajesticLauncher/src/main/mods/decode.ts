import { z } from "zod";
import { ModCatalogSchema, ModCategoriesSchema, ModIdSchema, ModManifestSchema } from "./schemas";

export function decodeCatalog(raw) {
  const result = ModCatalogSchema.safeParse(raw);
  if (!result.success) return null;
  return result.data.map((entry) => {
    const tagSet = new Set((entry.tags ?? []).map((t) => t.toLowerCase()));
    const name = entry.name ?? entry.title;
    const downloads = entry.downloads ?? entry.downloadsCount;
    const likes = entry.likes ?? entry.likesCount;
    const isNew = entry.isNew ?? entry.new ?? (tagSet.has("new") ? true : void 0);
    const isPopular = entry.isPopular ?? entry.popular ?? (tagSet.has("popular") ? true : void 0);
    const createdAt = entry.createdAt ?? entry.addedAt;
    return {
      id: entry.id,
      category: entry.category,
      unsupportedMods: entry.unsupportedMods,
      imgs: entry.imgs ?? entry.images ?? [],
      author: entry.author,
      parameters: entry.parameters.map((p) => ({
        id: p.id,
        isBase: p.isBase,
        imgUrl: p.imgUrl,
        unsupportedMods: p.unsupportedMods,
        ...p.title !== void 0 ? { title: p.title } : {},
        ...p.description !== void 0 ? { description: p.description } : {},
        mods: p.mods.map((s) => ({
          id: s.id,
          imgUrl: s.imgUrl,
          unsupportedMods: s.unsupportedMods,
          ...s.title !== void 0 ? { title: s.title } : {},
          ...s.description !== void 0 ? { description: s.description } : {}
        }))
      })),
      ...name !== void 0 ? { name } : {},
      ...entry.categoryTitle !== void 0 ? { categoryTitle: entry.categoryTitle } : {},
      ...entry.description !== void 0 ? { description: entry.description } : {},
      ...downloads !== void 0 ? { downloads } : {},
      ...likes !== void 0 ? { likes } : {},
      ...isNew !== void 0 ? { isNew } : {},
      ...isPopular !== void 0 ? { isPopular } : {},
      ...createdAt !== void 0 ? { createdAt } : {}
    };
  });
}

const ModUserStateSchema = z.object({
  modId: ModIdSchema,
  reaction: z.enum(["like", "dislike"]).nullable().default(null).catch(null),
  everInstalled: z.boolean().default(false).catch(false)
}).loose();

export function decodeModsState(raw) {
  if (!Array.isArray(raw)) return null;
  const out = [];
  for (const item of raw) {
    const parsed = ModUserStateSchema.safeParse(item);
    if (parsed.success) {
      out.push({
        modId: parsed.data.modId,
        reaction: parsed.data.reaction,
        everInstalled: parsed.data.everInstalled
      });
    }
  }
  return out;
}

export function decodeCategories(raw) {
  const result = ModCategoriesSchema.safeParse(raw);
  if (!result.success) return null;
  return result.data.map((c, index) => ({
    // Канонический id = слаг `name` (это же значение мода в `mod.category` и
    // ключ i18n `mods.categories.<slug>`), иначе числовой `id`. Старый CDN шлёт
    // `{id: 1, name: "packs"}` — без этого id="1" не мэтчил бы `mod.category` в
    // фильтре и не доходил бы до i18n (categoryLabel рендерил бы сырой слаг).
    id: c.name ?? c.id,
    // Слаг заодно и лейбл последней надежды; renderer всё равно прогоняет его
    // через modText.category() для i18n-фоллбеков.
    title: c.title ?? c.name ?? c.id,
    position: c.position ?? index
  })).sort((a, b) => a.position - b.position);
}

export function decodeManifest(raw) {
  const result = ModManifestSchema.safeParse(raw);
  if (!result.success) {
    return { ok: false, issue: result.error.issues[0]?.message ?? "unknown" };
  }
  return { ok: true, manifest: result.data };
}

export function manifestKeysAreConsistent(manifest) {
  const sizes = Object.keys(manifest.sizeList);
  const hashes = Object.keys(manifest.hashList);
  if (sizes.length !== hashes.length) return false;
  for (const key of sizes) {
    if (!(key in manifest.hashList)) return false;
  }
  return true;
}

export function buildDownloadManifest(version, sizeList, hashList, fileBaseUrl) {
  return {
    version,
    files: Object.keys(sizeList).map((filename) => {
      const size = sizeList[filename] ?? 0;
      const hash = hashList[filename] ?? "";
      const safeSegments = filename.split("/").map((s) => encodeURIComponent(s)).join("/");
      return {
        path: filename,
        url: fileBaseUrl + safeSegments,
        size,
        hash: hash.toLowerCase(),
        hashAlgo: "sha1"
      };
    })
  };
}

export function isInstalledModShape(value) {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value;
  if (typeof candidate["id"] !== "string") return false;
  if (typeof candidate["filename"] !== "string") return false;
  if (typeof candidate["hash"] !== "string") return false;
  if (typeof candidate["size"] !== "number") return false;
  if (typeof candidate["version"] !== "string") return false;
  return true;
}

export function collectInstallTargets(catalog) {
  const map = /* @__PURE__ */ new Map();
  for (const mod of catalog) {
    if (mod.parameters.length === 0) {
      map.set(mod.id, mod.unsupportedMods);
      continue;
    }
    for (const param of mod.parameters) {
      const merged = [...mod.unsupportedMods, ...param.unsupportedMods];
      if (param.mods.length === 0) {
        map.set(param.id, merged);
      } else {
        for (const sub of param.mods) map.set(sub.id, [...merged, ...sub.unsupportedMods]);
      }
    }
  }
  return map;
}

export function reconcileInstalled(installed, exists) {
  const kept = [];
  const dropped = [];
  for (const mod of installed) {
    if (exists(mod.filename)) {
      kept.push(mod);
    } else {
      dropped.push(mod.id);
    }
  }
  return { kept, dropped };
}
