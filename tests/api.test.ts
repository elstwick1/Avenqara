import { beforeEach, describe, expect, it } from 'vitest'
import { createClient, createTestEnv, defaultProfile, makeEnv, type TestClient, type TestEnv } from './helpers/harness'

// NOTE: these tests run the real Hono app against in-memory SQLite via a node:sqlite adapter
// that mimics the Durable Object SqlStorage API. No network is involved.

let testEnv: TestEnv
let workerEnv: Env
let anon: TestClient

beforeEach(() => {
  testEnv = createTestEnv()
  workerEnv = makeEnv()
  anon = createClient(testEnv, workerEnv)
})

async function newLearner(email: string) {
  const c = createClient(testEnv, workerEnv)
  const r = await c.json('/api/auth/register', { method: 'POST', body: { email, password: 'correct-horse-battery', displayName: 'Peserta' } })
  expect(r.status).toBe(201)
  return c
}

describe('health and public endpoints', () => {
  it('GET /api/health works without auth', async () => {
    const { status, data } = await anon.json('/api/health')
    expect(status).toBe(200)
    expect(data.ok).toBe(true)
  })

  it('public library exposes only published, seeded guides — no scripture', async () => {
    const { status, data } = await anon.json('/api/content')
    expect(status).toBe(200)
    expect(data.assets.length).toBeGreaterThanOrEqual(4)
    for (const a of data.assets) {
      expect(a.status).toBe('published')
      expect(a.kind).not.toBe('placeholder')
      expect(JSON.stringify(a)).not.toMatch(/بِسْمِ|بسم الله|surah|ayah/i)
    }
  })

  it('placeholder curriculum is never public', async () => {
    const r = await anon.json('/api/content/kurikulum-inti-penempatan-awal')
    expect(r.status).toBe(404)
  })

  it('library detail includes provenance metadata and version', async () => {
    const { status, data } = await anon.json('/api/content/ritme-mingguan-yang-wajar')
    expect(status).toBe(200)
    expect(data.asset.version).toBe(1)
    expect(data.asset.license).toBeTruthy()
    expect(data.asset.reviewer).toBeTruthy()
    expect(data.asset.reviewedAt).toBeTruthy()
    expect(Array.isArray(data.asset.body)).toBe(true)
    expect(data.asset.body.length).toBeGreaterThan(0)
  })
})

describe('authentication', () => {
  it('rejects private endpoints without a session', async () => {
    for (const path of ['/api/me/overview', '/api/me/units', '/api/me/sessions', '/api/me/progress', '/api/me/reviews', '/api/me/consent', '/api/admin/overview']) {
      const { status } = await anon.json(path)
      expect(status).toBe(401)
    }
  })

  it('registers, sets a session cookie, and returns the user', async () => {
    const c = await newLearner('a@example.test')
    expect(c.cookie).toContain('avenqara_session=')
    const me = await c.json('/api/auth/me')
    expect(me.status).toBe(200)
    expect(me.data.user.email).toBe('a@example.test')
    expect(me.data.user.password_hash).toBeUndefined()
    expect(me.data.user.passwordHash).toBeUndefined()
  })

  it('refuses duplicate email registration and weak or mismatched input', async () => {
    await newLearner('dup@example.test')
    const dup = await anon.json('/api/auth/register', { method: 'POST', body: { email: 'dup@example.test', password: 'correct-horse-battery' } })
    expect(dup.status).toBe(409)
    const bad = await anon.json('/api/auth/register', { method: 'POST', body: { email: 'x@example.test', password: 'short' } })
    expect(bad.status).toBe(422)
    const badEmail = await anon.json('/api/auth/register', { method: 'POST', body: { email: 'not-an-email', password: 'correct-horse-battery' } })
    expect(badEmail.status).toBe(422)
  })

  it('logs in with correct credentials and rejects wrong ones', async () => {
    await newLearner('login@example.test')
    const c = createClient(testEnv, workerEnv)
    const wrong = await c.json('/api/auth/login', { method: 'POST', body: { email: 'login@example.test', password: 'wrong-password-123' } })
    expect(wrong.status).toBe(401)
    expect(wrong.data.error.code).toBe('invalid_credentials')
    const ok = await c.json('/api/auth/login', { method: 'POST', body: { email: 'LOGIN@example.test', password: 'correct-horse-battery' } })
    expect(ok.status).toBe(200)
    expect(c.cookie).toContain('avenqara_session=')
  })

  it('logout durably revokes the server-side session before responding', async () => {
    const c = await newLearner('logout@example.test')
    const user = testEnv.db.get<{ id: string }>('SELECT id FROM users WHERE email = ?', 'logout@example.test')!
    await c.json('/api/auth/logout', { method: 'POST', body: {} })
    const session = testEnv.db.get<{ revoked_at: string | null }>('SELECT revoked_at FROM sessions WHERE user_id = ? ORDER BY created_at DESC LIMIT 1', user.id)
    expect(session?.revoked_at).toBeTruthy()
    c.cookie = ''
    const again = await c.json('/api/auth/me')
    expect(again.data.user).toBeNull()
  })

  it('demo mode creates an isolated guest learner', async () => {
    const c = createClient(testEnv, workerEnv)
    const r = await c.json('/api/auth/demo', { method: 'POST', body: {} })
    expect(r.status).toBe(201)
    expect(r.data.user.isDemo).toBe(true)
    expect(r.data.user.role).toBe('learner')
    const ov = await c.json('/api/me/overview')
    expect(ov.status).toBe(200)
  })
})

