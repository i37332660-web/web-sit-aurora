import { net } from "electron";
import { CDN_BASES, MODS_API_BASES, MODS_STAGING_API_BASES } from "../../shared/env/backends";
import { mirrorUrl } from "../../shared/env/cdn";

const modsApiUrls = (bases, suffix = "") => ({
  main: `${bases.main}/launcher/mods${suffix}`,
  mirror: `${bases.mirror}/launcher/mods${suffix}`
});

const modFileBaseUrl = (bases, modId) => `${bases.main}/launcher/mods/${encodeURIComponent(modId)}/`;

const resolveModsBranch = (channel) => channel;

const MODS_FETCH_TIMEOUT_MS = 1e4;

const LEGACY_MODS_CDN_BASE = `${CDN_BASES.main}/multiplayer/mods`;

const legacyModsListUrl = (branch) => `${LEGACY_MODS_CDN_BASE}/${branch}/list.json`;

const legacyModsCategoriesUrl = (branch) => `${LEGACY_MODS_CDN_BASE}/${branch}/categories.json`;

const legacyModInfoUrl = (branch, modId) => `${LEGACY_MODS_CDN_BASE}/${branch}/${encodeURIComponent(modId)}/info.json`;

const legacyModFileBaseUrl = (branch, modId) => `${LEGACY_MODS_CDN_BASE}/${branch}/${encodeURIComponent(modId)}/`;

