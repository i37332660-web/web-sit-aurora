/**
 * `id/*` — the identity API. Mirrors the response envelopes `AuthService`
 * decodes: most endpoints answer `{ result: … }`, the profile answers
 * `{ user: … }`, and failures answer `{ error: <code>, payload: … }`.
 */
import { Router } from 'express'
import { randomUUID, scryptSync, randomBytes, timingSafeEqual } from 'node:crypto'
import { read, write } from '../lib/store.js'
import { issueAccess, issueRefresh, verify, requireAuth } from '../lib/tokens.js'
import { CAPTCHA_TYPE } from '../config.js'

export const router = Router()

/** Error codes the launcher branches on (see `API_ERRORS` in src/main/auth). */
const ERR = {
  emailNotConfirmed: 4001,
  twoFactorRequired: 4002,
  loginCodeRequired: 4012
}

const SEED = {
  users: [{
    id: 1,
    login: 'demo',
    email: 'demo@majestic-files.net',
    password: hash('demo1234'),
    avatarUrl: null,
    isTwoFactorEnabled: false,
    totpSecret: null,
    emailConfirmed: true,
    createdAt: new Date().toISOString()
  }],
  sessions: [],
  history: [],
  pending: {}
}

function hash(plain, salt = randomBytes(16).toString('hex')) {
  return `${salt}:${scryptSync(plain, salt, 32).toString('hex')}`
}

function verifyPassword(plain, stored) {
  if (typeof stored !== 'string' || !stored.includes(':')) return false
  const [salt, digest] = stored.split(':')
  const a = Buffer.from(digest, 'hex')
  const b = scryptSync(plain, salt, 32)
  return a.length === b.length && timingSafeEqual(a, b)
}

const db = () => read('auth', SEED)
const save = () => write('auth', db())

const publicUser = (u) => ({
  id: u.id,
  login: u.login,
  email: u.email,
  avatarUrl: u.avatarUrl,
  isTwoFactorEnabled: u.isTwoFactorEnabled
})

function newSession(state, userId, req, { foreign = false, trusted = false } = {}) {
  const session = {
    id: randomUUID(),
    userId,
    source: 'launcher',
    displayName: 'Majestic Launcher',
    os: 'Windows',
    deviceClass: 'desktop',
    country: 'RU',
    city: 'Moscow',
    ip: req.ip,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isForeignDevice: foreign,
    isTrustedDevice: trusted
  }
  state.sessions.push(session)
  state.history.unshift({
    id: randomUUID(),
    createdAt: session.createdAt,
    ip: req.ip,
    country: session.country,
    city: session.city,
    os: session.os,
    source: session.source,
    success: true
  })
  state.history = state.history.slice(0, 100)
  return session
}

function tokensFor(state, user, req, opts) {
  const session = newSession(state, user.id, req, opts)
  const payload = {
    accessToken: issueAccess(user.id, { sid: session.id }),
    refreshToken: issueRefresh(user.id, session.id)
  }
  if (opts?.rememberMe) payload.rememberMeKey = randomUUID()
  return payload
}

/* ------------------------------------------------------------------ */
/* captcha                                                             */
/* ------------------------------------------------------------------ */

router.post('/captcha-type', (_req, res) => {
  res.json({ result: { type: CAPTCHA_TYPE } })
})
router.get('/captcha-type', (_req, res) => {
  res.json({ result: { type: CAPTCHA_TYPE } })
})

/* ------------------------------------------------------------------ */
/* login                                                               */
/* ------------------------------------------------------------------ */

router.post('/token/login', (req, res) => {
  const state = db()
  const { login, password, code, rememberMe, isForeignDevice, rememberMeKey } = req.body ?? {}
  const user = state.users.find((u) => u.login === login || u.email === login)
  if (!user || !verifyPassword(String(password ?? ''), user.password)) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }
  if (!user.emailConfirmed) {
    return res.status(400).json({ error: ERR.emailNotConfirmed, payload: { maskedEmail: mask(user.email) } })
  }
  const trusted = Boolean(rememberMeKey) && rememberMeKey === user.rememberMeKey
  if (user.isTwoFactorEnabled && !trusted && !code) {
    return res.status(400).json({ error: ERR.twoFactorRequired, payload: { maskedEmail: mask(user.email) } })
  }
  if (user.isTwoFactorEnabled && !trusted && String(code) !== '000000') {
    return res.status(400).json({ message: 'Invalid 2FA code' })
  }
  const result = tokensFor(state, user, req, { foreign: Boolean(isForeignDevice), trusted, rememberMe })
  if (result.rememberMeKey) user.rememberMeKey = result.rememberMeKey
  save()
  res.json({ result })
})

