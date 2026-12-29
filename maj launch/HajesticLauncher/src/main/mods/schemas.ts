import { z } from "zod";

export const ModIdSchema = z.string().min(1).max(64).regex(/^[a-z0-9_-]+$/i, "mod id must be alphanumeric + dash/underscore only");

const HttpsUrlSchema = z.url().refine((u) => u.startsWith("https://"), { message: "url must be https" });

const ModImageSchema = z.object({
  // На wire `id` у картинок числовой, у соцссылок строковый — приводим
  // оба к строке, чтобы у renderer'а был один стабильный тип ключа.
  id: z.union([z.string(), z.number()]).transform((v) => String(v)),
  url: HttpsUrlSchema
});

const ModSocialSchema = z.object({
  id: z.union([z.string(), z.number()]).transform((v) => String(v)),
  url: HttpsUrlSchema
});

const ModAuthorSchema = z.object({
  name: z.string().min(1).max(128),
  social: z.array(ModSocialSchema).max(32).default([]).catch([])
});

const ModVariantSchema = z.object({
  id: ModIdSchema,
  imgUrl: HttpsUrlSchema.nullable().default(null).catch(null),
  title: z.string().min(1).max(128).optional().catch(void 0),
  description: z.string().max(2048).optional().catch(void 0),
  unsupportedMods: z.array(ModIdSchema).max(64).default([]).catch([])
}).loose();

const ModParameterSchema = z.object({
  id: ModIdSchema,
  isBase: z.boolean().default(false),
  imgUrl: HttpsUrlSchema.nullable().default(null).catch(null),
  title: z.string().min(1).max(128).optional().catch(void 0),
  description: z.string().max(2048).optional().catch(void 0),
  // unsupportedMods может называть категорию (например, "bigmaps") —
  // форма та же, что у id мода, так что ModIdSchema её принимает.
  // Категорийная форма значит «конфликтует с КАЖДЫМ модом категории» и
  // раскрывается на проверке (см. shared/utils/modConflicts.ts).
  unsupportedMods: z.array(ModIdSchema).max(64).default([]).catch([]),
  mods: z.array(ModVariantSchema).max(64).default([]).catch([])
}).loose();

const ModEntrySchema = z.object({
  id: ModIdSchema,
  category: z.string().min(1).max(64).default("uncategorized"),
  // Локализованное имя категории, приезжающее прямо на моде (Mods API).
  categoryTitle: z.string().min(1).max(128).optional().catch(void 0),
  unsupportedMods: z.array(ModIdSchema).max(64).default([]),
  // Богатая метадата для renderer'а (детальная вьюха). Каждая —
  // устойчивая: битое/отсутствующее значение деградирует в пусто/null,
  // а не валит запись целиком. Медиа-массив на старом CDN зовётся
  // `imgs`, на Mods API — `images`; читаем оба, предпочитаем `imgs`
  // (мерж в decodeCatalog).
  imgs: z.array(ModImageSchema).max(32).optional().catch(void 0),
  images: z.array(ModImageSchema).max(32).optional().catch(void 0),
  author: ModAuthorSchema.nullable().default(null).catch(null),
  parameters: z.array(ModParameterSchema).max(64).catch([]),
  // В list.json старого лаунчера нет имени/описания; читаем их
  // оппортунистически на случай будущего каталога, иначе UI падает на
  // `id`. Mods API отдаёт локализованный `title` (ориг
  // getModTitleById) — читаем оба.
  name: z.string().min(1).max(128).optional(),
  title: z.string().min(1).max(128).optional().catch(void 0),
  description: z.string().max(2048).optional(),
  // ── Счётчики активности + кураторские флаги ─────────────────────
  // Бэкенд раскатывает их независимо от лаунчера, и точные имена полей
  // на момент интеграции не были зафиксированы — читаем все
  // правдоподобные кандидаты. `.catch(undefined)` везде: неверный ТИП
  // деградирует в «поля нет», а не выкидывает мод (или весь каталог) —
  // UI просто прячет то, по чему нет данных.
  downloads: z.number().int().nonnegative().optional().catch(void 0),
  downloadsCount: z.number().int().nonnegative().optional().catch(void 0),
  likes: z.number().int().nonnegative().optional().catch(void 0),
  likesCount: z.number().int().nonnegative().optional().catch(void 0),
  isNew: z.boolean().optional().catch(void 0),
  new: z.boolean().optional().catch(void 0),
  isPopular: z.boolean().optional().catch(void 0),
  popular: z.boolean().optional().catch(void 0),
  createdAt: z.string().max(64).optional().catch(void 0),
  addedAt: z.string().max(64).optional().catch(void 0),
  tags: z.array(z.string().max(64)).max(32).optional().catch(void 0)
}).loose();

export const ModCatalogSchema = z.array(ModEntrySchema).max(2e3);

const ModCategorySchema = z.object({
  id: z.union([z.string().min(1).max(64), z.number().int()]).transform((v) => String(v)),
  title: z.string().min(1).max(128).optional().catch(void 0),
  name: z.string().min(1).max(128).optional().catch(void 0),
  position: z.number().int().optional().catch(void 0)
}).loose();

export const ModCategoriesSchema = z.array(ModCategorySchema).max(500);

const FilenameSchema = z.string().min(1).max(256).refine((s) => !s.includes("\0"), { message: "filename contains NUL byte" });

const Sha1HashSchema = z.string().regex(/^[a-f0-9]{40}$/i, "expected 40-char SHA-1 hex");

export const ModManifestSchema = z.object({
  version: z.string().min(1).max(64),
  sizeList: z.record(FilenameSchema, z.number().int().nonnegative()),
  hashList: z.record(FilenameSchema, Sha1HashSchema)
});
