import { NewsContract } from "../../shared/api/news";
import { registerInvoke } from "./bus";

export function registerNewsHandlers(container, opts = {}) {
  const news = container.resolve("newsService");
  registerInvoke(NewsContract.list, (query) => news.list(query), opts);
  registerInvoke(NewsContract.get, ({ id }) => news.get(id), opts);
  registerInvoke(NewsContract.setLike, ({ id, liked }) => news.setLike(id, liked), opts);
}
