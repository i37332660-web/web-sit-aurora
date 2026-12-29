import { createReadStream, promises } from "node:fs";
import http from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".cjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".wasm": "application/wasm",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

export class LocalServer {
  servers = [];
  originUrl = null;
  logger;
  constructor(deps) {
    this.logger = deps.logger;
  }
  get origin() {
    return this.originUrl;
  }
  /** Идемпотентно: повторный вызов на работающем сервере вернёт текущий origin. */
  async start(rootDir) {
    if (this.servers.length > 0 && this.originUrl) return this.originUrl;
    const handler = this.createRequestHandler(rootDir);
    const ipv4 = await this.listenOn(handler, 0, "127.0.0.1");
    this.servers.push(ipv4.server);
    const port = ipv4.port;
    try {
      const ipv6 = await this.listenOn(handler, port, "::1");
      this.servers.push(ipv6.server);
    } catch (err) {
      this.logger.warn("LocalServer: IPv6 bind failed, IPv4 only", {
        error: err instanceof Error ? err.message : String(err)
      });
    }
    this.originUrl = `http://localhost:${String(port)}`;
    this.logger.info("LocalServer started", {
      origin: this.originUrl,
      rootDir,
      families: this.servers.length
    });
    return this.originUrl;
  }
  async stop() {
    if (this.servers.length === 0) return;
    const toClose = this.servers.slice();
    this.servers = [];
    this.originUrl = null;
    await Promise.all(
      toClose.map(
        (server) => new Promise((res) => {
          server.close(() => {
            res();
          });
        })
      )
    );
  }
  listenOn(handler, port, host) {
    return new Promise((res, rej) => {
      const server = http.createServer(handler);
      const onError = (err) => {
        server.off("listening", onListening);
        rej(err);
      };
      const onListening = () => {
        server.off("error", onError);
        const address = server.address();
        if (address === null || typeof address === "string") {
          server.close();
          rej(new Error(`LocalServer: failed to resolve address on ${host}`));
          return;
        }
        server.on("error", (err) => {
          this.logger.error(`LocalServer: runtime error on ${host}`, {
            error: err.message
          });
        });
        res({ server, port: address.port });
      };
      server.once("error", onError);
      server.once("listening", onListening);
      server.listen(port, host);
    });
  }
  createRequestHandler(rootDir) {
    return (req, res) => {
      void this.handle(rootDir, req, res);
    };
  }
  async handle(rootDir, req, res) {
    try {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" });
        res.end();
        return;
      }
      const filePath = this.safeJoin(rootDir, req.url ?? "/");
      if (filePath === null) {
        res.writeHead(400);
        res.end("Bad Request");
        return;
      }
      let stat;
      try {
        stat = await promises.stat(filePath);
      } catch {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }
      if (stat.isDirectory()) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }
      const headers = {
        "Content-Type": MIME_TYPES[extname(filePath).toLowerCase()] ?? "application/octet-stream",
        "Content-Length": stat.size,
        "Cache-Control": "no-cache"
      };
      if (req.method === "HEAD") {
        res.writeHead(200, headers);
        res.end();
        return;
      }
      res.writeHead(200, headers);
      createReadStream(filePath).on("error", (err) => {
        this.logger.error("LocalServer: stream error", { error: err.message });
        if (!res.headersSent) res.writeHead(500);
        res.end();
      }).pipe(res);
    } catch (err) {
      this.logger.error("LocalServer: request error", {
        error: err instanceof Error ? err.message : String(err)
      });
      if (!res.headersSent) res.writeHead(500);
      res.end();
    }
  }
  /** Резолвит путь запроса под `rootDir`, отбрасывая path-traversal побеги. */
  safeJoin(rootDir, reqPath) {
    let cleanPath;
    try {
      cleanPath = decodeURIComponent(reqPath.split("?")[0]?.split("#")[0] ?? "/");
    } catch {
      return null;
    }
    const relative = normalize(cleanPath).replace(/^[/\\]+/, "").replace(/\\/g, "/");
    const absolute = resolve(join(rootDir, relative));
    const rootResolved = resolve(rootDir);
    if (absolute !== rootResolved && !absolute.startsWith(rootResolved + sep)) {
      return null;
    }
    return absolute;
  }
}
