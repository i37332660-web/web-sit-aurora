import { z } from "zod";
import { MODS_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const ModImageSchema = z.object({
  id: z.string().min(1).max(64),
  url: z.string().max(2048)
});

export const ModSocialSchema = z.object({
  id: z.string().min(1).max(64),
  url: z.string().max(2048)
});

export const ModAuthorSchema = z.object({
  name: z.string().min(1).max(128),
  social: z.array(ModSocialSchema).max(32)
});

export const ModVariantSchema = z.object({
  id: z.string().min(1).max(64),
  imgUrl: z.string().nullable(),
  title: z.string().min(1).max(128).optional(),
  description: z.string().max(2048).optional(),
  unsupportedMods: z.array(z.string().min(1).max(64)).max(64)
});

export const ModParameterSchema = z.object({
  id: z.string().min(1).max(64),
  isBase: z.boolean(),
  imgUrl: z.string().nullable(),
  title: z.string().min(1).max(128).optional(),
  description: z.string().max(2048).optional(),
  unsupportedMods: z.array(z.string().min(1).max(64)).max(64),
  mods: z.array(ModVariantSchema).max(64)
});

export const ModSchema = z.object({
  id: z.string().min(1).max(64),
  category: z.string().min(1).max(64),
  categoryTitle: z.string().min(1).max(128).optional(),
  unsupportedMods: z.array(z.string().min(1).max(64)).max(64),
  imgs: z.array(ModImageSchema).max(32),
  author: ModAuthorSchema.nullable(),
  parameters: z.array(ModParameterSchema).max(64),
  name: z.string().min(1).max(128).optional(),
  description: z.string().max(2048).optional(),
  downloads: z.number().int().nonnegative().optional(),
  likes: z.number().int().nonnegative().optional(),
  isNew: z.boolean().optional(),
  isPopular: z.boolean().optional(),
  createdAt: z.string().max(64).optional()
});

export const ModReactionSchema = z.enum(["like", "dislike"]).nullable();

export const ModUserStateSchema = z.object({
  modId: z.string().min(1).max(64),
  reaction: ModReactionSchema,
  everInstalled: z.boolean()
});

export const ModCategorySchema = z.object({
  id: z.string().min(1).max(64),
  title: z.string().min(1).max(128),
  position: z.number().int()
});

export const InstalledModSchema = z.object({
  id: z.string().min(1).max(64),
  filename: z.string().min(1).max(256),
  hash: z.string().min(1).max(128),
  size: z.number().int().nonnegative(),
  version: z.string().min(1).max(64)
});

export const ModInstallProgressSchema = z.object({
  modId: z.string().min(1).max(64),
  bytesDownloaded: z.number().nonnegative(),
  bytesTotal: z.number().nonnegative(),
  fraction: z.number()
});

export const ModInstallFailureSchema = z.enum([
  "catalog-missing",
  "unknown-mod",
  "conflict",
  "manifest-error",
  "download-failed",
  "disk-space",
  "fs-error",
  "game-running"
]);

export const ModInstallResultSchema = z.object({
  ok: z.boolean(),
  modId: z.string().min(1).max(64),
  reason: ModInstallFailureSchema.optional(),
  message: z.string().max(1024).optional()
});

export const ModUninstallResultSchema = z.object({
  ok: z.boolean(),
  modId: z.string().min(1).max(64),
  reason: z.enum(["game-running", "fs-error"]).optional(),
  message: z.string().max(1024).optional()
});

export const ModUpdateResultSchema = z.object({
  updated: z.array(z.string().min(1).max(64)).max(2e3),
  removed: z.array(z.string().min(1).max(64)).max(2e3),
  failed: z.array(
    z.object({
      id: z.string().min(1).max(64),
      reason: z.string().max(512)
    })
  ).max(2e3)
});

export const ModIdInputSchema = z.object({ modId: z.string().min(1).max(64) });

export const ModsContract = {
  listCatalog: defineInvoke({
    channel: MODS_CHANNELS.listCatalog,
    input: z.void(),
    output: z.array(ModSchema).max(2e3)
  }),
  refreshCatalog: defineInvoke({
    channel: MODS_CHANNELS.refreshCatalog,
    input: z.void(),
    output: z.array(ModSchema).max(2e3)
  }),
  listCategories: defineInvoke({
    channel: MODS_CHANNELS.listCategories,
    input: z.void(),
    output: z.array(ModCategorySchema).max(500)
  }),
  refreshCategories: defineInvoke({
    channel: MODS_CHANNELS.refreshCategories,
    input: z.void(),
    output: z.array(ModCategorySchema).max(500)
  }),
  listInstalled: defineInvoke({
    channel: MODS_CHANNELS.listInstalled,
    input: z.void(),
    output: z.array(InstalledModSchema).max(2e3)
  }),
  install: defineInvoke({
    channel: MODS_CHANNELS.install,
    input: ModIdInputSchema,
    output: ModInstallResultSchema
  }),
  uninstall: defineInvoke({
    channel: MODS_CHANNELS.uninstall,
    input: ModIdInputSchema,
    output: ModUninstallResultSchema
  }),
  cancel: defineInvoke({
    channel: MODS_CHANNELS.cancel,
    input: z.void(),
    output: z.void()
  }),
  checkAndUpdate: defineInvoke({
    channel: MODS_CHANNELS.checkAndUpdate,
    input: z.void(),
    output: ModUpdateResultSchema
  }),
  refreshState: defineInvoke({
    channel: MODS_CHANNELS.refreshState,
    input: z.void(),
    output: z.array(ModUserStateSchema).max(2e3)
  }),
  setReaction: defineInvoke({
    channel: MODS_CHANNELS.setReaction,
    input: z.object({
      modId: z.string().min(1).max(64),
      reaction: ModReactionSchema
    }),
    output: z.object({
      ok: z.boolean(),
      state: z.array(ModUserStateSchema).max(2e3)
    })
  }),
  onProgress: defineEvent({
    channel: MODS_CHANNELS.onProgress,
    payload: ModInstallProgressSchema
  }),
  onInstalledChange: defineEvent({
    channel: MODS_CHANNELS.onInstalledChange,
    payload: z.array(InstalledModSchema).max(2e3)
  }),
  onCatalogInvalidated: defineEvent({
    channel: MODS_CHANNELS.onCatalogInvalidated,
    // Чисто сигнальный event — шина требует схему payload'а,
    // поэтому возим явный `null`.
    payload: z.null()
  })
};
