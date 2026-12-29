/**
 * Builds the `update.json` manifests the launcher downloads before it verifies
 * game files. Hashes are computed from whatever is actually on disk under
 * `cdn/`, so dropping a file into the tree is enough to publish it.
 */
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { join, relative, sep } from 'node:path'

const cache = new Map()

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (entry.isFile() && entry.name !== 'update.json') out.push(full)
  }
  return out
}

function hashFile(path, algo) {
  const hash = createHash(algo === 'sha1' ? 'sha1' : 'sha256')
  hash.update(fs.readFileSync(path))
  return hash.digest('hex')
}

/**
 * @param root  directory whose contents become the manifest
 * @param algo  'sha256' (client files) or 'sha1' (mods)
 */
export function buildManifest(root, algo = 'sha256') {
  const files = walk(root)
  const stamp = files.reduce((acc, f) => acc + fs.statSync(f).mtimeMs, files.length)
  const key = `${root}|${algo}`
  const hit = cache.get(key)
  if (hit && hit.stamp === stamp) return hit.value

  const entries = files.map((full) => {
    const rel = relative(root, full).split(sep).join('/')
    const stat = fs.statSync(full)
    return { path: rel, size: stat.size, hash: hashFile(full, algo) }
  })

  const value = {
    version: String(Math.floor(stamp)),
    algo,
    files: entries
  }
  cache.set(key, { stamp, value })
  return value
}

/** The wire shape `GameFilesService` decodes: `{ version, files: [{path,size,hash}] }`. */
export function clientManifest(root) {
  const m = buildManifest(root, 'sha256')
  return {
    version: m.version,
    hashAlgo: 'sha256',
    files: m.files.map((f) => ({ path: f.path, size: f.size, hash: f.hash }))
  }
}

/** The mods wire shape: `{ version, sizeList, hashList }` keyed by filename. */
export function modManifest(root) {
  const m = buildManifest(root, 'sha1')
  const sizeList = {}
  const hashList = {}
  for (const f of m.files) {
    sizeList[f.path] = f.size
    hashList[f.path] = f.hash
  }
  return { version: m.version, sizeList, hashList }
}
