/**
 * The CDN half of the backend: static asset delivery plus the two generated
 * manifests the launcher fetches before it verifies files on disk.
 *
 *   /cdn/multiplayer/client/<branch>/x64_win32/update.json  — game client files
 *   /cdn/multiplayer/<...>/update.json                      — GTA backup files
 *   /cdn/launcher/**                                        — UI art, icons, sounds
 */
import { Router } from 'express'
import express from 'express'
import { existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { clientManifest } from '../lib/manifest.js'
import { CDN_DIR } from '../config.js'

export const router = Router()

for (const dir of [
  join(CDN_DIR, 'launcher'),
  join(CDN_DIR, 'multiplayer', 'client', 'release', 'x64_win32'),
  join(CDN_DIR, 'multiplayer', 'client', 'rc', 'x64_win32'),
  join(CDN_DIR, 'multiplayer', 'backup')
]) mkdirSync(dir, { recursive: true })

/** Client-files manifest for a branch. Generated from the directory contents. */
router.get('/multiplayer/client/:branch/x64_win32/update.json', (req, res) => {
  const dir = join(CDN_DIR, 'multiplayer', 'client', req.params.branch, 'x64_win32')
  if (!existsSync(dir)) return res.status(404).json({ message: `Unknown branch ${req.params.branch}` })
  res.json(clientManifest(dir))
})

/** GTA backup-files manifest (`BackupService`). */
router.get('/multiplayer/backup/update.json', (_req, res) => {
  res.json(clientManifest(join(CDN_DIR, 'multiplayer', 'backup')))
})

/** Everything else is served straight off disk. */
router.use(express.static(CDN_DIR, {
  fallthrough: true,
  setHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 'public, max-age=3600')
  }
}))

router.use((req, res) => {
  res.status(404).json({ message: `No CDN object at ${req.path}` })
})
