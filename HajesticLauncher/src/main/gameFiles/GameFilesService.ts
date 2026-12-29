import { net } from "electron";
import { BRANCH_ACCESS_URL, CDN_BASES } from "../../shared/env/backends";
import { z } from "zod";
import { pickReachableUrl } from "../updater/endpoints";

const MANIFEST_FILE = "update.json";


export const PUBLIC_BRANCHES = ["rc", "release"];

function clientFilesBases(branch) {
  return {
    main: `${CDN_BASES.main}/multiplayer/client/${branch}/x64_win32/`,
    mirror: `${CDN_BASES.mirror}/multiplayer/client/${branch}/x64_win32/`
  };
}

const HashHexSchema = z.string().min(8).max(128).regex(/^[a-f0-9]+$/i, "hash must be lowercase hex");

const FilePathSchema = z.string().min(1).max(1024).refine((p) => !p.includes("\0"), "path contains NUL byte");

const GameFilesManifestWireSchema = z.object({
  version: z.string().min(1).max(128),
  sizeList: z.record(FilePathSchema, z.number().int().nonnegative()),
  hashList: z.record(FilePathSchema, HashHexSchema)
});

function decodeGameFilesManifest(raw, baseUrl) {
  const wire = GameFilesManifestWireSchema.parse(raw);
  const files = [];
  const dropped = [];
  for (const [path, size] of Object.entries(wire.sizeList)) {
    const hash = wire.hashList[path];
    if (typeof hash !== "string") {
      dropped.push(path);
      continue;
    }
    files.push({
      path,
      url: `${baseUrl}${path}`,
      size,
      hash: hash.toLowerCase(),
      hashAlgo: "sha1"
    });
  }
  return {
    manifest: { version: wire.version, files },
    droppedFiles: dropped
  };
}

export class GameFilesError extends Error {
  constructor(reason, message, status) {
    super(message);
    this.reason = reason;
    this.status = status;
  }
  reason;
  status;
  name = "GameFilesError";
}