router.post('/login/resend-code', (_req, res) => res.json({ result: { sent: true } }))

router.post('/token/refresh', (req, res) => {
  const payload = verify(req.body?.refreshToken)
  if (!payload) return res.status(401).json({ message: 'Invalid refresh token' })
  res.json({ result: { accessToken: issueAccess(payload.sub, { sid: payload.sid }) } })
})

router.post('/token/verify', (req, res) => {
  const header = /^Bearer\s+(.+)$/i.exec(req.get('authorization') ?? '')
  if (!header || !verify(header[1])) return res.status(401).json({ message: 'Invalid token' })
  res.json({ result: { valid: true } })
})

router.post('/logout', (req, res) => {
  const state = db()
  if (req.auth?.sid) state.sessions = state.sessions.filter((s) => s.id !== req.auth.sid)
  save()
  res.json({ result: { ok: true } })
})

/* ------------------------------------------------------------------ */
/* registration                                                        */
/* ------------------------------------------------------------------ */

router.post('/registration/check-availability', (req, res) => {
  const state = db()
  const { login, email } = req.body ?? {}
  const taken = []
  if (login && state.users.some((u) => u.login.toLowerCase() === String(login).toLowerCase())) taken.push('login')
  if (email && state.users.some((u) => u.email.toLowerCase() === String(email).toLowerCase())) taken.push('email')
  res.json({ result: { available: taken.length === 0, taken } })
})

router.post('/registration', (req, res) => {
  const state = db()
  const { login, email, password, birthday, promo } = req.body ?? {}
  if (state.users.some((u) => u.email.toLowerCase() === String(email ?? '').toLowerCase())) {
    return res.status(409).json({ message: 'Email already registered' })
  }
  const user = {
    id: (state.users.at(-1)?.id ?? 0) + 1,
    login: String(login),
    email: String(email),
    password: hash(String(password)),
    birthday: birthday ?? null,
    promo: promo ?? null,
    avatarUrl: null,
    isTwoFactorEnabled: false,
    totpSecret: null,
    emailConfirmed: false,
    createdAt: new Date().toISOString()
  }
  state.users.push(user)
  state.pending[user.email] = { code: '000000', kind: 'register' }
  save()
  console.log(`[auth] registered ${user.email} — confirmation code 000000`)
  res.json({ result: { maskedEmail: mask(user.email) } })
})

router.post('/email-confirmation', (req, res) => {
  const state = db()
  const { login, code } = req.body ?? {}
  const user = state.users.find((u) => u.login === login || u.email === login)
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  if (String(code) !== '000000') return res.status(400).json({ message: 'Invalid code' })
  user.emailConfirmed = true
  delete state.pending[user.email]
  const result = tokensFor(state, user, req, {})
  save()
  res.json({ result })
})

router.post('/email-confirmation/resend', (_req, res) => res.json({ result: { sent: true } }))

/* ------------------------------------------------------------------ */
/* password reset / change                                             */
/* ------------------------------------------------------------------ */

router.post('/password/reset/request', (req, res) => {
  const state = db()
  const user = state.users.find((u) => u.email === req.body?.login || u.login === req.body?.login)
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  console.log(`[auth] password reset for ${user.email} — code 000000`)
  res.json({ result: { maskedEmail: mask(user.email) } })
})

router.post('/password/reset/confirm', (req, res) => {
  const state = db()
  const { login, code, password } = req.body ?? {}
  const user = state.users.find((u) => u.email === login || u.login === login)
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  if (String(code) !== '000000') return res.status(400).json({ message: 'Invalid code' })
  user.password = hash(String(password))
  save()
  res.json({ result: { ok: true } })
})

router.post('/password/change/request', requireAuth, (_req, res) => {
  console.log('[auth] password change requested — code 000000')
  res.json({ result: { sent: true } })
})

router.post('/password/change/confirm', requireAuth, (req, res) => {
  const state = db()
  const user = state.users.find((u) => String(u.id) === String(req.auth.sub))
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  if (String(req.body?.code) !== '000000') return res.status(400).json({ message: 'Invalid code' })
  user.password = hash(String(req.body?.password))
  save()
  res.json({ result: { ok: true } })
})

