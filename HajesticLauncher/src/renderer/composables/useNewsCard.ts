import { useI18n } from "vue-i18n";
import { useNewsStore } from "../stores/news";
import { proxiedImage } from "../utils/cdn";

export function toSeeds(rows) {
  return rows.map((it) => ({
    id: it.id,
    liked: it.liked,
    likes: it.stats.likes,
    views: it.stats.views
  }));
}

export function useNewsCard() {
  const { t } = useI18n();
  const store = useNewsStore();
  function toCard(item) {
    return {
      type: "news",
      title: item.title,
      // Внешние URL (моки/сторонние) — через медиа-прокси: CSP режет произвольный
      // img-src; для своего CDN это no-op.
      previewUrl: proxiedImage(item.previewUrl),
      stats: { likes: store.likesOf(item.id), views: item.stats.views },
      // Дата публикации ДД.ММ.ГГГГ (как на детали); нет даты с бэка → не ставим.
      ...item.publishedAt ? { date: new Date(item.publishedAt).toLocaleDateString("ru-RU") } : {},
      tags: (item.tags ?? []).slice(0, 1).map((g2) => t(`main.news.tag.${g2}`))
    };
  }
  return { toCard };
}
