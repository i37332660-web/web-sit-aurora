import { net } from "electron";

export const UPDATE_ENDPOINTS = {
  latest: {
    primary: "https://cdn.majestic-files.net/launcher/cis/",
    fallbacks: ["https://cdn.majestic-files.com/launcher/cis/"]
  },
  beta: {
    primary: "https://cdn.majestic-files.net/launcher/beta/",
    fallbacks: ["https://cdn.majestic-files.com/launcher/beta/"]
  },
  alpha: {
    primary: "https://cdn.majestic-files.net/launcher/alpha/",
    fallbacks: ["https://cdn.majestic-files.com/launcher/alpha/"]
  },
  "latest-global": {
    primary: "https://cdn.majestic-files.net/launcher/global/",
    fallbacks: ["https://cdn.majestic-files.com/global/"]
  }
};

export async function pickReachableUrl(bases, opts) {
  const timeoutMs = opts.timeoutMs ?? 5e3;
  for (const base of bases) {
    const target = joinUrl(base, opts.probePath);
    if (await probe(target, timeoutMs)) return base;
  }
  return bases[0] ?? "";
}

function joinUrl(base, path) {
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function probe(url, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    const request = net.request({ method: "HEAD", url });
    const timer = setTimeout(() => {
      request.abort();
      finish(false);
    }, timeoutMs);
    timer.unref();
    request.on("response", (response) => {
      clearTimeout(timer);
      finish(response.statusCode >= 200 && response.statusCode < 300);
    });
    request.on("error", () => {
      clearTimeout(timer);
      finish(false);
    });
    request.on("abort", () => {
      clearTimeout(timer);
      finish(false);
    });
    request.end();
  });
}
