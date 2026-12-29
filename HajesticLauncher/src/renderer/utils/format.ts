export const formatOptions = {
  notation: "standard",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
};

export const locales = "ru-RU";

export const numeric = (value) => {
  return new Intl.NumberFormat(locales, { style: "decimal" }).format(value);
};

export const GIB = 1024 ** 3;

export const MIB = 1024 ** 2;

export function splitBytesAt(bytes, gbThreshold) {
  const safe = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  if (safe >= gbThreshold) return { value: safe / GIB, unit: "GB" };
  return { value: safe / MIB, unit: "MB" };
}

export function splitBytes(bytes) {
  return splitBytesAt(bytes, GIB);
}

export function downloadProgressScale(totalBytes) {
  const safe = Number.isFinite(totalBytes) && totalBytes > 0 ? totalBytes : 0;
  if (safe >= GIB) return { unit: "GB", digits: 2 };
  if (safe >= MIB) return { unit: "MB", digits: 0 };
  return { unit: "MB", digits: 2 };
}

export function formatBytesInScale(bytes, scale) {
  const safe = Number.isFinite(bytes) && bytes >= 0 ? bytes : 0;
  const value = scale.unit === "GB" ? safe / GIB : safe / MIB;
  return { value, unit: scale.unit, digits: scale.digits };
}

export function formatDownloadProgressPair(downloadedBytes, totalBytes) {
  const scale = downloadProgressScale(totalBytes);
  return {
    downloaded: formatBytesInScale(downloadedBytes, scale),
    total: formatBytesInScale(totalBytes, scale)
  };
}

export function formatGb(bytes) {
  return (bytes / GIB).toFixed(1);
}

export function formatDateTime(iso, locale) {
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return iso;
  const date = d2.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" });
  const time = d2.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  return `${date} · ${time}`;
}

export const MINUTE_MS = 1e3 * 60;

export const RELATIVE_UNITS = [
  ["year", MINUTE_MS * 60 * 24 * 365],
  ["month", MINUTE_MS * 60 * 24 * 30],
  ["day", MINUTE_MS * 60 * 24],
  ["hour", MINUTE_MS * 60],
  ["minute", MINUTE_MS]
];

export function formatRelativeTime(iso, opts) {
  const { locale, justNow, now = Date.now() } = opts;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return iso;
  const diffMs = t - now;
  const abs = Math.abs(diffMs);
  if (abs < MINUTE_MS) return justNow;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "always" });
  for (const [unit, ms] of RELATIVE_UNITS) {
    if (abs >= ms) return rtf.format(Math.round(diffMs / ms), unit);
  }
  return justNow;
}

export function maskIp(ip) {
  const parts = ip.split(".");
  if (parts.length === 4) {
    const first = parts[0] ?? "";
    const last = parts[3] ?? "";
    return `${first}.•••.•••.${last}`;
  }
  if (ip.length <= 4) return ip;
  return `${ip.slice(0, 2)}•••${ip.slice(-2)}`;
}

export function maskHwid(hwid) {
  const dash = hwid.lastIndexOf("-");
  if (dash > 0 && dash < hwid.length - 1) {
    return hwid.slice(0, dash + 1) + "*".repeat(hwid.length - dash - 1);
  }
  if (hwid.length <= 4) return hwid;
  const visible = Math.ceil(hwid.length / 2);
  return hwid.slice(0, visible) + "*".repeat(hwid.length - visible);
}
