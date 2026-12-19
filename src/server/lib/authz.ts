import type { Context } from 'hono'
import { ApiError } from './http'
import type { AppEnv, UserRow } from '../types'

/** Requires an authenticated, active user. Server-side only — never rely on UI hiding. */
export function requireUser(c: Context<AppEnv>): UserRow {
  const user = c.get('user')
  if (!user) throw new ApiError(401, 'unauthenticated', 'Kamu perlu masuk terlebih dahulu.')
  return user
}

/** Requires role === 'admin'. Enforced for every /api/admin route. */
export function requireAdmin(c: Context<AppEnv>): UserRow {
  const user = requireUser(c)
  if (user.role !== 'admin') throw new ApiError(403, 'forbidden', 'Akses ini hanya untuk admin.')
  return user
}
