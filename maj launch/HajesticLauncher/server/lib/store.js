/**
 * Flat-file persistence. Every collection is one JSON file under `data/`,
 * read on boot and written back after each mutation — enough for a launcher
 * backend that a single developer runs locally.
 */
import fs from 'node:fs'
import { join } from 'node:path'
import { DATA_DIR } from '../config.js'

fs.mkdirSync(DATA_DIR, { recursive: true })

const cache = new Map()

function fileFor(name) {
  return join(DATA_DIR, `${name}.json`)
}

export function read(name, fallback) {
  if (cache.has(name)) return cache.get(name)
  const file = fileFor(name)
  let value = fallback
  if (fs.existsSync(file)) {
    try {
      value = JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch (err) {
      console.error(`[store] ${name}.json is not valid JSON — falling back to defaults`, err.message)
    }
  } else {
    fs.writeFileSync(file, JSON.stringify(fallback, null, 2) + '\n', 'utf8')
  }
  cache.set(name, value)
  return value
}

export function write(name, value) {
  cache.set(name, value)
  fs.writeFileSync(fileFor(name), JSON.stringify(value, null, 2) + '\n', 'utf8')
  return value
}

export function update(name, fallback, mutate) {
  const current = read(name, fallback)
  const next = mutate(current) ?? current
  return write(name, next)
}
