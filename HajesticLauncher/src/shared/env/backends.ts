/**
 * Backend origins, overridable from the environment.
 *
 * The shipped launcher hard-codes the production hosts. Keeping them behind
 * these helpers lets a local backend (see `server/`) stand in without touching
 * any call site: set MAJESTIC_API_BASE and friends before launching.
 */

function envBase(name) {
  const raw = process.env[name];
  return typeof raw === "string" && raw.length > 0 ? raw.replace(/\/+$/, "") : null;
}

const API_OVERRIDE = envBase("MAJESTIC_API_BASE");
const MODS_OVERRIDE = envBase("MAJESTIC_MODS_API_BASE");
const CDN_OVERRIDE = envBase("MAJESTIC_CDN_BASE");
const MP_OVERRIDE = envBase("MAJESTIC_MP_BASE");

export const API_BASES = {
  main: API_OVERRIDE ?? "https://api.majestic-files.net",
  mirror: API_OVERRIDE ?? "https://api.majestic-files.com",
  staging: API_OVERRIDE ?? "https://api-staging.majestic-files.com"
};

export const MODS_API_BASES = {
  main: MODS_OVERRIDE ?? "https://mods.majestic-files.net/api",
  mirror: MODS_OVERRIDE ?? "https://mods.majestic-files.com/api"
};

export const MODS_STAGING_API_BASES = {
  main: MODS_OVERRIDE ?? "https://mods-staging.majestic-files.com/api",
  mirror: MODS_OVERRIDE ?? "https://mods-staging.majestic-files.com/api"
};

export const CDN_BASES = {
  main: CDN_OVERRIDE ?? "https://cdn.majestic-files.net",
  mirror: CDN_OVERRIDE ?? "https://cdn.majestic-files.com"
};

export const BRANCH_ACCESS_URL = MP_OVERRIDE
  ? `${MP_OVERRIDE}/api/public/git-access/verify`
  : "https://mp.majestic-files.net/api/public/git-access/verify";

/** True when any override is active — the launcher is then talking to a local backend. */
export const USING_LOCAL_BACKEND = API_OVERRIDE !== null || CDN_OVERRIDE !== null;
