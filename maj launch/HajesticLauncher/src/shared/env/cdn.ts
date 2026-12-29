export function mirrorUrl(fullUrl) {
  let parsed;
  try {
    parsed = new URL(fullUrl);
  } catch {
    return null;
  }
  const host = parsed.hostname.toLowerCase();
  if (/-staging\.majestic-files\.(?:net|com)$/i.test(host)) return null;
  if (isMajesticHost(host, "net")) {
    parsed.hostname = parsed.hostname.replace(/\.net$/i, ".com");
    return parsed.toString();
  }
  if (isMajesticHost(host, "com")) {
    parsed.hostname = parsed.hostname.replace(/\.com$/i, ".net");
    return parsed.toString();
  }
  return null;
}

export function isMajesticHost(host, tld) {
  const base = `majestic-files.${tld}`;
  return host === base || host.endsWith(`.${base}`);
}

import { CDN_BASES } from "./backends";

export const CDN_HOSTS = [
  CDN_BASES.main,
  CDN_BASES.mirror,
  "https://cdn.majestic-files.net",
  "https://cdn.majestic-files.com",
  "https://cdn-world.majestic-files.net",
  "https://cdn-world.majestic-files.com",
  "https://cdn-eu.majestic-files.net",
  "https://cdn-eu.majestic-files.com"
];
