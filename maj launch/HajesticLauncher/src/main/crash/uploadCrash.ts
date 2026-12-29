import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { CRASH_BUNDLE_NAME, CRASH_DUMP_BUNDLE_NAME } from "./crashInfo";

export async function uploadCrash(input, deps) {
  const fetchFn = deps.fetchImpl ?? fetch;
  const form = new FormData();
  const dumpBytes = await readFile(input.minidumpPath);
  form.append(
    "upload_file_minidump",
    new Blob([new Uint8Array(dumpBytes)], { type: "application/octet-stream" }),
    CRASH_DUMP_BUNDLE_NAME
  );
  const bundleBytes = await readFile(input.bundlePath);
  form.append(
    "upload_file_archive",
    new Blob([new Uint8Array(bundleBytes)], { type: "application/zip" }),
    basename(input.bundlePath) || CRASH_BUNDLE_NAME
  );
  form.append("sentry[environment]", input.releaseChannel);
  form.append("sentry[release]", `altv@${input.info.altvVersion}`);
  if (input.info.rockstarSocialId.length > 0) {
    form.append("sentry[user][id]", input.info.rockstarSocialId);
  }
  form.append("sentry[user][ip]", "{{auto}}");
  appendTag(form, "offset", input.info.crashOffset);
  appendTag(form, "game.build", String(input.info.altvBuild));
  appendTag(form, "game.state", input.info.gameState);
  appendTag(form, "game.uptime", input.info.uptimeMs);
  appendTag(form, "game.reconnected", input.info.hasReconnected ? "1" : "0");
  if (input.info.discordId) {
    appendTag(form, "user_ctx.discord_id", input.info.discordId);
  }
  if (input.info.licenseHash) {
    appendTag(form, "user_ctx.lic_hash", input.info.licenseHash);
  }
  appendTag(form, "launcher.version", input.launcherVersion);
  appendTag(form, "launcher.channel", input.releaseChannel);
  appendTag(form, "game.branch", input.info.altvBranch);
  appendTag(form, "game.version", input.info.altvVersion);
  appendTag(form, "game.module", input.info.crashedModule);
  if (input.info.lastHostAddress) {
    appendTag(form, "game.server.address", input.info.lastHostAddress);
  }
  if (input.info.lastHostName) {
    appendTag(form, "game.server.name", input.info.lastHostName);
  }
  if (input.info.serverVersion) {
    appendTag(form, "game.server.version", input.info.serverVersion);
  }
  if (input.info.internalError) {
    appendTag(form, "game.internal_error", input.info.internalError);
  }
  if (input.hardware !== void 0) {
    if (input.hardware.gpu) {
      appendTag(form, "gpu.vendor", input.hardware.gpu.vendor);
      appendTag(form, "gpu.name", input.hardware.gpu.name);
    }
    if (input.hardware.cpu) {
      appendTag(form, "cpu.description", input.hardware.cpu.description);
      appendTag(form, "cpu.laptop", input.hardware.cpu.isLaptop ? "1" : "0");
    }
    if (input.hardware.gtaOnSsd !== void 0) {
      appendTag(form, "drive.altv", input.hardware.gtaOnSsd ? "SSD" : "HDD");
    }
    if (input.hardware.sliEnabled !== void 0) {
      appendTag(form, "gpu.sli", input.hardware.sliEnabled ? "1" : "0");
    }
  }
  let response;
  try {
    response = await fetchFn(deps.dsn.minidumpEndpoint, {
      method: "POST",
      body: form,
      // 1:1 ориг (`crash.js` headers): self-hosted инфра Majestic может
      // фильтровать по UA — дефолтный Electron/Node UA рисковать не должен.
      headers: { "User-Agent": "AltPublicAgent" }
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    deps.logger.warn("crashUploader: network error", { error: message });
    return { ok: false, error: `network: ${message}` };
  }
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    deps.logger.warn("crashUploader: non-2xx response", {
      status: response.status,
      body: body.slice(0, 300)
    });
    return {
      ok: false,
      error: `http ${response.status.toString()}: ${body.slice(0, 200)}`
    };
  }
  let rawText;
  try {
    rawText = await response.text();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    deps.logger.warn("crashUploader: response body read failed", { error: message });
    return { ok: false, error: `network: body read failed: ${message}` };
  }
  const eventId = extractEventId(rawText);
  if (eventId === null) {
    deps.logger.warn("crashUploader: success status but no event ID parsed", {
      body: rawText.slice(0, 300)
    });
    return { ok: false, error: "malformed Sentry response: missing event ID" };
  }
  return { ok: true, eventId };
}

function appendTag(form, name, value) {
  if (value.length === 0) return;
  const trimmed = value.length > 200 ? value.slice(0, 200) : value;
  form.append(`sentry[tags][${name}]`, trimmed);
}

function extractEventId(body) {
  const trimmed = body.trim();
  if (trimmed.length === 0) return null;
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (typeof parsed === "object" && parsed !== null && typeof parsed.id === "string") {
        const id = parsed.id;
        return id.length > 0 ? id : null;
      }
    } catch {
    }
  }
  if (/^[a-f0-9]{32}$/i.test(trimmed)) return trimmed;
  if (/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(trimmed))
    return trimmed;
  return null;
}

export function parseSentryDsn(dsn) {
  let url;
  try {
    url = new URL(dsn);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username.length === 0) return null;
  if (url.hostname.length === 0) return null;
  const pathSegments = url.pathname.split("/").filter((s) => s.length > 0);
  if (pathSegments.length === 0) return null;
  const projectId = pathSegments[pathSegments.length - 1];
  if (projectId === void 0 || projectId.length === 0) return null;
  if (!/^[0-9]+$/.test(projectId)) return null;
  const pathPrefix = pathSegments.length > 1 ? "/" + pathSegments.slice(0, -1).join("/") : "";
  const protocol = url.protocol.replace(":", "");
  const baseUrl = `${protocol}://${url.host}${pathPrefix}`;
  const minidumpEndpoint = `${baseUrl}/api/${projectId}/minidump/?sentry_key=${encodeURIComponent(url.username)}`;
  return {
    protocol: protocol,
    publicKey: url.username,
    host: url.host,
    pathPrefix,
    projectId,
    minidumpEndpoint
  };
}
