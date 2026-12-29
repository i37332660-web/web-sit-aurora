import { isErr } from "../../shared/core/result";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { toNewsItem, toNewsListItem } from "./decode";
import { NEWS_ENDPOINTS } from "./endpoints";
import { toNewsProject, toNewsRegion } from "./mapping";

export class HttpNewsSource {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  async list(query) {
    const params = new URLSearchParams({
      project: toNewsProject(this.deps.getCurrentProject()),
      region: toNewsRegion(this.deps.getRegion()),
      sortBy: query.sortBy
    });
    if (query.tags !== void 0) for (const t of query.tags) params.append("tag", t);
    if (query.search !== void 0) params.set("search", query.search);
    if (query.limit !== void 0) params.set("limit", query.limit.toString());
    if (query.offset !== void 0) params.set("offset", query.offset.toString());
    const res = this.unwrap(
      await this.deps.http.send(
        await this.withAuth({
          method: "GET",
          path: `${NEWS_ENDPOINTS.list}?${params.toString()}`
        })
      )
    ).result;
    return {
      items: res.items.map(toNewsListItem),
      total: res.total,
      limit: res.limit,
      offset: res.offset
    };
  }
  async get(id) {
    return toNewsItem(
      this.unwrap(
        await this.deps.http.send(
          await this.withAuth({ method: "GET", path: NEWS_ENDPOINTS.get(id) })
        )
      ).result
    );
  }
  async setLike(id, liked) {
    return this.unwrap(
      await this.deps.http.send(
        await this.withAuth({ method: liked ? "POST" : "DELETE", path: NEWS_ENDPOINTS.likes(id) })
      )
    ).result;
  }
  /** Вешает `Authorization: Bearer` на запрос. Без токена — отдаём запрос как
   * есть (ключ `bearer` отсутствует под exactOptionalPropertyTypes). */
  async withAuth(req) {
    const token = await this.deps.getAccessToken();
    return token !== null && token.length > 0 ? { ...req, bearer: token } : req;
  }
  unwrap(res) {
    if (isErr(res))
      throw new IpcError(IpcErrorCode.Internal, res.error.message, { apiError: res.error });
    return res.value;
  }
}
