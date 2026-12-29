import { z } from "zod";
import { GAME_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const PatcherPhaseSchema = z.enum([
  "checking_processes",
  "validating_platform",
  "starting_game",
  "injecting_launcher",
  "waiting_for_process",
  "injecting_dll",
  "waiting_for_window",
  "validating_mods"
]);

export const GameLaunchFailureSchema = z.enum([
  "no-install",
  "install-invalid",
  "gta-enhanced",
  "no-auth",
  "gta-path-blocked",
  "game-folder-failed",
  "manifest-error",
  "cdn-token",
  "download-failed",
  "connect-info-failed",
  "server-files-failed",
  "backup-failed",
  "backup-drm-mismatch",
  "launcher-busy",
  "injection-blocked",
  "timeout",
  "patcher-error",
  "disk-space",
  "permissions-failed",
  "unknown"
]);

export const GameStateSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("idle") }),
  z.object({ kind: z.literal("preflight"), serverId: z.string() }),
  z.object({ kind: z.literal("downloading"), serverId: z.string() }),
  z.object({ kind: z.literal("preparingBackup"), serverId: z.string() }),
  z.object({ kind: z.literal("serverConnect"), serverId: z.string() }),
  z.object({ kind: z.literal("serverFiles"), serverId: z.string() }),
  z.object({
    kind: z.literal("patching"),
    serverId: z.string(),
    phase: PatcherPhaseSchema
  }),
  z.object({ kind: z.literal("running"), serverId: z.string() }),
  z.object({ kind: z.literal("exited"), serverId: z.string(), success: z.boolean() }),
  z.object({
    kind: z.literal("failed"),
    serverId: z.string(),
    reason: GameLaunchFailureSchema,
    message: z.string()
  })
]);

export const GameContract = {
  play: defineInvoke({
    channel: GAME_CHANNELS.play,
    input: z.object({
      // Ограниченные длины — defence-in-depth поверх собственной валидации
      // masterlist'а. Серверные id там — короткие алфавитно-цифровые slug'и;
      // потолок 128 покрывает любой реалистичный формат.
      serverId: z.string().min(1).max(128),
      serverIp: z.string().min(1).max(256),
      serverName: z.string().min(1).max(256),
      // Ветка билда — буквы/цифры + дефис, 1-32 символа. Жёсткий regex
      // означает, что злонамеренный ответ masterlist'а не отравит CDN-URL
      // traversal'ом `../..`: ограниченный набор символов не может дать `/`.
      // Фоллбека здесь НЕТ — вызывающая сторона (renderer) обязана сама
      // подставить `'release'`, если masterlist вернул пусто: жёстко
      // ограниченная схема пустую строку всё равно отвергнет.
      serverBranch: z.string().min(1).max(32).regex(/^[a-z0-9-]+$/i, "branch must be alphanumeric with dashes only"),
      // ТЗ: dev-тумблер «debug» действует только на ТЕСТОВЫХ серверах —
      // эффективное значение гейтится при запуске, сам тумблер не сбрасывается.
      serverIsTest: z.boolean()
    }),
    output: z.void()
  }),
  cancel: defineInvoke({
    channel: GAME_CHANNELS.cancel,
    input: z.void(),
    output: z.void()
  }),
  getState: defineInvoke({
    channel: GAME_CHANNELS.getState,
    input: z.void(),
    output: GameStateSchema
  }),
  isProcessAlive: defineInvoke({
    channel: GAME_CHANNELS.isProcessAlive,
    input: z.void(),
    output: z.boolean()
  }),
  killProcesses: defineInvoke({
    channel: GAME_CHANNELS.killProcesses,
    input: z.void(),
    output: z.void()
  }),
  onState: defineEvent({
    channel: GAME_CHANNELS.onState,
    payload: GameStateSchema
  })
};
