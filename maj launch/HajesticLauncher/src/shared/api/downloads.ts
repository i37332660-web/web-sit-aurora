import { z } from "zod";
import { DOWNLOADS_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const HashAlgoSchema = z.enum(["sha256", "sha1", "xxhash64"]);

export const DownloadFileSchema = z.object({
  // Относительный POSIX-путь — destRoot принудительно держится main-side
  // через `safePath`. NUL-байты режем уже здесь: в пути они невалидны
  // даже до нормализации.
  path: z.string().min(1).max(1024).refine((s) => !s.includes("\0"), { message: "path contains NUL byte" }),
  // URL обязан парситься. Не-https схемы загрузчик дополнительно
  // отвергает в рантайме.
  url: z.url(),
  size: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  // Hex-строка; длину под конкретный hash-алгоритм проверяют в месте использования.
  hash: z.string().min(8).max(128).regex(/^[a-f0-9]+$/i, "hash must be lowercase hex"),
  hashAlgo: HashAlgoSchema
});

export const DownloadManifestSchema = z.object({
  version: z.string().min(1).max(128),
  files: z.array(DownloadFileSchema).max(1e5)
});

export const DownloadProgressSchema = z.object({
  bytesDownloaded: z.number().nonnegative(),
  bytesTotal: z.number().nonnegative(),
  fraction: z.number(),
  bytesPerSecond: z.number().nonnegative(),
  // Nullable: `null` = «скорость неизвестна → ETA пока не посчитать».
  // См. док `DownloadProgress.etaSeconds` в `shared/api/downloads.ts`.
  etaSeconds: z.number().nullable(),
  currentFileIndex: z.number().int().nonnegative(),
  totalFiles: z.number().int().nonnegative(),
  currentFilePath: z.string(),
  verifying: z.boolean()
});

export const DownloadFailureSchema = z.enum([
  "network",
  "http-status",
  "hash-mismatch",
  "size-mismatch",
  "disk-error",
  "disk-space",
  "cancelled",
  "invalid-input"
]);

export const DownloadCompletionSchema = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true) }),
  z.object({
    ok: z.literal(false),
    reason: DownloadFailureSchema,
    failedFile: z.string().optional(),
    message: z.string(),
    requiredBytes: z.number().nonnegative().optional(),
    freeBytes: z.number().nonnegative().optional()
  })
]);

export const DownloadsContract = {
  start: defineInvoke({
    channel: DOWNLOADS_CHANNELS.start,
    input: z.object({
      manifest: DownloadManifestSchema,
      // Renderer сам destRoot не сочиняет — он приходит из локации,
      // которой владеет сервис (GameInstallService.get().path или папка
      // модов). Параметром он остаётся затем, чтобы один сервис качал
      // и моды, и игру без зашитого допущения. Defence-in-depth:
      // `safePath` применяется пофайлово относительно этого корня,
      // так что даже при странном значении от злонамеренного renderer'а
      // отдельные файлы за корень не вылезут.
      destRoot: z.string().min(1).max(4096)
    }),
    output: z.void()
  }),
  cancel: defineInvoke({
    channel: DOWNLOADS_CHANNELS.cancel,
    input: z.void(),
    output: z.void()
  }),
  onProgress: defineEvent({
    channel: DOWNLOADS_CHANNELS.onProgress,
    payload: DownloadProgressSchema
  }),
  onComplete: defineEvent({
    channel: DOWNLOADS_CHANNELS.onComplete,
    payload: DownloadCompletionSchema
  })
};