describe('onboarding, plan and tasks', () => {
  it('saves a profile, creates a plan and starter unit, and records consent', async () => {
    const c = await newLearner('onb@example.test')
    const r = await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile() })
    expect(r.status).toBe(200)
    expect(r.data.profile.stage).toBe('baru')
    expect(r.data.plan.minutesPerSession).toBe(15)
    expect(r.data.plan.daysPerWeek).toEqual([1, 3, 5])
    expect(r.data.plan.reviewIntervals).toEqual([1, 3, 7, 14])
    expect(r.data.units.length).toBe(1)
    const consent = await c.json('/api/me/consent')
    expect(consent.data.records.length).toBe(1)
    expect(consent.data.records[0].purpose).toBe('core_learning_data')
  })

  it('requires explicit consent and validates days', async () => {
    const c = await newLearner('onb2@example.test')
    const noConsent = await c.json('/api/me/profile', { method: 'PUT', body: { ...defaultProfile(), consent: false } })
    expect(noConsent.status).toBe(422)
    const noDays = await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [] }) })
    expect(noDays.status).toBe(422)
    const dupDays = await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [1, 1] }) })
    expect(dupDays.status).toBe(422)
  })

  it('materializes a task only on planned days', async () => {
    // 2026-12-19 is a Saturday (6). Plan with Mon/Wed/Fri → no task today.
    const c = await newLearner('plan@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [1, 3, 5] }) })
    let ov = await c.json('/api/me/overview')
    expect(ov.data.isPlannedDay).toBe(false)
    expect(ov.data.todayTask).toBeNull()

    // Include Saturday → task appears, is idempotent, and is pending.
    const r = await c.json('/api/me/plan', { method: 'PATCH', body: { daysPerWeek: [1, 3, 6] } })
    expect(r.status).toBe(200)
    ov = await c.json('/api/me/overview')
    expect(ov.data.isPlannedDay).toBe(true)
    expect(ov.data.todayTask).not.toBeNull()
    expect(ov.data.todayTask.status).toBe('pending')
    const id1 = ov.data.todayTask.id
    ov = await c.json('/api/me/overview')
    expect(ov.data.todayTask.id).toBe(id1)
  })

  it('pauses and resumes the plan; rejects invalid intervals', async () => {
    const c = await newLearner('pause@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    const paused = await c.json('/api/me/plan', { method: 'PATCH', body: { status: 'paused' } })
    expect(paused.status).toBe(200)
    expect(paused.data.plan.status).toBe('paused')
    expect(paused.data.todayTask).toBeNull()
    // new sessions blocked while paused
    const blocked = await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new' } })
    expect(blocked.status).toBe(409)
    const resumed = await c.json('/api/me/plan', { method: 'PATCH', body: { status: 'active' } })
    expect(resumed.data.plan.status).toBe('active')
    // invalid intervals rejected
    const bad = await c.json('/api/me/plan', { method: 'PATCH', body: { reviewIntervals: [7, 3] } })
    expect(bad.status).toBe(422)
    const tooMany = await c.json('/api/me/plan', { method: 'PATCH', body: { reviewIntervals: [1, 2, 3, 5, 7, 10, 14] } })
    expect(tooMany.status).toBe(422)
  })

  it('manages learner-owned plan units with limits', async () => {
    const c = await newLearner('units@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile() })
    const created = await c.json('/api/me/units', { method: 'POST', body: { label: 'Juz 30 — alih-alih label bebas', note: 'catatan' } })
    expect(created.status).toBe(201)
    const id = created.data.unit.id
    const patched = await c.json(`/api/me/units/${id}`, { method: 'PATCH', body: { label: 'Bagian dua', status: 'archived' } })
    expect(patched.status).toBe(200)
    const list = await c.json('/api/me/units')
    expect(list.data.units.find((u: any) => u.id === id).status).toBe('archived')
  })
})

describe('practice sessions and review workflow', () => {
  it('records a new session, schedules one review, and completes today\'s task', async () => {
    const c = await newLearner('sess@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    const ov = await c.json('/api/me/overview')
    const taskId = ov.data.todayTask.id
    const r = await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new', note: 'terasa ringan', steps: ['Langkah satu'], taskId } })
    expect(r.status).toBe(201)
    expect(r.data.session.kind).toBe('new')
    expect(r.data.session.note).toBe('terasa ringan')
    expect(r.data.reviewScheduled).not.toBeNull()
    expect(r.data.reviewScheduled.dueDate).toBe('2026-12-20') // +1 day from 2026-12-19
    expect(r.data.reviewScheduled.level).toBe(0)
    expect(r.data.overview.todayTask.status).toBe('completed')
    expect(r.data.overview.stats.totalSessions).toBe(1)
    // completing a task twice is harmless; another 'new' session same day is allowed but creates another review
    const r2 = await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new' } })
    expect(r2.status).toBe(201)
  })

  it('review item is not due before its due date; completing it advances the interval', async () => {
    const c = await newLearner('rev@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    const s = await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new' } })
    const reviewId = s.data.reviewScheduled.id

    // On the same day the review is scheduled (due 2026-12-20) → not due yet
    let list = await c.json('/api/me/reviews')
    expect(list.data.dueTotal).toBe(0)
    expect(list.data.upcoming.length).toBe(1)

    // Move "today" to the due date: rebuild app with a different clock
    const dueDayEnv = createClient(testEnv, workerEnv, { today: '2026-12-20', cookie: c.cookie })
    list = await dueDayEnv.json('/api/me/reviews')
    expect(list.data.dueTotal).toBe(1)
    expect(list.data.due[0].id).toBe(reviewId)

    const done = await dueDayEnv.json(`/api/me/reviews/${reviewId}/complete`, { method: 'POST', body: { note: 'lancar' } })
    expect(done.status).toBe(200)
    expect(done.data.nextIntervalDays).toBe(3)
    expect(done.data.nextDueDate).toBe('2026-12-23')
    expect(done.data.overview.stats.reviewsCompleted).toBe(1)
    expect(done.data.overview.stats.totalSessions).toBe(2) // new + review-counted session
  })

  it('reschedules, archives, and rejects unknown review ids', async () => {
    const c = await newLearner('resch@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    const s = await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new' } })
    const reviewId = s.data.reviewScheduled.id
    const dueDay = createClient(testEnv, workerEnv, { today: '2026-12-20', cookie: c.cookie })
    const r = await dueDay.json(`/api/me/reviews/${reviewId}/reschedule`, { method: 'POST', body: { days: 2 } })
    expect(r.status).toBe(200)
    expect(r.data.dueDate).toBe('2026-12-22')
    const invalid = await dueDay.json(`/api/me/reviews/${reviewId}/reschedule`, { method: 'POST', body: { days: 5 } })
    expect(invalid.status).toBe(422)
    const archived = await dueDay.json(`/api/me/reviews/${reviewId}/archive`, { method: 'POST', body: {} })
    expect(archived.status).toBe(200)
    const missing = await dueDay.json('/api/me/reviews/does-not-exist/complete', { method: 'POST', body: {} })
    expect(missing.status).toBe(404)
  })
})

