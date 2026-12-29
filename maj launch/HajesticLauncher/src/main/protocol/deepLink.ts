export function parseDeepLink(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  const searchParams = {};
  url.searchParams.forEach((value, key) => {
    searchParams[key] = value;
  });
  return {
    raw,
    scheme: url.protocol.replace(/:$/, ""),
    host: url.host,
    pathname: url.pathname,
    searchParams
  };
}

export function findDeepLinksInArgv(argv, scheme) {
  const prefix = `${scheme}://`;
  return argv.filter((arg) => arg.startsWith(prefix));
}

const SERVER_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

const HANDOFF_CODE_PATTERN = /^[A-Za-z0-9_-]{16,256}$/;

export function parseDeepLinkAction(parsed) {
  const host = parsed.host.toLowerCase();
  const firstSegment = parsed.pathname.split("/").find((seg) => seg.length > 0) ?? "";
  if (host === "join") {
    const serverId = firstSegment;
    if (SERVER_ID_PATTERN.test(serverId)) {
      return { kind: "join", serverId };
    }
    return { kind: "unknown", host, pathname: parsed.pathname };
  }
  if (host === "handoff") {
    const code = parsed.searchParams["code"] ?? (firstSegment.length > 0 ? firstSegment : "");
    if (HANDOFF_CODE_PATTERN.test(code)) {
      return { kind: "handoff", code };
    }
    return { kind: "unknown", host, pathname: parsed.pathname };
  }
  return { kind: "unknown", host, pathname: parsed.pathname };
}
