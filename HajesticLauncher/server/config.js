import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const HERE = dirname(fileURLToPath(import.meta.url))

export const ROOT = HERE
export const DATA_DIR = join(HERE, 'data')
export const CDN_DIR = join(HERE, 'cdn')

export const PORT = Number(process.env.PORT ?? 8080)
export const HOST = process.env.HOST ?? '127.0.0.1'

/** Absolute base the launcher should use — echoed into generated manifests. */
export const PUBLIC_BASE = process.env.PUBLIC_BASE ?? `http://${HOST}:${PORT}`

/** Signing secret for the access/refresh tokens this server issues. */
export const TOKEN_SECRET = process.env.TOKEN_SECRET ?? 'majestic-dev-secret-change-me'

export const ACCESS_TTL_MS = 60 * 60 * 1000
export const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000

/** Which captcha provider the client should render. `none` skips the widget. */
export const CAPTCHA_TYPE = process.env.CAPTCHA_TYPE ?? 'none'