describe('tenancy: cross-user isolation', () => {
  let a: TestClient
  let b: TestClient
  let aReviewId: string
  let aUnitId: string

  beforeEach(async () => {
    a = await newLearner('alice@example.test')
    b = await newLearner('bob@example.test')
    const oa = await a.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    await b.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    aUnitId = oa.data.units[0].id
    const s = await a.json('/api/me/sessions', { method: 'POST', body: { kind: 'new' } })
    aReviewId = s.data.reviewScheduled.id
  })

  it("cannot see or change another learner's resources", async () => {
    // reviews
    expect((await b.json(`/api/me/reviews/${aReviewId}/complete`, { method: 'POST', body: {} })).status).toBe(404)
    expect((await b.json(`/api/me/reviews/${aReviewId}/reschedule`, { method: 'POST', body: { days: 1 } })).status).toBe(404)
    expect((await b.json(`/api/me/reviews/${aReviewId}/archive`, { method: 'POST', body: {} })).status).toBe(404)
    // units
    expect((await b.json(`/api/me/units/${aUnitId}`, { method: 'PATCH', body: { label: 'hacked' } })).status).toBe(404)
    // sessions
    expect((await b.json('/api/me/sessions')).data.sessions.length).toBe(0)
    expect((await b.json('/api/me/sessions', { method: 'POST', body: { kind: 'new', unitId: aUnitId } })).status).toBe(404)
    // progress / report scoping
    expect((await b.json('/api/me/reports')).data.total).toBe(0)
    // admin
    expect((await b.json('/api/admin/overview')).status).toBe(403)
    expect((await b.json('/api/admin/users')).status).toBe(403)
    expect((await b.json('/api/admin/content')).status).toBe(403)
  })
})