/* ------------------------------------------------------------------ */
/* email change                                                        */
/* ------------------------------------------------------------------ */

router.post('/email/change/request', requireAuth, (req, res) => {
  console.log(`[auth] email change to ${req.body?.email} — code 000000`)
  res.json({ result: { maskedEmail: mask(String(req.body?.email ?? '')) } })
})

router.post('/email/change/confirm', requireAuth, (req, res) => {
  const state = db()
  const user = state.users.find((u) => String(u.id) === String(req.auth.sub))
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  if (String(req.body?.code) !== '000000') return res.status(400).json({ message: 'Invalid code' })
  user.email = String(req.body?.email ?? user.email)
  save()
  res.json({ result: { ok: true } })
})

/* ------------------------------------------------------------------ */
/* profile / TOTP / sessions                                           */
/* ------------------------------------------------------------------ */

router.get('/', requireAuth, (req, res) => {
  const user = db().users.find((u) => String(u.id) === String(req.auth.sub))
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  // `authedSend` unwraps `.result` before the caller reads `.user`
  res.json({ result: { user: publicUser(user) } })
})

router.post('/totp/enable', requireAuth, (req, res) => {
  const state = db()
  const user = state.users.find((u) => String(u.id) === String(req.auth.sub))
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  user.totpSecret = 'JBSWY3DPEHPK3PXP'
  save()
  res.json({
    result: {
      secret: user.totpSecret,
      url: `otpauth://totp/Majestic:${encodeURIComponent(user.login)}?secret=${user.totpSecret}&issuer=Majestic`
    }
  })
})

router.post('/totp/confirm', requireAuth, (req, res) => {
  const state = db()
  const user = state.users.find((u) => String(u.id) === String(req.auth.sub))
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  if (String(req.body?.code) !== '000000') return res.status(400).json({ message: 'Invalid code' })
  user.isTwoFactorEnabled = true
  save()
  res.json({ result: { ok: true } })
})

router.post('/totp/disable', requireAuth, (req, res) => {
  const state = db()
  const user = state.users.find((u) => String(u.id) === String(req.auth.sub))
  if (!user) return res.status(404).json({ message: 'Unknown account' })
  if (String(req.body?.code) !== '000000') return res.status(400).json({ message: 'Invalid code' })
  user.isTwoFactorEnabled = false
  user.totpSecret = null
  save()
  res.json({ result: { ok: true } })
})

router.get('/sessions', requireAuth, (req, res) => {
  const state = db()
  const mine = state.sessions
    .filter((s) => String(s.userId) === String(req.auth.sub))
    .map((s) => ({ ...s, isCurrent: s.id === req.auth.sid }))
  res.json({ result: mine })
})

router.delete('/sessions', requireAuth, (req, res) => {
  const state = db()
  state.sessions = state.sessions.filter(
    (s) => String(s.userId) !== String(req.auth.sub) || s.id === req.auth.sid
  )
  save()
  res.json({ result: { ok: true } })
})

router.delete('/sessions/:id', requireAuth, (req, res) => {
  const state = db()
  state.sessions = state.sessions.filter((s) => s.id !== req.params.id)
  save()
  res.json({ result: { ok: true } })
})

router.get('/login/history', requireAuth, (req, res) => {
  const page = Number(req.query.page ?? 1)
  const perPage = Number(req.query.perPage ?? 20)
  const all = db().history
  res.json({
    result: {
      items: all.slice((page - 1) * perPage, page * perPage),
      total: all.length,
      page,
      perPage
    }
  })
})

/* ------------------------------------------------------------------ */
/* site hand-off                                                       */
/* ------------------------------------------------------------------ */

router.post('/handoff/create', requireAuth, (req, res) => {
  const code = randomBytes(24).toString('base64url')
  res.json({ result: { code, redirectPath: req.body?.redirectPath ?? '/' } })
})

router.post('/handoff/exchange', (req, res) => {
  res.json({ result: { ok: typeof req.body?.code === 'string' } })
})

function mask(email) {
  const [name, domain] = String(email).split('@')
  if (!domain) return email
  const head = name.slice(0, 2)
  return `${head}${'*'.repeat(Math.max(1, name.length - 2))}@${domain}`
}
