import { CDN_HOSTS } from "../../shared/env/cdn";
import { buildCspHeader, cspRoleFromPath } from "../../shared/env/cspAllowlist";

function parseDevServerOrigin(rendererDevServerUrl) {
  if (!rendererDevServerUrl) return void 0;
  try {
    return new URL(rendererDevServerUrl).origin;
  } catch {
    return void 0;
  }
}

function buildCdnOriginAllowlist() {
  const set = /* @__PURE__ */ new Set();
  for (const raw of CDN_HOSTS) {
    try {
      set.add(new URL(raw).origin);
    } catch {
    }
  }
  return set;
}

function withoutHeader(headers, lowerName) {
  return Object.fromEntries(
    Object.entries(headers).filter(([key]) => key.toLowerCase() !== lowerName)
  );
}

export function installResponseHeaders(session, env) {
  const cspOpts = {
    isDevelopment: env.isDevelopment,
    rendererDevServerOrigin: parseDevServerOrigin(env.rendererDevServerUrl)
  };
  const cspByRole = {
    updater: buildCspHeader("updater", cspOpts),
    auth: buildCspHeader("auth", cspOpts),
    main: buildCspHeader("main", cspOpts)
  };
  const cdnOrigins = buildCdnOriginAllowlist();
  session.webRequest.onHeadersReceived((details, callback) => {
    let headers = { ...details.responseHeaders };
    if (details.resourceType === "mainFrame") {
      headers = withoutHeader(headers, "content-security-policy");
      headers["Content-Security-Policy"] = [cspByRole[cspRoleFromPath(details.url)]];
    }
    let cdnUrl;
    try {
      cdnUrl = new URL(details.url);
    } catch {
      cdnUrl = void 0;
    }
    if (cdnUrl && cdnOrigins.has(cdnUrl.origin)) {
      headers = withoutHeader(headers, "access-control-allow-origin");
      headers = withoutHeader(headers, "access-control-allow-methods");
      headers = withoutHeader(headers, "access-control-allow-headers");
      headers["Access-Control-Allow-Origin"] = ["*"];
      headers["Access-Control-Allow-Methods"] = ["GET, HEAD, OPTIONS"];
      headers["Access-Control-Allow-Headers"] = ["*"];
    }
    callback({ responseHeaders: headers });
  });
}

export function installPermissions(session) {
  session.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });
  session.setPermissionCheckHandler(() => false);
}
