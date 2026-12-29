/**
 * Local backend for the Majestic launcher.
 *
 * The shipped launcher talks to three separate origins — `api.majestic-files.net`
 * (REST), `mods.majestic-files.net` (mods) and `cdn.majestic-files.net` (files).
 * This server serves all three from one port under distinct path prefixes; point
 * the launcher at it with the MAJESTIC_* environment variables listed in the
 * banner printed on boot.
 */
import express from 'express'
import cors from 'cors'
import { HOST, PORT, PUBLIC_BASE } from './config.js'
import { bearer } from './lib/tokens.js'
import { router as authRouter } from './routes/auth.js'
import { router as metaRouter } from './routes/meta.js'
import { router as newsRouter } from './routes/news.js'
import { router as modsRouter, legacy as legacyModsRouter } from './routes/mods.js'
import { router as cdnRouter } from './routes/cdn.js'

const app = express()

app.use(cors({ origin: true, credentials: true }))
app.use(express.json({ limit: '12mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(bearer)

app.use((req, _res, next) => {
  console.log(`${req.method.padEnd(6)} ${req.originalUrl}`)
  next()
})

/* ---- REST API (api.majestic-files.net) ------------------------------- */
app.use('/api/id', authRouter)
app.use('/api/meta', metaRouter)
app.use('/api/news', newsRouter)

app.post('/api/uploads/avatar', (req, res) => {
  // The launcher posts a data URL; echo back a URL the renderer can display.
  const image = req.body?.image
  if (typeof image !== 'string') return res.status(400).json({ message: 'image required' })
  res.json({ result: { avatarUrl: image } })
})

/* ---- Mods API (mods.majestic-files.net) ------------------------------ */
app.use('/mods/api', modsRouter)

/* ---- CDN (cdn.majestic-files.net) ------------------------------------ */
app.use('/cdn/multiplayer/mods', legacyModsRouter)
app.use('/cdn', cdnRouter)

/* ---- branch access gate (mp.majestic-files.net) ---------------------- */
app.get('/mp/api/public/git-access/verify', (_req, res) => {
  res.json({ access: true, branches: ['release', 'rc'] })
})
app.post('/mp/api/public/git-access/verify', (_req, res) => {
  res.json({ access: true, branches: ['release', 'rc'] })
})

/* ---- per-server connect.json ----------------------------------------- */
app.get('/connect.json', (_req, res) => {
  res.json({ resources: [], files: [], version: '1' })
})

app.get('/health', (_req, res) => res.json({ ok: true, uptime: process.uptime() }))

app.use((req, res) => res.status(404).json({ message: `No route for ${req.method} ${req.path}` }))

app.use((err, _req, res, _next) => {
  console.error('[server]', err)
  res.status(500).json({ message: err.message })
})

app.listen(PORT, HOST, () => {
  console.log(`
  Majestic launcher backend
  listening on ${PUBLIC_BASE}

  Point the launcher at it:
    set MAJESTIC_API_BASE=${PUBLIC_BASE}/api
    set MAJESTIC_MODS_API_BASE=${PUBLIC_BASE}/mods/api
    set MAJESTIC_CDN_BASE=${PUBLIC_BASE}/cdn
    set MAJESTIC_MP_BASE=${PUBLIC_BASE}/mp

  Demo account: demo@majestic-files.net / demo1234
  Any e-mail / 2FA / reset confirmation code is 000000.
`)
})