export class GameFilesService {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async resolve(branch, opts) {
    if (!/^[a-z0-9-]{1,32}$/i.test(branch)) {
      throw new GameFilesError("parse-error", `invalid branch identifier: ${branch}`);
    }
    const bases = clientFilesBases(branch);
    const baseUrl = await pickReachableUrl([bases.main, bases.mirror], {
      probePath: MANIFEST_FILE,
      timeoutMs: 3e3
    });
    if (baseUrl.length === 0) {
      throw new GameFilesError("no-reachable-cdn", "no reachable CDN for client files");
    }
    const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
    const manifestUrl = `${normalizedBase}${MANIFEST_FILE}`;
    this.deps.logger.info("game-files: fetching manifest", { branch, manifestUrl });
    let body;
    try {
      body = await this.fetchText(manifestUrl);
    } catch (err) {
      if (opts?.signer === void 0 || !(err instanceof GameFilesError) || err.reason !== "http-error" || err.status !== 403 && err.status !== 404) {
        throw err;
      }
      this.deps.logger.info("game-files: manifest rejected, retrying with signed url", {
        branch,
        status: err.status
      });
      const signed = await opts.signer([manifestUrl]);
      const signedUrl = signed.find((u) => u.startsWith(manifestUrl));
      if (signedUrl === void 0) {
        throw new GameFilesError("cdn-token", `no signed url returned for ${manifestUrl}`);
      }
      body = await this.fetchText(signedUrl);
    }
    let parsedJson;
    try {
      parsedJson = JSON.parse(body);
    } catch (err) {
      throw new GameFilesError(
        "parse-error",
        `manifest is not valid JSON: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    let decoded;
    try {
      decoded = decodeGameFilesManifest(parsedJson, normalizedBase);
    } catch (err) {
      throw new GameFilesError(
        "parse-error",
        `manifest schema mismatch: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    if (decoded.droppedFiles.length > 0) {
      this.deps.logger.warn("game-files: dropped files missing hash or size", {
        count: decoded.droppedFiles.length,
        files: decoded.droppedFiles.slice(0, 5)
      });
    }
    this.deps.logger.info("game-files: manifest decoded", {
      branch,
      version: decoded.manifest.version,
      files: decoded.manifest.files.length,
      totalBytes: decoded.manifest.files.reduce((acc, f) => acc + f.size, 0)
    });
    return decoded.manifest;
  }
  /**
   * GET через Electron `net.request`, тело — UTF-8 текстом. На
   * транспортных и HTTP-ошибках кидает `GameFilesError`. Приватный —
   * сырые байты тут больше никому не нужны.
   */
  fetchText(url) {
    return new Promise((resolve, reject) => {
      const request = net.request({ method: "GET", url });
      request.setHeader("Cache-Control", "no-cache");
      request.setHeader("Pragma", "no-cache");
      const chunks = [];
      const timer = setTimeout(() => {
        request.abort();
        reject(new GameFilesError("network-error", `manifest fetch timed out: ${url}`));
      }, 1e4);
      timer.unref();
      request.on("response", (response) => {
        const status = response.statusCode;
        if (status < 200 || status >= 300) {
          response.on("data", () => {
          });
          response.on("end", () => {
            clearTimeout(timer);
            reject(
              new GameFilesError(
                "http-error",
                `manifest HTTP ${status.toString()} from ${url}`,
                status
              )
            );
          });
          return;
        }
        response.on("data", (chunk) => {
          chunks.push(chunk);
        });
        response.on("end", () => {
          clearTimeout(timer);
          resolve(Buffer.concat(chunks).toString("utf8"));
        });
        response.on("error", (err) => {
          clearTimeout(timer);
          reject(new GameFilesError("network-error", err.message));
        });
      });
      request.on("error", (err) => {
        clearTimeout(timer);
        reject(new GameFilesError("network-error", err.message));
      });
      request.on("abort", () => {
        clearTimeout(timer);
      });
      request.end();
    });
  }
}

export class BranchAccessClient {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async signUrls(urls, publicKey) {
    this.deps.logger.info("branch-access: requesting signed urls", {
      count: urls.length,
      tokenLength: publicKey.length
    });
    const body = await this.postJson({ publicKey, urls: [...urls] });
    let parsed;
    try {
      parsed = JSON.parse(body);
    } catch (err) {
      throw new GameFilesError(
        "cdn-token",
        `branch access response is not valid JSON: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    const signed = parsed.urls;
    if (!Array.isArray(signed) || signed.some((u) => typeof u !== "string")) {
      throw new GameFilesError("cdn-token", "branch access response has no urls");
    }
    this.deps.logger.info("branch-access: signed urls received", { count: signed.length });
    return signed;
  }
  postJson(payload) {
    return new Promise((resolve, reject) => {
      const request = net.request({ method: "POST", url: BRANCH_ACCESS_URL });
      request.setHeader("Content-Type", "application/json");
      const chunks = [];
      const timer = setTimeout(() => {
        request.abort();
        reject(new GameFilesError("cdn-token", "branch access request timed out"));
      }, 15e3);
      timer.unref();
      request.on("response", (response) => {
        const status = response.statusCode;
        response.on("data", (chunk) => {
          chunks.push(chunk);
        });
        response.on("end", () => {
          clearTimeout(timer);
          if (status < 200 || status >= 300) {
            reject(
              new GameFilesError("cdn-token", `branch access HTTP ${status.toString()}`, status)
            );
            return;
          }
          resolve(Buffer.concat(chunks).toString("utf8"));
        });
        response.on("error", (err) => {
          clearTimeout(timer);
          reject(new GameFilesError("cdn-token", err.message));
        });
      });
      request.on("error", (err) => {
        clearTimeout(timer);
        reject(new GameFilesError("cdn-token", err.message));
      });
      request.on("abort", () => {
        clearTimeout(timer);
      });
      request.end(JSON.stringify(payload));
    });
  }
}
