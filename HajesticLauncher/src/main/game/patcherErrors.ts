export function mapPatcherError(rawError) {
  switch (rawError) {
    case "ERR_FAILED_TO_PATCH_LAUNCHER":
      return { reason: "launcher-busy", message: rawError };
    case "ERR_INJECTION_FAILED":
      return { reason: "injection-blocked", message: rawError };
    case "ERR_TIMEOUT":
      return { reason: "timeout", message: rawError };
    case "ERR_PATCHER_CRASH":
      return { reason: "patcher-error", message: rawError };
    case "ERR_PATCHER_BACKUP_PATH":
      return { reason: "patcher-error", message: rawError };
    case "ERR_WORKER_BAD_INPUT":
    case "ERR_WORKER_BAD_OUTPUT":
      return { reason: "patcher-error", message: rawError };
    case "FORCE_GAME_STOP":
      return { reason: "patcher-error", message: "cancelled" };
    default:
      return {
        reason: "patcher-error",
        // Сырую строку аддона сохраняем для диагностики, но на пустую
        // подставляем дружелюбный дефолт.
        message: rawError.length > 0 ? rawError : "patcher reported failure"
      };
  }
}
