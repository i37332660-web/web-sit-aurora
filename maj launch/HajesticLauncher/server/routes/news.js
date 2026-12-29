/** `news`, `news/:id`, `news/:id/likes` — the launcher's news feed. */
import { Router } from 'express'
import { read, write } from '../lib/store.js'
import { PUBLIC_BASE } from '../config.js'

export const router = Router()

/**
 * The real news feed needs an authenticated account, so these entries are
 * seeded locally — but they point at artwork that is genuinely mirrored under
 * `server/cdn/`, so the cards render like the real ones.
 */
const art = (rel) => `${PUBLIC_BASE}/cdn/public/master/static/${rel}`
const SHOTS = [
  'img/launcher/auth/majestic/1.webp',
  'img/launcher/auth/majestic/2.webp',
  'img/launcher/auth/majestic/3.webp',
  'img/launcher/auth/majestic/4.webp',
  'img/launcher/auth/majestic/5.webp',
  'img/launcher/auth/ro/1.webp',
  'img/launcher/auth/ro/2.webp'
]
let shotIndex = 0
const asset = () => art(SHOTS[shotIndex++ % SHOTS.length])

const SEED = {
  items: [
    {
      id: 1,
      project: 'majestic',
      region: 'ru',
      title: 'Обновление 1.42 — новая система работы',
      previewUrl: asset('update-142.webp'),
      bannerUrl: asset('update-142-banner.webp'),
      content: '## Что нового\n\nДобавлена новая система работы, переработан транспорт и исправлено более 60 багов.\n\n- Новые рабочие места в порту\n- Переработанный интерфейс инвентаря\n- Исправления производительности',
      publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      tags: ['update'],
      stats: { likes: 1204, views: 15320 },
      attachments: []
    },
    {
      id: 2,
      project: 'majestic',
      region: 'ru',
      title: 'Технические работы 12 августа',
      previewUrl: asset('maintenance.webp'),
      bannerUrl: asset('maintenance-banner.webp'),
      content: '12 августа с 04:00 до 08:00 МСК сервера будут недоступны.',
      publishedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      tags: ['important'],
      stats: { likes: 88, views: 4120 },
      attachments: []
    },
    {
      id: 3,
      project: 'majestic',
      region: 'ru',
      title: 'Летний ивент: Сезон пляжей',
      previewUrl: asset('summer.webp'),
      bannerUrl: asset('summer-banner.webp'),
      content: 'Летний ивент уже в игре! Собирайте ракушки и обменивайте их на награды.',
      publishedAt: new Date(Date.now() - 9 * 86400000).toISOString(),
      tags: [],
      stats: { likes: 640, views: 9800 },
      attachments: [
        { type: 'image', items: [{ url: asset('summer-1.webp') }, { url: asset('summer-2.webp') }] }
      ]
    }
    ,
    {
      id: 4,
      project: 'ro',
      region: 'ru',
      title: 'Россия Онлайн: открытие второго сервера',
      previewUrl: asset('ro-server2.webp'),
      bannerUrl: asset('ro-server2-banner.webp'),
      content: 'Второй сервер уже открыт. Переносите персонажей и занимайте лучшие места.',
      publishedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
      tags: ['important'],
      stats: { likes: 512, views: 8300 },
      attachments: []
    },
    {
      id: 5,
      project: 'ro',
      region: 'ru',
      title: 'Обновление транспорта и новые работы',
      previewUrl: asset('ro-update.webp'),
      bannerUrl: asset('ro-update-banner.webp'),
      content: 'Добавлено 18 новых автомобилей и три профессии.',
      publishedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
      tags: ['update'],
      stats: { likes: 301, views: 5400 },
      attachments: []
    }
  ],
  likes: {}
}

const db = () => read('news', SEED)

function withLike(item, userId) {
  const liked = Boolean(db().likes[`${userId ?? 'anon'}:${item.id}`])
  return { ...item, liked }
}

router.get('/', (req, res) => {
  const state = db()
  const { search, sortBy, tag, tags, perPage = 12, project, region } = req.query
  const wanted = [].concat(tags ?? tag ?? []).filter(Boolean)

  let items = state.items.filter((n) => {
    if (project && n.project !== normalizeProject(project)) return false
    if (region && n.region !== region) return false
    if (search && !n.title.toLowerCase().includes(String(search).toLowerCase())) return false
    if (wanted.length && !wanted.some((t) => (n.tags ?? []).includes(t))) return false
    return true
  })

  items = [...items].sort((a, b) => {
    if (sortBy === 'likesDesc') return b.stats.likes - a.stats.likes
    if (sortBy === 'viewsDesc') return b.stats.views - a.stats.views
    return Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  })

  // The launcher pages with `limit`/`offset` and validates both back
  const limit = Number(req.query.limit ?? perPage)
  const offset = Number(req.query.offset ?? 0)
  res.json({
    result: {
      items: items.slice(offset, offset + limit).map((n) => withLike(toListItem(n), req.auth?.sub)),
      total: items.length,
      limit,
      offset
    }
  })
})

router.get('/:id', (req, res) => {
  const item = db().items.find((n) => String(n.id) === req.params.id)
  if (!item) return res.status(404).json({ message: 'Not found' })
  item.stats.views += 1
  write('news', db())
  res.json({ result: withLike(item, req.auth?.sub) })
})

router.post('/:id/likes', (req, res) => setLike(req, res, true))
router.delete('/:id/likes', (req, res) => setLike(req, res, false))

function setLike(req, res, liked) {
  const state = db()
  const item = state.items.find((n) => String(n.id) === req.params.id)
  if (!item) return res.status(404).json({ message: 'Not found' })
  const key = `${req.auth?.sub ?? 'anon'}:${item.id}`
  const was = Boolean(state.likes[key])
  if (liked && !was) { state.likes[key] = true; item.stats.likes += 1 }
  if (!liked && was) { delete state.likes[key]; item.stats.likes = Math.max(0, item.stats.likes - 1) }
  write('news', state)
  res.json({ result: { liked, likes: item.stats.likes } })
}

function toListItem(n) {
  return {
    id: n.id,
    title: n.title,
    previewUrl: n.previewUrl,
    stats: n.stats,
    tags: n.tags,
    publishedAt: n.publishedAt
  }
}

/** The launcher sends `russiaonline` for the RO project (see toNewsProject). */
function normalizeProject(value) {
  return value === 'russiaonline' ? 'ro' : String(value)
}
