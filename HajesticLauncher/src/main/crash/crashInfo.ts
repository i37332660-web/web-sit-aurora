export const CRASH_INFO_FILE = "crashinfo.log";

export const CRASH_INFO_UNPARSEABLE = "crashinfo.unparseable";

export const CRASH_INFO_PENDING = "crashinfo.pending";

export const CRASH_DUMP_EXT = ".dmp";

export const LASTNODES_FILE = "lastnodes.bin";

export const LATEST_CRASH_LOG = "latest_crashdump.log";

export const CRASH_BUNDLE_NAME = "crashdump.zip";

export const CRASH_DUMP_BUNDLE_NAME = "crashdump.dmp";

export const CRASH_FOLDER = "crashdumps";

export function parseCrashInfo(raw) {
  const lines = raw.split(/\r?\n/).map((line) => line.trimEnd());
  if (lines.length < 17) return null;
  const altvBuild = Number.parseInt(lines[4] ?? "", 10);
  if (!Number.isFinite(altvBuild)) return null;
  const lastHostAddress = emptyToUndefined(lines[11]);
  const lastHostName = emptyToUndefined(lines[12]);
  const serverVersion = emptyToUndefined(lines[13]);
  const internalError = emptyToUndefined(lines[15]);
  return {
    discordId: lines[0] ?? "",
    rockstarSocialId: lines[1] ?? "",
    licenseHash: lines[2] ?? "",
    hardwareId: lines[3] ?? "",
    altvBuild,
    altvBranch: lines[5] ?? "",
    altvVersion: lines[6] ?? "",
    crashOffset: lines[7] ?? "",
    clientLogPath: lines[8] ?? "",
    gameState: lines[9] ?? "",
    uptimeMs: lines[10] ?? "",
    ...lastHostAddress !== void 0 ? { lastHostAddress } : {},
    ...lastHostName !== void 0 ? { lastHostName } : {},
    ...serverVersion !== void 0 ? { serverVersion } : {},
    crashedModule: lines[14] ?? "",
    ...internalError !== void 0 ? { internalError } : {},
    // alt:V пишет `'1'` для true, что угодно другое (`'0'` или пусто) —
    // false. Защитно: отсутствие поля трактуем как `false`.
    hasReconnected: (lines[16] ?? "0").trim() === "1"
  };
}

function emptyToUndefined(value) {
  if (value === void 0) return void 0;
  const trimmed = value.trim();
  return trimmed.length === 0 ? void 0 : trimmed;
}