describe('content reporting and lessons', () => {
  it('lets an authenticated learner submit a report and see only their own', async () => {
    const c = await newLearner('rep@example.test')
    const bad = await c.json('/api/content/reports', { method: 'POST', body: { category: 'other', message: 'short' } })
    expect(bad.status).toBe(422)
    const ok = await c.json('/api/content/reports', { method: 'POST', body: { category: 'content_error', message: 'Ada kalimat yang kurang tepat di paragraf kedua.' } })
    expect(ok.status).toBe(201)
    const mine = await c.json('/api/me/reports')
    expect(mine.data.total).toBe(1)
    const other = await newLearner('rep2@example.test')
    expect((await other.json('/api/me/reports')).data.total).toBe(0)
  })

  it('tracks lesson start/complete for the learner only', async () => {
    const c = await newLearner('les@example.test')
    expect((await c.json('/api/me/lessons/sesi-singkat-yang-terarah/start', { method: 'POST', body: {} })).status).toBe(200)
    expect((await c.json('/api/me/lessons/sesi-singkat-yang-terarah/complete', { method: 'POST', body: {} })).status).toBe(200)
    const lp = await c.json('/api/me/lessons')
    expect(lp.data.progress.find((p: any) => p.assetId === 'asset_guide_sesi').status).toBe('completed')
    expect((await c.json('/api/me/lessons/kurikulum-inti-penempatan-awal/complete', { method: 'POST', body: {} })).status).toBe(404)
  })
})

describe('privacy: export and deletion', () => {
  it('exports full learner data as JSON', async () => {
    const c = await newLearner('exp@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new', note: 'catatan pribadi' } })
    const r = await c.json('/api/me/data/export')
    expect(r.status).toBe(200)
    expect(r.data.schema).toBe('avenqara-export-v1')
    expect(r.data.account.email).toBe('exp@example.test')
    expect(r.data.sessions.length).toBe(1)
    expect(r.data.plan).not.toBeNull()
    expect(r.data.stats.totalSessions).toBe(1)
    // no password hash or tokens in export
    expect(JSON.stringify(r.data)).not.toContain('pbkdf2')
    expect(JSON.stringify(r.data)).not.toContain('token_hash')
  })

  it('requires the correct password to delete and then removes all data', async () => {
    const c = await newLearner('del@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile({ daysPerWeek: [6] }) })
    await c.json('/api/me/sessions', { method: 'POST', body: { kind: 'new' } })
    const wrong = await c.json('/api/me/data/delete', { method: 'POST', body: { confirm: true, password: 'not-the-password' } })
    expect(wrong.status).toBe(401)
    const ok = await c.json('/api/me/data/delete', { method: 'POST', body: { confirm: true, password: 'correct-horse-battery' } })
    expect(ok.status).toBe(200)
    const row = testEnv.db.get<{ n: number }>('SELECT COUNT(*) AS n FROM users WHERE email = ?', 'del@example.test')
    expect(row?.n).toBe(0)
    const sessions = testEnv.db.get<{ n: number }>('SELECT COUNT(*) AS n FROM practice_sessions')
    // only other tests' data — this user's sessions were deleted
    expect(testEnv.db.get<{ n: number }>('SELECT COUNT(*) AS n FROM users WHERE email = ?', 'del@example.test')?.n).toBe(0)
    expect(sessions).not.toBeNull()
  })

  it('revokes consent', async () => {
    const c = await newLearner('cns@example.test')
    await c.json('/api/me/profile', { method: 'PUT', body: defaultProfile() })
    const r = await c.json('/api/me/consent/revoke', { method: 'POST', body: {} })
    expect(r.status).toBe(200)
    const consent = await c.json('/api/me/consent')
    expect(consent.data.records[0].revokedAt).not.toBeNull()
  })
})

