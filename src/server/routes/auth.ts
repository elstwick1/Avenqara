import type { Hono } from 'hono'
import { z } from 'zod'
import type { AppDeps } from '../app'
import { ApiError, clientIp, enforceRateLimit, logAudit, parseBody } from '../lib/http'
import { randomId, randomToken, hashPassword, verifyPassword } from '../lib/crypto'
import { clearSessionCookie, createSession, revokeCurrentSession, toSessionUser } from '../lib/session'
import { getAiStatus } from '../lib/ai'
import type { AppEnv, UserRow } from '../types'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

let dummyHashPromise: Promise<string> | null = null
function getDummyHash(): Promise<string> {
  if (!dummyHashPromise) dummyHashPromise = hashPassword('avenqara-timing-equalizer-not-a-secret')
  return dummyHashPromise
}

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase()
}

export function registerAuthRoutes(app: Hono<AppEnv>, _deps: AppDeps): void {
  // ---------- register ----------
  app.post('/api/auth/register', async (c) => {
    const db = c.get('db')
    enforceRateLimit(db, `auth:register:${clientIp(c)}`, 10, 600)
    const body = await parseBody(
      c,
      z.object({
        email: z.string().trim().min(3).max(254),
        password: z.string().min(10, 'Kata sandi minimal 10 karakter.').max(200),
        displayName: z.string().trim().max(60).optional(),
      }),
    )
    const email = normalizeEmail(body.email)
    if (!EMAIL_RE.test(email)) {
      throw new ApiError(422, 'validation_error', 'Format email tidak valid.', [{ path: 'email', message: 'Format email tidak valid.' }])
    }
    if (db.get('SELECT id FROM users WHERE email = ?', email)) {
      throw new ApiError(409, 'email_taken', 'Email ini sudah terdaftar. Silakan masuk.')
    }
    const user: UserRow = {
      id: randomId('usr'),
      email,
      password_hash: await hashPassword(body.password),
      display_name: body.displayName ?? '',
      role: 'learner',
      status: 'active',
      is_demo: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    db.run(
      'INSERT INTO users (id, email, password_hash, display_name, role, status, is_demo, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      user.id,
      user.email,
      user.password_hash,
      user.display_name,
      user.role,
      user.status,
      user.is_demo,
      user.created_at,
      user.updated_at,
    )
    logAudit(db, { actorId: user.id, actorRole: 'learner', action: 'user.registered', entityType: 'user', entityId: user.id }, user.created_at)
    await createSession(c, user.id)
    return c.json({ user: toSessionUser(user) }, 201)
  })

  // ---------- login ----------
  app.post('/api/auth/login', async (c) => {
    const db = c.get('db')
    const ip = clientIp(c)
    enforceRateLimit(db, `auth:login:ip:${ip}`, 30, 300)
    const body = await parseBody(
      c,
      z.object({ email: z.string().trim().min(3).max(254), password: z.string().min(1).max(200) }),
    )
    const email = normalizeEmail(body.email)
    enforceRateLimit(db, `auth:login:email:${email}`, 10, 300)
    const row = db.get<UserRow>('SELECT * FROM users WHERE email = ?', email)
    if (!row) {
      await verifyPassword(body.password, await getDummyHash())
      throw new ApiError(401, 'invalid_credentials', 'Email atau kata sandi tidak cocok.')
    }
    const ok = await verifyPassword(body.password, row.password_hash)
    if (!ok) throw new ApiError(401, 'invalid_credentials', 'Email atau kata sandi tidak cocok.')
    if (row.status !== 'active') throw new ApiError(403, 'account_disabled', 'Akun ini sedang dinonaktifkan.')
    await createSession(c, row.id)
    logAudit(db, { actorId: row.id, actorRole: row.role, action: 'user.login', entityType: 'user', entityId: row.id }, new Date().toISOString())
    return c.json({ user: toSessionUser(row) })
  })

  // ---------- logout ----------
  app.post('/api/auth/logout', async (c) => {
    // Await DB revocation so a successful logout response means the token is no longer valid.
    await revokeCurrentSession(c)
    clearSessionCookie(c)
    return c.json({ ok: true })
  })

  // ---------- current session ----------
  app.get('/api/auth/me', (c) => {
    const user = c.get('user')
    return c.json({
      user: user ? toSessionUser(user) : null,
      ai: getAiStatus(c.env),
      policyVersion: c.env.POLICY_VERSION || 'unknown',
    })
  })

  // ---------- change password (authenticated) ----------
  app.post('/api/auth/password', async (c) => {
    const db = c.get('db')
    const current = c.get('user')
    if (!current) throw new ApiError(401, 'unauthenticated', 'Kamu perlu masuk terlebih dahulu.')
    enforceRateLimit(db, `auth:password:${current.id}`, 10, 3600)
    const body = await parseBody(
      c,
      z.object({
        currentPassword: z.string().min(1).max(200),
        newPassword: z.string().min(10, 'Kata sandi baru minimal 10 karakter.').max(200),
      }),
    )
    if (current.is_demo === 1) {
      throw new ApiError(409, 'demo_account', 'Akun tamu tidak memiliki kata sandi. Buat akun untuk menyimpan kredensial.')
    }
    const ok = await verifyPassword(body.currentPassword, current.password_hash)
    if (!ok) throw new ApiError(401, 'invalid_credentials', 'Kata sandi saat ini tidak cocok.')
    const newHash = await hashPassword(body.newPassword)
    const nowIso = new Date().toISOString()
    db.run('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?', newHash, nowIso, current.id)
    // Revoke every other session; keep the current session alive.
    const token = c.req.header('Cookie')?.match(/avenqara_session=([^;]+)/)?.[1]
    if (token) {
      const { sha256Hex } = await import('../lib/crypto')
      const hash = await sha256Hex(token)
      db.run('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND token_hash != ? AND revoked_at IS NULL', nowIso, current.id, hash)
    }
    logAudit(db, { actorId: current.id, actorRole: current.role, action: 'user.password_changed', entityType: 'user', entityId: current.id }, nowIso)
    return c.json({ ok: true })
  })

  // ---------- demo mode: isolated throwaway learner account ----------
  app.post('/api/auth/demo', async (c) => {
    const db = c.get('db')
    enforceRateLimit(db, `auth:demo:${clientIp(c)}`, 6, 3600)
    const now = new Date().toISOString()
    const user: UserRow = {
      id: randomId('usr'),
      email: `demo-${randomToken(9).toLowerCase()}@demo.avenqara.invalid`,
      password_hash: await hashPassword(randomToken(32)),
      display_name: 'Tamu',
      role: 'learner',
      status: 'active',
      is_demo: 1,
      created_at: now,
      updated_at: now,
    }
    db.run(
      'INSERT INTO users (id, email, password_hash, display_name, role, status, is_demo, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      user.id,
      user.email,
      user.password_hash,
      user.display_name,
      user.role,
      user.status,
      user.is_demo,
      user.created_at,
      user.updated_at,
    )
    logAudit(db, { actorId: user.id, actorRole: 'learner', action: 'demo.created', entityType: 'user', entityId: user.id }, now)
    await createSession(c, user.id)
    return c.json({ user: toSessionUser(user) }, 201)
  })
}
