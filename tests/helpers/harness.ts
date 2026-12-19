// Test harness: runs the real Hono API against an in-memory SQLite database using a
// node:sqlite adapter that mimics the Durable Object SqlStorage API.
import { createDb, type Db, type SqlCursorLike, type SqlExecLike } from '../../src/server/db/sql'

// Load node:sqlite through process.getBuiltinModule so Vite/Vitest does not try to transform it.
type DatabaseSyncType = import('node:sqlite').DatabaseSync
const { DatabaseSync } = process.getBuiltinModule('node:sqlite') as typeof import('node:sqlite')
import { ensureSchemaAndSeed } from '../../src/server/db/bootstrap'
import { createApp } from '../../src/server/app'

export interface TestEnv {
  db: Db
  raw: DatabaseSyncType
}

export function createTestEnv(): TestEnv {
  const raw = new DatabaseSync(':memory:')
  const sql: SqlExecLike = {
    exec<T extends Record<string, unknown>>(query: string, ...bindings: unknown[]): SqlCursorLike<T> {
      const trimmed = query.trim().toUpperCase()
      const isRead = trimmed.startsWith('SELECT') || trimmed.startsWith('WITH') || trimmed.startsWith('PRAGMA') || trimmed.startsWith('EXPLAIN')
      if (bindings.length === 0 && !isRead) {
        raw.exec(query)
        return { toArray: () => [] as T[], rowsWritten: 0 }
      }
      const stmt = raw.prepare(query)
      if (isRead) {
        const rows = stmt.all(...(bindings as never[])) as unknown as T[]
        return { toArray: () => rows, rowsWritten: 0 }
      }
      const info = stmt.run(...(bindings as never[])) as { changes: number | bigint }
      return { toArray: () => [] as T[], rowsWritten: Number(info.changes) }
    },
  }
  const db = createDb(sql, (fn) => {
    raw.exec('BEGIN')
    try {
      const result = fn()
      raw.exec('COMMIT')
      return result
    } catch (err) {
      raw.exec('ROLLBACK')
      throw err
    }
  })
  ensureSchemaAndSeed(db, new Date().toISOString())
  return { db, raw }
}

export function makeEnv(overrides: Partial<Env> = {}): Env {
  return {
    APP_NAME: 'AVENQARA',
    APP_ENV: 'test',
    POLICY_VERSION: 'test-policy-v1',
    TESTING_MODE: '1',
    ...overrides,
  } as Env
}

export interface TestClient {
  env: TestEnv
  app: ReturnType<typeof createApp>
  cookie: string
  request: (path: string, init?: { method?: string; body?: unknown; headers?: Record<string, string>; rawBody?: string }) => Promise<Response>
  json: <T = any>(path: string, init?: { method?: string; body?: unknown; headers?: Record<string, string>; rawBody?: string }) => Promise<{ status: number; data: T }>
}

export function createClient(testEnv: TestEnv, workerEnv: Env, opts: { today?: string; cookie?: string } = {}): TestClient {
  let now = opts.today ? new Date(`${opts.today}T12:00:00.000Z`) : new Date('2026-12-19T12:00:00.000Z')
  const app = createApp({ db: testEnv.db, env: workerEnv, now: () => now })
  const client: TestClient = {
    env: testEnv,
    app,
    cookie: opts.cookie ?? '',
    async request(path, init = {}) {
      const method = init.method ?? 'GET'
      const headers: Record<string, string> = { ...(init.headers ?? {}) }
      if (client.cookie) headers['Cookie'] = client.cookie
      let body: string | undefined
      if (init.rawBody !== undefined) {
        body = init.rawBody
        headers['Content-Type'] = headers['Content-Type'] ?? 'application/json'
      } else if (init.body !== undefined) {
        body = JSON.stringify(init.body)
        headers['Content-Type'] = 'application/json'
      }
      // Hono's fetch accepts the Worker env as the 2nd argument (in production it comes from the Worker runtime).
      const req = new Request(new URL(path, 'http://localhost'), { method, headers, body })
      const res = await app.fetch(req, workerEnv as never)
      const setCookie = res.headers.get('set-cookie')
      if (setCookie) {
        const first = setCookie.split(';')[0]
        if (first.startsWith('avenqara_session=')) {
          const value = first.slice('avenqara_session='.length)
          client.cookie = value ? first : ''
        }
      }
      return res
    },
    async json(path, init = {}) {
      const res = await client.request(path, init)
      let data: any = null
      const ct = res.headers.get('content-type') || ''
      if (ct.includes('application/json')) data = await res.json()
      else data = await res.text()
      return { status: res.status, data }
    },
  }
  return client
}

export function setToday(client: TestClient, date: string): void {
  // The app closure captured `now` via getter; we re-create the app for a new day in tests instead.
  void client
  void date
}

export async function registerLearner(client: TestClient, email: string, password = 'correct-horse-battery') {
  const res = await client.json('/api/auth/register', { method: 'POST', body: { email, password, displayName: 'Peserta' } })
  return res
}

export function defaultProfile(overrides: Record<string, unknown> = {}) {
  return { stage: 'baru', goal: 'konsistensi', minutesPerSession: 15, daysPerWeek: [1, 3, 5], consent: true, ...overrides }
}
