import type { Context } from 'hono'
import { getCookie, setCookie, deleteCookie } from 'hono/cookie'
import { randomToken, sha256Hex } from './crypto'
import { SESSION_COOKIE, SESSION_TTL_DAYS, type AppEnv, type UserRow } from '../types'
import type { SessionUser } from '../../shared/types'

export function toSessionUser(row: UserRow): SessionUser {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name || '',
    role: row.role,
    isDemo: row.is_demo === 1,
  }
}

function isSecureRequest(c: Context<AppEnv>): boolean {
  return new URL(c.req.url).protocol === 'https:'
}

export async function createSession(c: Context<AppEnv>, userId: string): Promise<string> {
  const token = randomToken(32)
  const hash = await sha256Hex(token)
  const now = new Date()
  const expires = new Date(now.getTime() + SESSION_TTL_DAYS * 86_400_000)
  c.get('db').run(
    'INSERT INTO sessions (id, user_id, token_hash, created_at, expires_at, revoked_at) VALUES (?, ?, ?, ?, ?, NULL)',
    `ses_${crypto.randomUUID()}`,
    userId,
    hash,
    now.toISOString(),
    expires.toISOString(),
  )
  setCookie(c, SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isSecureRequest(c),
    sameSite: 'Lax',
    path: '/',
    maxAge: SESSION_TTL_DAYS * 86_400,
  })
  return token
}

export function clearSessionCookie(c: Context<AppEnv>): void {
  deleteCookie(c, SESSION_COOKIE, { path: '/', secure: isSecureRequest(c), sameSite: 'Lax', httpOnly: true })
}

export async function resolveSessionUser(c: Context<AppEnv>): Promise<UserRow | null> {
  const token = getCookie(c, SESSION_COOKIE)
  if (!token || token.length < 20 || token.length > 200) return null
  const hash = await sha256Hex(token)
  const nowIso = new Date().toISOString()
  const row = c.get('db').get<UserRow>(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ? AND u.status = 'active'`,
    hash,
    nowIso,
  )
  return row ?? null
}

export async function revokeCurrentSession(c: Context<AppEnv>): Promise<void> {
  const token = getCookie(c, SESSION_COOKIE)
  if (!token) return
  const hash = await sha256Hex(token)
  // Persist revocation before the logout response is sent. Do not swallow database
  // failures: the caller must know logout did not complete server-side.
  c.get('db').run(
    'UPDATE sessions SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL',
    new Date().toISOString(),
    hash,
  )
}
