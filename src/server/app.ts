import { Hono } from 'hono'
import type { Db } from './db/sql'
import { ApiError, clientIp, enforceRateLimit, errorBody } from './lib/http'
import { resolveSessionUser } from './lib/session'
import { isValidDateString, toDateString } from '../shared/domain'
import type { AppEnv } from './types'
import { registerAuthRoutes } from './routes/auth'
import { registerLearnerRoutes } from './routes/learner'
import { registerContentRoutes } from './routes/content'
import { registerAdminRoutes } from './routes/admin'
import { registerAiRoutes } from './routes/ai'

export interface AppDeps {
  db: Db
  env: Env
  now?: () => Date
}

/**
 * Build the API application. Called inside the Durable Object for every request.
 * All private reads/writes go through session auth + ownership checks (docs/07 §3, PRD FR-09).
 */
export function createApp(deps: AppDeps): Hono<AppEnv> {
  const app = new Hono<AppEnv>()
  const now = deps.now ?? (() => new Date())

  app.use('/api/*', async (c, next) => {
    c.set('db', deps.db)
    c.set('user', null)

    // "Today" is a UTC calendar date (documented in the UI). QA can pin it via X-Test-Date
    // only when the TESTING_MODE env var is explicitly '1' (never set in production).
    let today = toDateString(now())
    const testDate = c.req.header('X-Test-Date')
    if (deps.env.TESTING_MODE === '1' && testDate && isValidDateString(testDate)) today = testDate
    c.set('today', today)

    // CSRF hardening: same-origin check for state-changing requests (cookie SameSite=Lax too).
    const method = c.req.method.toUpperCase()
    if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
      const origin = c.req.header('Origin')
      if (origin) {
        let originHost = ''
        let requestHost = ''
        try {
          originHost = new URL(origin).host
          requestHost = new URL(c.req.url).host
        } catch {
          throw new ApiError(403, 'origin_mismatch', 'Asal permintaan tidak diizinkan.')
        }
        if (originHost !== requestHost) throw new ApiError(403, 'origin_mismatch', 'Asal permintaan tidak diizinkan.')
      }
    }

    // Coarse global rate limit per IP for the whole API.
    enforceRateLimit(deps.db, `api:${clientIp(c)}`, 600, 60)

    const user = await resolveSessionUser(c)
    c.set('user', user)

    c.header('Cache-Control', 'no-store')
    c.header('X-Content-Type-Options', 'nosniff')
    c.header('X-Frame-Options', 'DENY')
    c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
    await next()
  })

  app.get('/api/health', (c) => c.json({ ok: true, name: deps.env.APP_NAME || 'AVENQARA', env: deps.env.APP_ENV || 'development', time: now().toISOString() }))

  registerAuthRoutes(app, deps)
  registerLearnerRoutes(app, deps)
  registerContentRoutes(app, deps)
  registerAiRoutes(app, deps)
  registerAdminRoutes(app, deps)

  app.notFound((c) => c.json(errorBody('not_found', 'Endpoint tidak ditemukan.'), 404))

  app.onError((err, c) => {
    if (err instanceof ApiError) {
      return c.json(errorBody(err.code, err.message, err.details), err.status)
    }
    // Log only a short message — never request bodies, cookies, notes or secrets.
    console.error('api_error', err instanceof Error ? err.message.slice(0, 200) : 'unknown')
    return c.json(errorBody('internal_error', 'Terjadi kesalahan pada server. Coba lagi beberapa saat lagi.'), 500)
  })

  return app
}