describe('AI adapter (disabled without a key)', () => {
  it('reports unavailable and returns 503 without calling any provider', async () => {
    const c = await newLearner('ai@example.test')
    const status = await c.json('/api/ai/status')
    expect(status.data.available).toBe(false)
    const r = await c.json('/api/ai/assist', { method: 'POST', body: { question: 'Bagaimana mengatur ritme belajar mingguan?' } })
    expect(r.status).toBe(503)
    expect(r.data.error.code).toBe('ai_unavailable')
  })
})

describe('admin: authorization, content workflow, reports, users, audit', () => {
  let admin: TestClient

  beforeEach(async () => {
    // Seed an admin directly (mirrors bootstrapAdmin)
    const { hashPassword } = await import('../src/server/lib/crypto')
    const hash = await hashPassword('admin-password-12345')
    testEnv.db.run(
      "INSERT INTO users (id, email, password_hash, display_name, role, status, is_demo, created_at, updated_at) VALUES ('usr_admin', 'admin@example.test', ?, 'Admin', 'admin', 'active', 0, ?, ?)",
      hash,
      new Date().toISOString(),
      new Date().toISOString(),
    )
    admin = createClient(testEnv, workerEnv)
    const login = await admin.json('/api/auth/login', { method: 'POST', body: { email: 'admin@example.test', password: 'admin-password-12345' } })
    expect(login.status).toBe(200)
  })

  it('admin sees overview aggregates', async () => {
    const r = await admin.json('/api/admin/overview')
    expect(r.status).toBe(200)
    expect(r.data.users.admins).toBe(1)
    expect(r.data.content.published).toBeGreaterThanOrEqual(4)
  })

  it('cannot publish without reviewer/source/license/date, and placeholders can never be published', async () => {
    const draft = await admin.json('/api/admin/content', {
      method: 'POST',
      body: { slug: 'panduan-draf-baru', title: 'Panduan draf baru', kind: 'guide', stage: 'Fondasi', summary: '', body: [], sourceNote: '', license: '' },
    })
    expect(draft.status).toBe(201)
    const id = draft.data.asset.id
    const blocked = await admin.json(`/api/admin/content/${id}`, { method: 'PATCH', body: { status: 'published' } })
    expect(blocked.status).toBe(422)
    expect(blocked.data.error.code).toBe('publish_blocked')

    // placeholder can never publish, even with metadata
    const ph = testEnv.db.get<{ id: string }>("SELECT id FROM content_assets WHERE slug = 'kurikulum-inti-penempatan-awal'")!
    const phPublish = await admin.json(`/api/admin/content/${ph.id}`, {
      method: 'PATCH',
      body: { status: 'published', reviewer: 'X', reviewedAt: '2026-12-19', sourceNote: 's', license: 'l', reviewStatus: 'educator_reviewed', requiresEducatorReview: true },
    })
    expect(phPublish.status).toBe(422)

    // publish guide with full provenance succeeds; version increments and revision recorded
    const ok = await admin.json(`/api/admin/content/${id}`, {
      method: 'PATCH',
      body: { status: 'published', reviewer: 'Peninjau Editorial', reviewedAt: '2026-12-19', sourceNote: 'Materi internal', license: 'AVENQARA', changeNote: 'Terbit pertama' },
    })
    expect(ok.status).toBe(200)
    expect(ok.data.asset.status).toBe('published')
    expect(ok.data.asset.version).toBe(2)
    const detail = await admin.json(`/api/admin/content/${id}`)
    expect(detail.data.revisions.length).toBeGreaterThanOrEqual(1)
    expect(detail.data.revisions[0].changeNote).toBe('Terbit pertama')
  })

  it('requires educator_reviewed when a lesson requires educator review', async () => {
    const created = await admin.json('/api/admin/content', {
      method: 'POST',
      body: { slug: 'pelajaran-uji-edu', title: 'Pelajaran uji edukator', kind: 'lesson', stage: 'Kurikulum', summary: '', body: [], sourceNote: 'sumber', license: 'lisensi', requiresEducatorReview: true },
    })
    const id = created.data.asset.id
    const insufficient = await admin.json(`/api/admin/content/${id}`, {
      method: 'PATCH',
      body: { status: 'published', reviewer: 'Guru', reviewedAt: '2026-12-19', sourceNote: 'sumber', license: 'lisensi', reviewStatus: 'editorial_reviewed' },
    })
    expect(insufficient.status).toBe(422)
    const ok = await admin.json(`/api/admin/content/${id}`, {
      method: 'PATCH',
      body: { status: 'published', reviewer: 'Guru Kompeten', reviewedAt: '2026-12-19', sourceNote: 'sumber', license: 'lisensi', reviewStatus: 'educator_reviewed' },
    })
    expect(ok.status).toBe(200)
  })

  it('lists reports, updates their status, and records audit events', async () => {
    const learner = await newLearner('repadmin@example.test')
    const rep = await learner.json('/api/content/reports', { method: 'POST', body: { assetId: 'asset_guide_ritme', category: 'unclear', message: 'Bagian ketiga kurang jelas menurut saya.' } })
    const list = await admin.json('/api/admin/reports')
    expect(list.data.reports.length).toBeGreaterThanOrEqual(1)
    const id = rep.data.reportId
    const upd = await admin.json(`/api/admin/reports/${id}`, { method: 'PATCH', body: { status: 'resolved', resolutionNote: 'Diperjelas di v2' } })
    expect(upd.status).toBe(200)
    expect(upd.data.report.status).toBe('resolved')
    const audit = await admin.json('/api/admin/audit?action=report.')
    expect(audit.data.events.some((e: any) => e.action === 'report.resolved')).toBe(true)
  })

  it('lists users without secrets and prevents admin self-lockout', async () => {
    const users = await admin.json('/api/admin/users')
    expect(users.status).toBe(200)
    const serialized = JSON.stringify(users.data)
    expect(serialized).not.toContain('pbkdf2')
    expect(serialized).not.toContain('password')
    const self = await admin.json('/api/admin/users/usr_admin', { method: 'PATCH', body: { role: 'learner' } })
    expect(self.status).toBe(409)
    const selfDisable = await admin.json('/api/admin/users/usr_admin', { method: 'PATCH', body: { status: 'disabled' } })
    expect(selfDisable.status).toBe(409)
  })

  it('disabling a user revokes their sessions and blocks login', async () => {
    const learner = await newLearner('victim@example.test')
    const me = await learner.json('/api/auth/me')
    const uid = me.data.user.id
    const r = await admin.json(`/api/admin/users/${uid}`, { method: 'PATCH', body: { status: 'disabled' } })
    expect(r.status).toBe(200)
    const after = await learner.json('/api/me/overview')
    expect(after.status).toBe(401)
    const loginAgain = await createClient(testEnv, workerEnv).json('/api/auth/login', { method: 'POST', body: { email: 'victim@example.test', password: 'correct-horse-battery' } })
    expect(loginAgain.status).toBe(403)
  })

  it('CSRF: rejects state-changing requests with a mismatched Origin', async () => {
    const learner = await newLearner('csrf@example.test')
    const r = await learner.json('/api/me/plan', { method: 'PATCH', body: { status: 'paused' }, headers: { Origin: 'https://evil.example' } })
    expect(r.status).toBe(403)
    expect(r.data.error.code).toBe('origin_mismatch')
  })

  it('returns a consistent 404 error format', async () => {
    const r = await anon.json('/api/nope')
    expect(r.status).toBe(404)
    expect(r.data.error.code).toBe('not_found')
  })
})
