import type { Context } from 'hono'
import type { z } from 'zod'
import type { Db, SqlParam } from '../db/sql'

/** Error carrying an HTTP status and a stable machine-readable code. */
export class ApiError extends Error {
  constructor(
    public readonly status: 400 | 401 | 403 | 404 | 409 | 413 | 422 | 429 | 500 | 502 | 503,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message)
  }
}

export function errorBody(code: string, message: string, details?: unknown) {
  return { error: { code, message, ...(details === undefined ? {} : { details }) } }
}

export async function parseBody<T>(c: Context, schema: z.ZodType<T>): Promise<T> {
  let raw: unknown
  try {
    raw = await c.req.json()
  } catch {
    throw new ApiError(400, 'invalid_json', 'Badan permintaan harus berupa JSON yang valid.')
  }
  const parsed = schema.safeParse(raw)
  if (!parsed.success) {
    throw new ApiError(
      422,
      'validation_error',
      'Data yang dikirim tidak valid.',
      parsed.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
    )
  }
  return parsed.data
}

/** Fixed-window per-key rate limiter stored in SQLite. */
export function rateLimit(db: Db, key: string, limit: number, windowSeconds: number): { allowed: boolean; retryAfter: number } {
  const nowSec = Math.floor(Date.now() / 1000)
  const windowStart = nowSec - (nowSec % windowSeconds)
  const row = db.get<{ window_start: number; count: number }>('SELECT window_start, count FROM rate_limits WHERE key = ?', key)
  if (Math.random() < 0.05) {
    db.run('DELETE FROM rate_limits WHERE window_start < ?', nowSec - 86_400)
  }
  if (!row || row.window_start !== windowStart) {
    db.run(
      'INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1) ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, count = 1',
      key,
      windowStart,
    )
    return { allowed: true, retryAfter: 0 }
  }
  if (row.count >= limit) return { allowed: false, retryAfter: windowStart + windowSeconds - nowSec }
  db.run('UPDATE rate_limits SET count = count + 1 WHERE key = ?', key)
  return { allowed: true, retryAfter: 0 }
}

export function enforceRateLimit(db: Db, key: string, limit: number, windowSeconds: number): void {
  const result = rateLimit(db, key, limit, windowSeconds)
  if (!result.allowed) {
    throw new ApiError(429, 'rate_limited', `Terlalu banyak permintaan. Coba lagi dalam ${result.retryAfter} detik.`, { retryAfter: result.retryAfter })
  }
}

export function clientIp(c: Context): string {
  return c.req.header('CF-Connecting-IP') || c.req.header('X-Forwarded-For')?.split(',')[0]?.trim() || 'local'
}

export interface AuditInput {
  actorId: string | null
  actorRole: string | null
  action: string
  entityType?: string
  entityId?: string
  detail?: Record<string, SqlParam>
}

/** Append-only audit event for privileged or sensitive actions. Never store secrets or private notes. */
export function logAudit(db: Db, input: AuditInput, nowIso: string): void {
  db.run(
    'INSERT INTO audit_events (id, actor_id, actor_role, action, entity_type, entity_id, detail_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    `aud_${crypto.randomUUID()}`,
    input.actorId,
    input.actorRole,
    input.action,
    input.entityType ?? '',
    input.entityId ?? '',
    JSON.stringify(input.detail ?? {}),
    nowIso,
  )
}
