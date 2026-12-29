import { z } from "zod";
import { GAME_FOLDER_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const GameFolderSnapshotSchema = z.object({
  disk: z.string().min(2).max(4).nullable(),
  folder: z.string().min(1).max(4096).nullable(),
  // True, когда диск реально выбран (setDisk / миграция с прода);
  // молча принятый дефолт — false, на этом держится гейт первого запуска.
  chosen: z.boolean()
});

export const GameFolderSetResultSchema = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true), snapshot: GameFolderSnapshotSchema }),
  z.object({
    ok: z.literal(false),
    reason: z.enum(["invalid-format", "disk-not-found", "disk-not-writable"])
  })
]);

export const DiskInputSchema = z.object({
  disk: z.string().min(2).max(2).regex(/^[A-Za-z]:$/, 'expected pattern like "D:"')
});

export const MigrationPlanSchema = z.object({
  filesExist: z.boolean(),
  totalBytes: z.number().nonnegative(),
  freeBytes: z.number().nonnegative().nullable(),
  fits: z.boolean()
});

export const MigrationResultSchema = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true), migrated: z.boolean() }),
  z.object({
    ok: z.literal(false),
    reason: z.enum([
      "in-progress",
      "invalid-disk",
      "disk-space",
      "dest-not-writable",
      "copy-failed",
      "cancelled",
      "switch-failed"
    ]),
    message: z.string().max(1024).optional(),
    requiredBytes: z.number().nonnegative().optional(),
    freeBytes: z.number().nonnegative().optional()
  })
]);

export const MigrationProgressSchema = z.object({
  copiedBytes: z.number().nonnegative(),
  totalBytes: z.number().nonnegative(),
  fraction: z.number().min(0).max(1),
  bytesPerSecond: z.number().nonnegative()
});

export const GameFolderContract = {
  get: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.get,
    input: z.void(),
    output: GameFolderSnapshotSchema
  }),
  setDisk: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.setDisk,
    input: DiskInputSchema,
    output: GameFolderSetResultSchema
  }),
  listDisks: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.listDisks,
    input: z.void(),
    // Main-side прощупывает A:–Z: и возвращает доступные, в верхнем регистре.
    output: z.array(z.string().regex(/^[A-Z]:$/)).max(26)
  }),
  listInstallableDisks: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.listInstallableDisks,
    input: z.void(),
    output: z.array(
      z.object({
        disk: z.string().regex(/^[A-Z]:$/),
        freeBytes: z.number().nonnegative().nullable(),
        suitable: z.boolean(),
        isSystem: z.boolean(),
        installed: z.boolean()
      })
    ).max(26)
  }),
  onChange: defineEvent({
    channel: GAME_FOLDER_CHANNELS.onChange,
    payload: GameFolderSnapshotSchema
  }),
  migrationPlan: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.migrationPlan,
    input: DiskInputSchema,
    output: MigrationPlanSchema
  }),
  migrationStart: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.migrationStart,
    input: DiskInputSchema,
    output: MigrationResultSchema
  }),
  migrationCancel: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.migrationCancel,
    input: z.void(),
    output: z.void()
  }),
  migrationPending: defineInvoke({
    channel: GAME_FOLDER_CHANNELS.migrationPending,
    input: z.void(),
    output: z.object({
      fromDisk: z.string().regex(/^[A-Z]:$/),
      toDisk: z.string().regex(/^[A-Z]:$/)
    }).nullable()
  }),
  onMigrationProgress: defineEvent({
    channel: GAME_FOLDER_CHANNELS.onMigrationProgress,
    payload: MigrationProgressSchema
  })
};
