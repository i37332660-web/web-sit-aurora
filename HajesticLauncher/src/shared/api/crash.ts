import { z } from "zod";
import { CRASH_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const CrashUploadedEventSchema = z.object({
  eventId: z.string().min(1).max(64),
  crashedModule: z.string().max(256),
  serverName: z.string().max(128),
  crashOffset: z.string().max(32),
  // Свежий краш (relaunch с `-crash` / выход из игры этой сессии) → рендерер
  // кажет полноэкранный оверлей. `false` — фоновый бэклог-скан на старте
  // (stale-дамп с прошлой сессии) → тихий тост, оверлеем не пугаем.
  fresh: z.boolean()
});

export const CrashScanResultSchema = z.object({
  processed: z.number().int().nonnegative().max(1e3),
  uploaded: z.number().int().nonnegative().max(1e3),
  skipped: z.number().int().nonnegative().max(1e3),
  eventIds: z.array(z.string().min(1).max(64)).max(1e3)
});

export const CrashContract = {
  scanNow: defineInvoke({
    channel: CRASH_CHANNELS.scanNow,
    input: z.void(),
    output: CrashScanResultSchema
  }),
  // Renderer никогда не видит пути крэш-файлов — спрашивает по enum'у,
  // а main сам резолвит и открывает локацию.
  openCrashLocation: defineInvoke({
    channel: CRASH_CHANNELS.openCrashLocation,
    input: z.object({ target: z.enum(["logs", "gameFolder", "reportFile"]) }),
    output: z.boolean()
  }),
  onCrashUploaded: defineEvent({
    channel: CRASH_CHANNELS.onCrashUploaded,
    payload: CrashUploadedEventSchema
  })
};