export class ModsApiClient {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  // LEGACY_MODS_CDN: легаси-режим активен только для majestic — на старом CDN
  // модов RO нет, RO проваливается на новый API.
  legacyActive() {
    return this.deps.useLegacyCdn && this.deps.getCurrentProject() === "majestic";
  }
  // LEGACY_MODS_CDN: ветка = release-канал (папка на старом CDN, все ветки живые).
  branch() {
    return resolveModsBranch(this.deps.releaseChannel);
  }
  fileBaseUrl(modId) {
    if (this.legacyActive()) return legacyModFileBaseUrl(this.branch(), modId);
    return modFileBaseUrl(this.bases(), modId);
  }
  /**
   * Заголовки, которые Mods API ждёт на каждом запросе — 1:1 с ориговым
   * `#buildHeaders` (mods.js:139-160). Публичный, потому что закачкам
   * файлов модов нужен тот же набор (его вешает DownloadService).
   * Результат никогда не логировать — внутри bearer-токен.
   */
  async buildHeaders() {
    if (this.legacyActive()) {
      return { "User-Agent": "MajesticPublicAgent", Connection: "keep-alive" };
    }
    const headers = {
      "User-Agent": "MajesticPublicAgent",
      Connection: "keep-alive",
      "x-platform": this.deps.getCurrentProject(),
      "x-launcher-branch": resolveModsBranch(this.deps.releaseChannel),
      "x-region": this.resolveRegion()
    };
    const language = this.deps.getLanguage();
    if (language !== null && language.length > 0) {
      headers["x-language"] = language;
    }
    const token = await this.deps.getAccessToken();
    if (token !== null && token.length > 0) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
  }
  /** `GET /launcher/mods` — полный каталог. `null`, когда упали оба хоста. */
  fetchCatalog() {
    if (this.legacyActive()) return this.getJsonAbsolute(legacyModsListUrl(this.branch()));
    return this.getJson("");
  }
  /** `GET /launcher/mods/categories`. */
  fetchCategories() {
    if (this.legacyActive()) return this.getJsonAbsolute(legacyModsCategoriesUrl(this.branch()));
    return this.getJson("/categories");
  }
  /** `GET /launcher/mods/{id}` — пер-модовый манифест `{version,sizeList,hashList}`. */
  fetchModInfo(modId) {
    if (this.legacyActive()) return this.getJsonAbsolute(legacyModInfoUrl(this.branch(), modId));
    return this.getJson(`/${encodeURIComponent(modId)}`);
  }
  /** `GET /launcher/mods/state?modIds=a&modIds=b` — пер-модовые реакции юзера. */
  fetchState(modIds) {
    if (this.legacyActive()) return Promise.resolve(null);
    const search = new URLSearchParams();
    for (const id of modIds) search.append("modIds", id);
    return this.getJson(`/state?${search.toString()}`);
  }
  /**
   * `PUT /launcher/mods/{id}/reaction` — поставить или снять (null)
   * лайк/дизлайк. Возвращает, принял ли бэкенд.
   */
  async putReaction(modId, reaction) {
    if (this.legacyActive()) return false;
    const normalized = reaction === "like" || reaction === "dislike" ? reaction : null;
    return this.sendMutation("PUT", `/${encodeURIComponent(modId)}/reaction`, {
      reaction: normalized
    });
  }
  /**
   * Fire-and-forget аналитический пинг (`POST /{id}/install/click` и т.п.).
   * Никогда не кидает — неудачный трекинг не должен трогать флоу установки.
   */
  async track(modId, event) {
    if (this.legacyActive()) return;
    try {
      const ok = await this.sendMutation("POST", `/${encodeURIComponent(modId)}/${event}`, {});
      if (!ok) {
        this.deps.logger.warn("mods-api: tracking rejected", { modId, event });
      }
    } catch (err) {
      this.deps.logger.warn("mods-api: tracking failed", {
        modId,
        event,
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  bases() {
    return this.deps.isStaging() ? MODS_STAGING_API_BASES : MODS_API_BASES;
  }
  /** Ориговый `#getApiRegion`: ru/eu проходят как есть, иначе решает канал. */
  resolveRegion() {
    const region = this.deps.getRegion();
    if (region === "ru" || region === "eu") return region;
    return this.deps.releaseChannel.includes("global") ? "eu" : "ru";
  }
  getJson(suffix) {
    return this.getJsonFromUrls(modsApiUrls(this.bases(), suffix), suffix);
  }
  // LEGACY_MODS_CDN: GET одиночного абсолютного URL старого CDN + его `.net`↔`.com`
  // зеркало (та же гонка, что у нового API).
  getJsonAbsolute(mainUrl) {
    const mirror = mirrorUrl(mainUrl);
    return this.getJsonFromUrls({ main: mainUrl, mirror: mirror ?? mainUrl }, mainUrl);
  }
  async getJsonFromUrls(urls, label) {
    const headers = await this.buildHeaders();
    headers["Cache-Control"] = "no-cache";
    headers["Pragma"] = "no-cache";
    const loggedHeaders = { ...headers };
    if (loggedHeaders["Authorization"] !== void 0) loggedHeaders["Authorization"] = "Bearer ***";
    const attempt = async (url) => {
      const res = await this.rawRequest("GET", url, headers);
      if (res.status < 200 || res.status >= 300) {
        throw new Error(`HTTP ${res.status.toString()} from ${url}`);
      }
      return JSON.parse(res.text);
    };
    if (urls.main === urls.mirror) {
      try {
        return await attempt(urls.main);
      } catch (err) {
        this.deps.logger.debug("mods-api: GET failed", {
          label,
          headers: loggedHeaders,
          error: err instanceof Error ? err.message : String(err)
        });
        return null;
      }
    }
    try {
      return await Promise.any([attempt(urls.main), attempt(urls.mirror)]);
    } catch (err) {
      const detail = err instanceof AggregateError ? err.errors.map((e) => e instanceof Error ? e.message : String(e)).join("; ") : err instanceof Error ? err.message : String(err);
      this.deps.logger.debug("mods-api: GET failed on both hosts", {
        label,
        headers: loggedHeaders,
        detail
      });
      return null;
    }
  }
  async sendMutation(method, suffix, body) {
    const urls = modsApiUrls(this.bases(), suffix);
    const headers = await this.buildHeaders();
    const hosts = urls.main === urls.mirror ? [urls.main] : [urls.main, urls.mirror];
    let lastError = null;
    for (const url of hosts) {
      try {
        const res = await this.rawRequest(method, url, headers, body);
        if (res.status >= 200 && res.status < 300) return true;
        this.deps.logger.warn("mods-api: mutation rejected", {
          suffix,
          status: res.status
        });
        return false;
      } catch (err) {
        lastError = err;
      }
    }
    this.deps.logger.warn("mods-api: mutation failed on all hosts", {
      suffix,
      error: lastError instanceof Error ? lastError.message : String(lastError)
    });
    return false;
  }
  rawRequest(method, url, headers, body) {
    return new Promise((resolve, reject) => {
      const request = net.request({ method, url });
      for (const [key, value] of Object.entries(headers)) {
        request.setHeader(key, value);
      }
      const chunks = [];
      const timer = setTimeout(() => {
        request.abort();
        reject(new Error(`mods-api request timed out: ${url}`));
      }, MODS_FETCH_TIMEOUT_MS);
      timer.unref();
      request.on("response", (response) => {
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () => {
          clearTimeout(timer);
          const status = response.statusCode;
          if (headers["Authorization"] !== void 0 && (status === 401 || status === 403)) {
            this.deps.onUnauthorized();
          }
          resolve({
            status,
            text: Buffer.concat(chunks).toString("utf8")
          });
        });
        response.on("error", (err) => {
          clearTimeout(timer);
          reject(err);
        });
      });
      request.on("error", (err) => {
        clearTimeout(timer);
        reject(err);
      });
      if (body !== void 0) {
        request.setHeader("Content-Type", "application/json;charset=utf-8");
        request.write(JSON.stringify(body));
      }
      request.end();
    });
  }
}

export const USE_LEGACY_MODS_CDN = true;
