import { z } from "zod";
import { MASTERLIST_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const ServerStatusSchema = z.enum(["online", "offline", "tech-works"]);

export const ServerSchema = z.object({
  id: z.string(),
  /**
   * Непрозрачный routing-токен из бэкендного masterlist'а (напр. `'W1fS6'`).
   * НЕ путать с `id` (человеческий slug вида `'ru15'`) — патчер передаёт
   * именно ЭТО как `serverId` в нативный аддон, и endpoint `/join/<slug>`
   * аутентифицирует/роутит по нему же.
   */
  benefitId: z.string(),
  name: z.string(),
  ip: z.string(),
  region: z.string(),
  country: z.string(),
  branch: z.string(),
  players: z.number().int().nonnegative(),
  status: ServerStatusSchema,
  isTest: z.boolean(),
  forBeginnersLauncher: z.boolean().optional(),
  showInLauncher: z.boolean(),
  seasonPassMultiplier: z.number().positive().optional(),
  // Проект сервера (`"ro"`/`"majestic"`) — по нему фильтруем список под проект.
  project: z.string().optional()
});

export const MasterlistSnapshotSchema = z.object({
  servers: z.array(ServerSchema),
  totalOnline: z.number().int().nonnegative(),
  fetchedAt: z.number()
});

export const MasterlistContract = {
  /**
   * Возвращает закэшированный снапшот. `null` — ни один успешный poll ещё
   * не приземлился: обычно сразу после логина или после первого выбора
   * проекта. UI трактует это как состояние загрузки.
   */
  getSnapshot: defineInvoke({
    channel: MASTERLIST_CHANNELS.getSnapshot,
    input: z.void(),
    output: MasterlistSnapshotSchema.nullable()
  }),
  /**
   * Принудительный refresh: мимо таймера поллинга, фетч прямо сейчас.
   * Юзается ручной кнопкой «обновить» на главной. На HTTP/сетевые сбои
   * бросает (IPC-конверт доносит их до маппера renderer'а).
   */
  refresh: defineInvoke({
    channel: MASTERLIST_CHANNELS.refresh,
    input: z.void(),
    output: MasterlistSnapshotSchema
  }),
  /** Бродкаст после каждого успешного poll'а (включая путь force-refresh). */
  onSnapshot: defineEvent({
    channel: MASTERLIST_CHANNELS.onSnapshot,
    payload: MasterlistSnapshotSchema
  })
};
