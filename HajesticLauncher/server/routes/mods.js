/**
 * Mods API (`/mods/api/launcher/mods…`) plus the legacy CDN layout the launcher
 * still prefers (`USE_LEGACY_MODS_CDN`): `list.json`, `categories.json` and a
 * per-mod `info.json` under `/cdn/multiplayer/mods/<branch>/`.
 */
import { Router } from 'express'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { read, write } from '../lib/store.js'
import { modManifest } from '../lib/manifest.js'
import { CDN_DIR, PUBLIC_BASE } from '../config.js'

export const router = Router()

const img = (name) => `${PUBLIC_BASE}/cdn/launcher/mods/${name}`

const SEED = {
  categories: [
    { id: 'graphics', title: 'Графика', position: 1 },
    { id: 'interface', title: 'Интерфейс', position: 2 },
    { id: 'sound', title: 'Звук', position: 3 }
  ],
  mods: [
    {
      id: 'reshade-basic',
      category: 'graphics',
      categoryTitle: 'Графика',
      title: 'ReShade Basic',
      name: 'ReShade Basic',
      description: 'Базовый пресет постобработки: мягкий контраст и лёгкая цветокоррекция без потери FPS.',
      unsupportedMods: ['reshade-ultra'],
      imgs: [{ url: img('reshade-basic-1.webp') }, { url: img('reshade-basic-2.webp') }],
      author: { name: 'Majestic Team', url: 'https://majestic-rp.ru' },
      parameters: [],
      downloads: 48210,
      likes: 3120,
      isPopular: true,
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
      tags: ['graphics']
    },
    {
      id: 'reshade-ultra',
      category: 'graphics',
      categoryTitle: 'Графика',
      title: 'ReShade Ultra',
      name: 'ReShade Ultra',
      description: 'Тяжёлый пресет с трассировкой отражений в экранном пространстве. Требует мощной видеокарты.',
      unsupportedMods: ['reshade-basic'],
      imgs: [{ url: img('reshade-ultra-1.webp') }],
      author: { name: 'Majestic Team', url: 'https://majestic-rp.ru' },
      parameters: [],
      downloads: 15040,
      likes: 980,
      isNew: true,
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
      tags: ['graphics']
    },
    {
      id: 'hud-compact',
      category: 'interface',
      categoryTitle: 'Интерфейс',
      title: 'Компактный HUD',
      name: 'Компактный HUD',
      description: 'Уменьшенный интерфейс: спидометр, миникарта и индикаторы занимают меньше места.',
      unsupportedMods: [],
      imgs: [{ url: img('hud-compact-1.webp') }],
      author: { name: 'Community', url: null },
      parameters: [
        { id: 'scale', title: 'Масштаб', type: 'range', min: 50, max: 150, step: 5, default: 100 },
        { id: 'showSpeed', title: 'Показывать спидометр', type: 'toggle', default: true }
      ],
      downloads: 9200,
      likes: 610,
      createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
      tags: ['interface']
    },
    {
      id: 'engine-sounds',
      category: 'sound',
      categoryTitle: 'Звук',
      title: 'Реалистичные звуки двигателей',
      name: 'Реалистичные звуки двигателей',
      description: 'Записанные с реальных автомобилей сэмплы двигателей для 40+ моделей транспорта.',
      unsupportedMods: [],
      imgs: [{ url: img('engine-sounds-1.webp') }],
      author: { name: 'Community', url: null },
      parameters: [],
      downloads: 22400,
      likes: 1740,
      createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
      tags: ['sound']
    }
  ],
  reactions: {}
}

const db = () => read('mods', SEED)

const PROD_CDN = /https:\/\/cdn\.majestic-files\.(?:net|com)/g

/**
 * The catalogue seeded from the real CDN carries absolute production URLs.
 * Point them at this server so the images resolve from the local mirror.
 */
function localiseUrls(value) {
  if (typeof value === 'string') return value.replace(PROD_CDN, `${PUBLIC_BASE}/cdn`)
  if (Array.isArray(value)) return value.map(localiseUrls)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localiseUrls(v)]))
  }
  return value
}

const userState = (userId) => {
  const state = db()
  const prefix = `${userId ?? 'anon'}:`
  const mine = Object.entries(state.reactions)
    .filter(([k]) => k.startsWith(prefix))
    .map(([k, v]) => ({ modId: k.slice(prefix.length), reaction: v }))
  return mine
}

/* ---- Mods API -------------------------------------------------------- */

// Unlike `/api`, the mods host answers with the payload itself — no `{result}`
// envelope. `decodeCatalog`/`decodeCategories`/`decodeModsState` parse the body
// as an array, so wrapping it made every refresh log a decode failure.

router.get('/launcher/mods', (req, res) => {
  res.json(localiseUrls(db().mods))
})

router.get('/launcher/mods/categories', (_req, res) => {
  res.json(db().categories)
})

router.get('/launcher/mods/state', (req, res) => {
  res.json(userState(req.auth?.sub))
})

// `putReaction()` sends PUT; only the status code is read back.
router.put('/launcher/mods/:id/reaction', (req, res) => {
  const state = db()
  const key = `${req.auth?.sub ?? 'anon'}:${req.params.id}`
  const reaction = req.body?.reaction ?? null
  if (reaction === null) delete state.reactions[key]
  else state.reactions[key] = reaction
  write('mods', state)
  res.json({ modId: req.params.id, reaction })
})

/**
 * Per-mod file manifest, hashed from whatever sits in `cdn/…/<id>/`.
 * `fetchModInfo()` asks for `/launcher/mods/{id}`; `/manifest` stays as an alias.
 * Registered last so `categories` and `state` are not swallowed by `:id`.
 */
const sendManifest = (req, res) => {
  const dir = join(CDN_DIR, 'launcher', 'mods', req.params.id, 'files')
  if (!existsSync(dir)) return res.status(404).json({ message: 'No files published for this mod' })
  res.json(modManifest(dir))
}
router.get('/launcher/mods/:id', sendManifest)
router.get('/launcher/mods/:id/manifest', sendManifest)

/* ---- legacy CDN layout ----------------------------------------------- */

export const legacy = Router()

legacy.get('/:branch/list.json', (_req, res) => res.json(localiseUrls(db().mods)))
legacy.get('/:branch/categories.json', (_req, res) => res.json(db().categories))

legacy.get('/:branch/:id/info.json', (req, res) => {
  const dir = join(CDN_DIR, 'multiplayer', 'mods', req.params.branch, req.params.id)
  if (!existsSync(dir)) return res.status(404).json({ message: 'No files published for this mod' })
  res.json(modManifest(dir))
})
