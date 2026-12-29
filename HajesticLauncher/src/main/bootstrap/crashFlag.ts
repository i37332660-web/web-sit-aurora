const CRASH_ARGV_FLAG = "-crash";

export function argvHasCrashFlag(argv) {
  return argv.includes(CRASH_ARGV_FLAG);
}
