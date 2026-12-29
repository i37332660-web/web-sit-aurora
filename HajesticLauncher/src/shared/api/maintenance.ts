import { z } from "zod";
import { MAINTENANCE_CHANNELS } from "../ipc/channels";
import { defineInvoke } from "../ipc/contract";

export const MaintenanceContract = {
  /** Удаляет бэкапы и temp-данные внутри общей Multiplayer-директории. */
  clearCache: defineInvoke({
    channel: MAINTENANCE_CHANNELS.clearCache,
    input: z.void(),
    output: z.void()
  }),
  /** Сносит дисковый кэш UI-ассетов (`<userData>/asset-cache`) — безвредно, перекачаются. */
  clearAssetCache: defineInvoke({
    channel: MAINTENANCE_CHANNELS.clearAssetCache,
    input: z.void(),
    output: z.void()
  }),
  /**
   * Чинит NTFS-права на игровых папках (с элевацией — показывает UAC).
   * Падает ошибкой, если юзер отклонил элевацию или команда не прошла.
   */
  fixPermissions: defineInvoke({
    channel: MAINTENANCE_CHANNELS.fixPermissions,
    input: z.void(),
    output: z.void()
  }),
  /** Сносит hash-кэш — следующий запуск перепроверит все файлы игры заново. */
  forceReverify: defineInvoke({
    channel: MAINTENANCE_CHANNELS.forceReverify,
    input: z.void(),
    output: z.void()
  })
};
