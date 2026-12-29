import { z } from "zod";
import { RegionSchema } from "../env/region";
import { SYSTEM_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const SystemContract = {
  /**
   * Открывает внешний URL в системном браузере. Через allowlist хэндлера
   * проходят только https/mailto — см. handlers/system.handlers.ts.
   */
  openExternal: defineInvoke({
    channel: SYSTEM_CHANNELS.openExternal,
    input: z.object({ url: z.url() }),
    output: z.void()
  }),
  copyToClipboard: defineInvoke({
    channel: SYSTEM_CHANNELS.copyToClipboard,
    input: z.object({ text: z.string().max(1e5) }),
    output: z.void()
  }),
  /** Текущий регион (может отличаться от закэшированного в renderer'е, если сработал clamping). */
  getRegion: defineInvoke({
    channel: SYSTEM_CHANNELS.getRegion,
    input: z.void(),
    output: RegionSchema
  }),
  /**
   * Ставит активный регион. Возвращает эффективный регион после clamping'а —
   * на канале `latest` `'test'` молча сворачивается обратно в `'ru'`.
   */
  setRegion: defineInvoke({
    channel: SYSTEM_CHANNELS.setRegion,
    input: z.object({ region: RegionSchema }),
    output: RegionSchema
  }),
  /** Event: бродкастится на каждую смену региона (включая clamping на старте). */
  onRegion: defineEvent({
    channel: SYSTEM_CHANNELS.onRegion,
    payload: RegionSchema
  }),
  /**
   * Открывает фиксированную user-data поддиректорию в файловом менеджере.
   * Renderer шлёт только enum-тег — main сам резолвит его в реальный путь,
   * гарантированно лежащий под `userData` (или настроенной папкой игры).
   * `true` при успехе, `false` если цели на диске ещё нет.
   */
  openUserFolder: defineInvoke({
    channel: SYSTEM_CHANNELS.openUserFolder,
    input: z.object({
      folder: z.enum(["logs", "multiplayer", "mods", "graphicsMods", "crashdumps", "gameFolder"])
    }),
    output: z.boolean()
  }),
  /**
   * Системный диалог выбора папки. Возвращает выбранный абсолютный путь
   * или `null`, если диалог отменили. `defaultPath` лишь задаёт стартовую
   * папку диалога — никакого доступа к ФС по нему не происходит.
   */
  chooseDirectory: defineInvoke({
    channel: SYSTEM_CHANNELS.chooseDirectory,
    input: z.object({ defaultPath: z.string().min(1).max(4096) }).optional(),
    output: z.string().nullable()
  })
};
