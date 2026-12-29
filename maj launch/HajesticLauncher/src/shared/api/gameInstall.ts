import { z } from "zod";
import { GAME_INSTALL_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const InstallSourceSchema = z.enum(["steam", "epic", "rockstar", "custom"]);

export const DetectedInstallSchema = z.object({
  source: InstallSourceSchema,
  // `path` дальше не ужимаем — `safePath` и нативные FS-проверки живут
  // внутри сервиса. Отбрасывать «странные» абсолютные пути на уровне
  // схемы — значит зря резать валидные виндовые буквы дисков.
  path: z.string().min(1)
});

export const ValidationFailureSchema = z.enum([
  "invalid-input",
  "not-found",
  "no-executable",
  "corrupted",
  "enhanced-version",
  "insufficient-disk-space"
]);

export const ValidationResultSchema = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true) }),
  z.object({ ok: z.literal(false), reason: ValidationFailureSchema })
]);

export const DetectedInstallOrNullSchema = DetectedInstallSchema.nullable();

export const GameInstallContract = {
  detect: defineInvoke({
    channel: GAME_INSTALL_CHANNELS.detect,
    input: z.void(),
    output: z.array(DetectedInstallSchema)
  }),
  validate: defineInvoke({
    channel: GAME_INSTALL_CHANNELS.validate,
    // Потолок длины пути — всё что больше 4 КиБ либо мусор, либо попытка
    // выжрать память в нормализации пути. Реальные виндовые пути по
    // умолчанию упираются в MAX_PATH (260); оставляем запас под long-path
    // opt-in (32 КиБ), но границу всё равно держим.
    input: z.object({ path: z.string().min(1).max(4096) }),
    output: ValidationResultSchema
  }),
  setPath: defineInvoke({
    channel: GAME_INSTALL_CHANNELS.setPath,
    input: z.object({
      path: z.string().min(1).max(4096),
      source: InstallSourceSchema
    }),
    output: ValidationResultSchema
  }),
  get: defineInvoke({
    channel: GAME_INSTALL_CHANNELS.get,
    input: z.void(),
    output: DetectedInstallOrNullSchema
  }),
  clear: defineInvoke({
    channel: GAME_INSTALL_CHANNELS.clear,
    input: z.void(),
    output: z.void()
  }),
  /** Бродкаст: летит на каждый успешный setPath / clear с новым состоянием. */
  onChange: defineEvent({
    channel: GAME_INSTALL_CHANNELS.onChange,
    payload: DetectedInstallOrNullSchema
  })
};
