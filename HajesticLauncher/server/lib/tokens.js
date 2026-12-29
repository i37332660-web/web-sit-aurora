/**
 * Compact signed tokens in the JWT shape the launcher's `TokenStore` expects:
 * it only ever base64-decodes the payload to read `exp`, so a plain
 * HMAC-SHA256 signature over `header.payload` is all that is needed.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { ACCESS_TTL_MS, REFRESH_TTL_MS, TOKEN_SECRET } from '../config.js'

const b64url = (buf) => Buffer.from(buf).toString('base64url')

function sign(data) {
  return createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url')
}

export function issue(payload, ttlMs) {
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const body = b64url(JSON.stringify({
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor((Date.now() + ttlMs) / 1000)
  }))
  return `${header}.${body}.${sign(`${header}.${body}`)}`
}

export function issueAccess(userId, extra = {}) {
  return issue({ sub: String(userId), typ: 'access', ...extra }, ACCESS_TTL_MS)
}

export function issueRefresh(userId, sessionId) {
  return issue({ sub: String(userId), sid: sessionId, typ: 'refresh' }, REFRESH_TTL_MS)
}

export function verify(token) {
  if (typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null
  const [header, body, signature] = parts
  const expected = Buffer.from(sign(`${header}.${body}`))
  const given = Buffer.from(signature)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null
  let payload
  try {
    payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
  } catch {
    return null
  }
  if (typeof payload.exp === 'number' && payload.exp * 1000 < Date.now()) return null
  return payload
}

/** Express middleware: attaches `req.auth` when a valid bearer token is present. */
export function bearer(req, _res, next) {
  const header = req.get('authorization') ?? ''
  const match = /^Bearer\s+(.+)$/i.exec(header)
  req.auth = match ? verify(match[1]) : null
  next()
}

/** Express middleware: 401s unless a valid bearer token is present. */
export function requireAuth(req, res, next) {
  if (!req.auth) return res.status(401).json({ message: 'Unauthorized', code: 401 })
  next()
}
