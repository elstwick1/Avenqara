import type { Hono } from 'hono'
import { z } from 'zod'
import type { AppDeps } from '../app'
import { ApiError, enforceRateLimit, logAudit, parseBody } from '../lib/http'
import { requireUser } from '../lib/authz'
import { randomId } from '../lib/crypto'
import { deleteUserData } from '../lib/privacy'
import { getAiStatus } from '../lib/ai'
import {
  computeStats,
  countDueReviews,
  getPlan,
  getProfile,
  getReview,
  getTask,
  listDueReviews,
  listSessions,
  listUnits,
  listUpcomingReviews,
  materializeTodayTask,
  mapSession,
} from '../repo'
import {
  DEFAULT_INTERVALS,
  ALLOWED_INTERVALS,
  MAX_INTERVALS,
  addDays,
  isPlannedDay,
  nextReviewDue,
  sanitizeNote,
} from '../../shared/domain'
import type { AppEnv } from '../types'
import type { LearnerOverview, ReviewItem } from '../../shared/types'

const daysSchema = z
  .array(z.number().int().min(0).max(6))
  .min(1)
  .max(7)
  .refine((d) => new Set(d).size === d.length, 'Hari tidak boleh duplikat.')

const intervalsSchema = z
  .array(z.number().int())
  .min(1)
  .max(MAX_INTERVALS)
  .refine((arr) => arr.every((n) => (ALLOWED_INTERVALS as readonly number[]).includes(n)), 'Jeda tidak didukung.')
  .refine((arr) => new Set(arr).size === arr.length, 'Jeda tidak boleh duplikat.')
  .refine((arr) => arr.every((n, i) => i === 0 || n > arr[i - 1]), 'Jeda harus berurutan naik.')

const profileSchema = z.object({
  stage: z.enum(['baru', 'mulai_kembali', 'berjalan']),
  goal: z.enum(['konsistensi', 'mulai_baru', 'mengulang', 'menambah']),
  minutesPerSession: z.number().int().min(5).max(60),
  daysPerWeek: daysSchema,
  consent: z.literal(true),
})

const planSchema = z.object({
  status: z.enum(['active', 'paused']).optional(),
  minutesPerSession: z.number().int().min(5).max(60).optional(),
  daysPerWeek: daysSchema.optional(),
  reviewIntervals: intervalsSchema.optional(),
  dailyReviewLimit: z.number().int().min(1).max(50).optional(),
})

const sessionSchema = z.object({
  kind: z.enum(['new', 'review']),
  unitId: z.string().max(60).nullable().optional(),
  title: z.string().trim().max(120).optional(),
  durationMinutes: z.number().int().min(1).max(180).optional(),
  note: z.string().max(1000).optional(),
  steps: z.array(z.string().max(120)).max(12).optional(),
  taskId: z.string().max(60).optional(),
})

function buildOverview(db: AppEnv['Variables']['db'], userId: string, today: string): LearnerOverview {
  const profile = getProfile(db, userId)
  const plan = getPlan(db, userId)
  let todayTask = null
  if (plan) todayTask = materializeTodayTask(db, userId, plan, today)
  const limit = plan?.dailyReviewLimit ?? 10
  const stats = computeStats(db, userId, today)
  return {
    profile,
    plan,
    today,
    isPlannedDay: plan ? isPlannedDay(plan.daysPerWeek, today) : false,
    todayTask,
    dueReviews: listDueReviews(db, userId, today, limit),
    dueReviewsTotal: countDueReviews(db, userId, today),
    upcomingReviews: listUpcomingReviews(db, userId, today, 10),
    units: listUnits(db, userId),
    stats,
  }
}

export function registerLearnerRoutes(app: Hono<AppEnv>, _deps: AppDeps): void {
  // ---------------- overview ----------------
  app.get('/api/me/overview', (c) => {
    const user = requireUser(c)
    return c.json(buildOverview(c.get('db'), user.id, c.get('today')))
  })

  // ---------------- onboarding / profile ----------------
  app.put('/api/me/profile', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const body = await parseBody(c, profileSchema)
    const nowIso = new Date().toISOString()
    const existing = getProfile(db, user.id)
    const days = [...body.daysPerWeek].sort((a, b) => a - b)

    db.tx(() => {
      if (existing) {
        db.run(
          'UPDATE learner_profiles SET stage = ?, goal = ?, minutes_per_session = ?, days_per_week = ?, updated_at = ? WHERE user_id = ?',
          body.stage,
          body.goal,
          body.minutesPerSession,
          JSON.stringify(days),
          nowIso,
          user.id,
        )
      } else {
        db.run(
          'INSERT INTO learner_profiles (user_id, stage, goal, minutes_per_session, days_per_week, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
          user.id,
          body.stage,
          body.goal,
          body.minutesPerSession,
          JSON.stringify(days),
          nowIso,
          nowIso,
        )
      }

      const plan = getPlan(db, user.id)
      if (plan) {
        db.run(
          "UPDATE learning_plans SET minutes_per_session = ?, days_per_week = ?, status = 'active', updated_at = ? WHERE id = ?",
          body.minutesPerSession,
          JSON.stringify(days),
          nowIso,
          plan.id,
        )
      } else {
        const planId = randomId('pln')
        db.run(
          `INSERT INTO learning_plans (id, user_id, status, minutes_per_session, days_per_week, review_intervals, daily_review_limit, created_at, updated_at)
           VALUES (?, ?, 'active', ?, ?, ?, 10, ?, ?)`,
          planId,
          user.id,
          body.minutesPerSession,
          JSON.stringify(days),
          JSON.stringify(DEFAULT_INTERVALS),
          nowIso,
          nowIso,
        )
        // One starter unit so a plan is immediately usable. Learner can rename, add, archive.
        db.run(
          "INSERT INTO plan_units (id, user_id, plan_id, label, note, status, created_at, updated_at) VALUES (?, ?, ?, ?, '', 'active', ?, ?)",
          randomId('unt'),
          user.id,
          planId,
          'Bagian pertama',
          nowIso,
          nowIso,
        )
      }

      // Consent record (specific, revocable; see /api/me/consent).
      const activeConsent = db.get<{ id: string }>(
        "SELECT id FROM consent_records WHERE user_id = ? AND purpose = 'core_learning_data' AND revoked_at IS NULL",
        user.id,
      )
      if (!activeConsent) {
        db.run(
          'INSERT INTO consent_records (id, user_id, purpose, policy_version, granted_at, revoked_at) VALUES (?, ?, ?, ?, ?, NULL)',
          randomId('cns'),
          user.id,
          'core_learning_data',
          c.env.POLICY_VERSION || 'unknown',
          nowIso,
        )
      }
    })

    logAudit(db, { actorId: user.id, actorRole: user.role, action: existing ? 'profile.updated' : 'onboarding.completed', entityType: 'learner_profile', entityId: user.id }, nowIso)
    return c.json(buildOverview(db, user.id, c.get('today')))
  })

  // ---------------- plan ----------------
  app.patch('/api/me/plan', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const plan = getPlan(db, user.id)
    if (!plan) throw new ApiError(404, 'no_plan', 'Belum ada rencana. Selesaikan onboarding terlebih dahulu.')
    const body = await parseBody(c, planSchema)
    const nowIso = new Date().toISOString()
    const next = {
      status: body.status ?? plan.status,
      minutesPerSession: body.minutesPerSession ?? plan.minutesPerSession,
      daysPerWeek: body.daysPerWeek ? [...body.daysPerWeek].sort((a, b) => a - b) : plan.daysPerWeek,
      reviewIntervals: body.reviewIntervals ?? plan.reviewIntervals,
      dailyReviewLimit: body.dailyReviewLimit ?? plan.dailyReviewLimit,
    }
    db.run(
      'UPDATE learning_plans SET status = ?, minutes_per_session = ?, days_per_week = ?, review_intervals = ?, daily_review_limit = ?, updated_at = ? WHERE id = ? AND user_id = ?',
      next.status,
      next.minutesPerSession,
      JSON.stringify(next.daysPerWeek),
      JSON.stringify(next.reviewIntervals),
      next.dailyReviewLimit,
      nowIso,
      plan.id,
      user.id,
    )
    logAudit(db, { actorId: user.id, actorRole: user.role, action: next.status !== plan.status ? (next.status === 'paused' ? 'plan.paused' : 'plan.resumed') : 'plan.updated', entityType: 'learning_plan', entityId: plan.id }, nowIso)
    return c.json(buildOverview(db, user.id, c.get('today')))
  })

  // ---------------- plan units (learner-authored labels only; no scripture) ----------------
  app.get('/api/me/units', (c) => {
    const user = requireUser(c)
    return c.json({ units: listUnits(c.get('db'), user.id, true) })
  })

  app.post('/api/me/units', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    enforceRateLimit(db, `units:create:${user.id}`, 60, 3600)
    const plan = getPlan(db, user.id)
    if (!plan) throw new ApiError(409, 'no_plan', 'Buat rencana terlebih dahulu.')
    const body = await parseBody(c, z.object({ label: z.string().trim().min(1).max(80), note: z.string().trim().max(200).optional() }))
    const count = db.get<{ n: number }>("SELECT COUNT(*) AS n FROM plan_units WHERE user_id = ? AND status = 'active'", user.id)?.n ?? 0
    if (count >= 30) throw new ApiError(409, 'unit_limit', 'Batas 30 bagian aktif tercapai. Arsipkan bagian lain terlebih dahulu.')
    const nowIso = new Date().toISOString()
    const id = randomId('unt')
    db.run(
      "INSERT INTO plan_units (id, user_id, plan_id, label, note, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'active', ?, ?)",
      id,
      user.id,
      plan.id,
      body.label,
      sanitizeNote(body.note ?? ''),
      nowIso,
      nowIso,
    )
    return c.json({ unit: { id, label: body.label, note: sanitizeNote(body.note ?? ''), status: 'active', createdAt: nowIso, updatedAt: nowIso } }, 201)
  })

  app.patch('/api/me/units/:id', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const id = c.req.param('id')
    const owned = db.get<{ id: string }>('SELECT id FROM plan_units WHERE id = ? AND user_id = ?', id, user.id)
    if (!owned) throw new ApiError(404, 'not_found', 'Bagian tidak ditemukan.')
    const body = await parseBody(
      c,
      z.object({ label: z.string().trim().min(1).max(80).optional(), note: z.string().max(200).optional(), status: z.enum(['active', 'archived']).optional() }),
    )
    const nowIso = new Date().toISOString()
    if (body.label !== undefined) db.run('UPDATE plan_units SET label = ?, updated_at = ? WHERE id = ? AND user_id = ?', body.label, nowIso, id, user.id)
    if (body.note !== undefined) db.run('UPDATE plan_units SET note = ?, updated_at = ? WHERE id = ? AND user_id = ?', sanitizeNote(body.note), nowIso, id, user.id)
    if (body.status !== undefined) db.run('UPDATE plan_units SET status = ?, updated_at = ? WHERE id = ? AND user_id = ?', body.status, nowIso, id, user.id)
    return c.json({ ok: true })
  })

  // ---------------- practice sessions ----------------
  app.get('/api/me/sessions', (c) => {
    const user = requireUser(c)
    const limitRaw = Number(c.req.query('limit') ?? 50)
    const limit = Number.isFinite(limitRaw) ? Math.min(Math.max(Math.trunc(limitRaw), 1), 200) : 50
    return c.json({ sessions: listSessions(c.get('db'), user.id, limit) })
  })

  app.post('/api/me/sessions', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    enforceRateLimit(db, `sessions:create:${user.id}`, 120, 3600)
    const body = await parseBody(c, sessionSchema)
    const plan = getPlan(db, user.id)
    if (!plan) throw new ApiError(409, 'no_plan', 'Buat rencana terlebih dahulu.')

    const today = c.get('today')
    if (body.kind === 'new' && plan.status === 'paused') {
      throw new ApiError(409, 'plan_paused', 'Rencana sedang dijeda. Aktifkan kembali untuk mencatat sesi baru.')
    }
    const nowIso = new Date().toISOString()
    const id = randomId('ses')
    const note = sanitizeNote(body.note ?? '')
    const steps = (body.steps ?? []).map((s) => s.slice(0, 120))
    const duration = body.durationMinutes ?? plan.minutesPerSession
    const unitId = body.unitId ?? null
    if (unitId) {
      const unit = db.get<{ id: string }>('SELECT id FROM plan_units WHERE id = ? AND user_id = ?', unitId, user.id)
      if (!unit) throw new ApiError(404, 'unit_not_found', 'Bagian yang dipilih tidak ditemukan.')
    }
    const unit = unitId ? db.get<{ label: string }>('SELECT label FROM plan_units WHERE id = ?', unitId) : null
    const title = body.title?.trim() || (unit ? `${body.kind === 'new' ? 'Sesi baru' : 'Murajaah'} · ${unit.label}` : body.kind === 'new' ? 'Sesi belajar mandiri' : 'Murajaah mandiri')

    let createdReview: ReviewItem | null = null

    db.tx(() => {
      db.run(
        `INSERT INTO practice_sessions (id, user_id, task_id, unit_id, kind, title, completed_at, local_date, duration_minutes, note, steps_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        id,
        user.id,
        body.taskId ?? null,
        unitId,
        body.kind,
        title,
        nowIso,
        today,
        duration,
        note,
        JSON.stringify(steps),
      )

      // Complete the linked task (only if owned + pending) or today's matching 'new' task.
      if (body.taskId) {
        const task = getTask(db, user.id, body.taskId)
        if (task && task.status === 'pending') {
          db.run("UPDATE study_tasks SET status = 'completed', completed_at = ?, updated_at = ? WHERE id = ? AND user_id = ?", nowIso, nowIso, body.taskId, user.id)
        }
      } else if (body.kind === 'new') {
        db.run(
          "UPDATE study_tasks SET status = 'completed', completed_at = ?, updated_at = ? WHERE user_id = ? AND scheduled_date = ? AND kind = 'new' AND status = 'pending'",
          nowIso,
          nowIso,
          user.id,
          today,
        )
      }

      // A new-memorisation session schedules the first review (experimental, transparent cadence).
      if (body.kind === 'new') {
        const intervals = plan.reviewIntervals.length ? plan.reviewIntervals : DEFAULT_INTERVALS
        const first = intervals[0]
        const reviewId = randomId('rev')
        const dueDate = addDays(today, first)
        db.run(
          `INSERT INTO review_items (id, user_id, unit_id, title, source_session_id, level, interval_days, due_date, status, reschedules, completed_count, last_completed_at, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, 0, ?, ?, 'scheduled', 0, 0, NULL, ?, ?)`,
          reviewId,
          user.id,
          unitId,
          title,
          id,
          first,
          dueDate,
          nowIso,
          nowIso,
        )
        createdReview = {
          id: reviewId, unitId, title, level: 0, intervalDays: first, dueDate,
          reschedules: 0, completedCount: 0, lastCompletedAt: null, createdAt: nowIso,
        }
      }
    })

    logAudit(db, { actorId: user.id, actorRole: user.role, action: 'session.completed', entityType: 'practice_session', entityId: id, detail: { kind: body.kind, durationMinutes: duration } }, nowIso)
    const session = db.get<Parameters<typeof mapSession>[0]>(
      `SELECT id, kind, title, local_date AS localDate, completed_at AS completedAt, duration_minutes AS durationMinutes, note, unit_id AS unitId, steps_json AS stepsJson FROM practice_sessions WHERE id = ?`,
      id,
    )
    return c.json({ session: session ? mapSession(session) : null, reviewScheduled: createdReview, overview: buildOverview(db, user.id, today) }, 201)
  })

  app.patch('/api/me/sessions/:id/note', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const id = c.req.param('id')
    const owned = db.get<{ id: string }>('SELECT id FROM practice_sessions WHERE id = ? AND user_id = ?', id, user.id)
    if (!owned) throw new ApiError(404, 'not_found', 'Sesi tidak ditemukan.')
    const body = await parseBody(c, z.object({ note: z.string().max(1000) }))
    db.run('UPDATE practice_sessions SET note = ? WHERE id = ? AND user_id = ?', sanitizeNote(body.note), id, user.id)
    return c.json({ ok: true })
  })

  // ---------------- reviews / murajaah ----------------
  app.get('/api/me/reviews', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const today = c.get('today')
    const plan = getPlan(db, user.id)
    return c.json({
      today,
      due: listDueReviews(db, user.id, today, 50),
      dueTotal: countDueReviews(db, user.id, today),
      upcoming: listUpcomingReviews(db, user.id, today, 30),
      intervals: plan?.reviewIntervals ?? DEFAULT_INTERVALS,
    })
  })

  // Complete a review: advances level, schedules next due date, records a practice session.
  app.post('/api/me/reviews/:id/complete', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    enforceRateLimit(db, `reviews:complete:${user.id}`, 300, 3600)
    const id = c.req.param('id')
    const review = getReview(db, user.id, id)
    if (!review) throw new ApiError(404, 'not_found', 'Kartu tinjauan tidak ditemukan.')
    if (review.status !== 'scheduled') throw new ApiError(409, 'review_archived', 'Kartu ini sudah diarsipkan.')
    const body = await parseBody(c, z.object({ note: z.string().max(1000).optional() }).default({}))
    const plan = getPlan(db, user.id)
    const intervals = plan?.reviewIntervals.length ? plan.reviewIntervals : DEFAULT_INTERVALS
    const today = c.get('today')
    const nowIso = new Date().toISOString()
    const scheduled = nextReviewDue(review.level, intervals, today)
    const sessionId = randomId('ses')
    const note = sanitizeNote(body.note ?? '')

    db.tx(() => {
      db.run(
        `UPDATE review_items SET level = ?, interval_days = ?, due_date = ?, completed_count = completed_count + 1,
         last_completed_at = ?, reschedules = 0, updated_at = ? WHERE id = ? AND user_id = ?`,
        scheduled.nextLevel,
        scheduled.intervalDays,
        scheduled.dueDate,
        nowIso,
        nowIso,
        id,
        user.id,
      )
      db.run(
        `INSERT INTO practice_sessions (id, user_id, task_id, unit_id, kind, title, completed_at, local_date, duration_minutes, note, steps_json)
         VALUES (?, ?, NULL, ?, 'review', ?, ?, ?, ?, ?, '[]')`,
        sessionId,
        user.id,
        review.unitId,
        `Murajaah · ${review.title}`.slice(0, 120),
        nowIso,
        today,
        plan?.minutesPerSession ?? 10,
        note,
      )
    })
    logAudit(db, { actorId: user.id, actorRole: user.role, action: 'review.completed', entityType: 'review_item', entityId: id, detail: { nextDue: scheduled.dueDate, nextIntervalDays: scheduled.intervalDays } }, nowIso)
    return c.json({
      ok: true,
      nextDueDate: scheduled.dueDate,
      nextIntervalDays: scheduled.intervalDays,
      overview: buildOverview(db, user.id, today),
    })
  })

  // Reschedule a review forward by a small, bounded number of days.
  app.post('/api/me/reviews/:id/reschedule', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const id = c.req.param('id')
    const review = getReview(db, user.id, id)
    if (!review) throw new ApiError(404, 'not_found', 'Kartu tinjauan tidak ditemukan.')
    if (review.status !== 'scheduled') throw new ApiError(409, 'review_archived', 'Kartu ini sudah diarsipkan.')
    const body = await parseBody(c, z.object({ days: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(7)]) }))
    const nowIso = new Date().toISOString()
    const base = review.dueDate > c.get('today') ? review.dueDate : c.get('today')
    const newDue = addDays(base, body.days)
    if (review.reschedules >= 10) throw new ApiError(409, 'reschedule_limit', 'Kartu ini sudah sering dijadwalkan ulang. Selesaikan atau arsipkan.')
    db.run('UPDATE review_items SET due_date = ?, reschedules = reschedules + 1, updated_at = ? WHERE id = ? AND user_id = ?', newDue, nowIso, id, user.id)
    logAudit(db, { actorId: user.id, actorRole: user.role, action: 'review.rescheduled', entityType: 'review_item', entityId: id, detail: { days: body.days, newDue } }, nowIso)
    return c.json({ ok: true, dueDate: newDue, overview: buildOverview(db, user.id, c.get('today')) })
  })

  app.post('/api/me/reviews/:id/archive', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const id = c.req.param('id')
    const review = getReview(db, user.id, id)
    if (!review) throw new ApiError(404, 'not_found', 'Kartu tinjauan tidak ditemukan.')
    db.run("UPDATE review_items SET status = 'archived', updated_at = ? WHERE id = ? AND user_id = ?", new Date().toISOString(), id, user.id)
    return c.json({ ok: true, overview: buildOverview(db, user.id, c.get('today')) })
  })

  // ---------------- progress ----------------
  app.get('/api/me/progress', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const today = c.get('today')
    return c.json({ today, stats: computeStats(db, user.id, today) })
  })

  // ---------------- consent ----------------
  app.get('/api/me/consent', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const rows = db.all<{ purpose: string; policyVersion: string; grantedAt: string; revokedAt: string | null }>(
      'SELECT purpose, policy_version AS policyVersion, granted_at AS grantedAt, revoked_at AS revokedAt FROM consent_records WHERE user_id = ? ORDER BY granted_at DESC',
      user.id,
    )
    return c.json({ records: rows, policyVersion: c.env.POLICY_VERSION || 'unknown' })
  })

  app.post('/api/me/consent/revoke', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const nowIso = new Date().toISOString()
    db.run("UPDATE consent_records SET revoked_at = ? WHERE user_id = ? AND purpose = 'core_learning_data' AND revoked_at IS NULL", nowIso, user.id)
    logAudit(db, { actorId: user.id, actorRole: user.role, action: 'consent.revoked', entityType: 'consent_record', entityId: user.id }, nowIso)
    return c.json({ ok: true })
  })

  // ---------------- data export / deletion (FR-08) ----------------
  app.get('/api/me/data/export', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const today = c.get('today')
    const exportData = {
      exportedAt: new Date().toISOString(),
      schema: 'avenqara-export-v1',
      account: { id: user.id, email: user.email, displayName: user.display_name, role: user.role, createdAt: user.created_at },
      profile: getProfile(db, user.id),
      plan: getPlan(db, user.id),
      units: listUnits(db, user.id, true),
      sessions: listSessions(db, user.id, 5000),
      reviews: db.all(
        `SELECT id, unit_id AS unitId, title, level, interval_days AS intervalDays, due_date AS dueDate,
                reschedules, completed_count AS completedCount, last_completed_at AS lastCompletedAt,
                created_at AS createdAt, status
         FROM review_items WHERE user_id = ? ORDER BY created_at ASC`,
        user.id,
      ),
      lessonProgress: db.all('SELECT asset_id AS assetId, status, started_at AS startedAt, completed_at AS completedAt FROM lesson_progress WHERE user_id = ?', user.id),
      consent: db.all('SELECT purpose, policy_version AS policyVersion, granted_at AS grantedAt, revoked_at AS revokedAt FROM consent_records WHERE user_id = ?', user.id),
      stats: computeStats(db, user.id, today),
    }
    logAudit(db, { actorId: user.id, actorRole: user.role, action: 'data.exported', entityType: 'user', entityId: user.id }, new Date().toISOString())
    c.header('Content-Disposition', `attachment; filename="avenqara-export-${today}.json"`)
    return c.json(exportData)
  })

  app.post('/api/me/data/delete', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    enforceRateLimit(db, `data:delete:${user.id}`, 5, 3600)
    const body = await parseBody(c, z.object({ confirm: z.literal(true), password: z.string().max(200).optional() }))
    if (!user.is_demo) {
      const { verifyPassword } = await import('../lib/crypto')
      if (!body.password || !(await verifyPassword(body.password, user.password_hash))) {
        throw new ApiError(401, 'invalid_credentials', 'Kata sandi tidak cocok. Penghapusan dibatalkan.')
      }
    }
    const counts = deleteUserData(db, user.id)
    const { clearSessionCookie } = await import('../lib/session')
    clearSessionCookie(c)
    logAudit(db, { actorId: null, actorRole: 'system', action: 'data.deleted', entityType: 'user', entityId: user.id, detail: { sessions: counts.sessions ?? 0, practiceSessions: counts.practice_sessions ?? 0 } }, new Date().toISOString())
    return c.json({ ok: true })
  })

  // ---------------- lightweight session meta ----------------
  app.get('/api/me/meta', (c) => {
    const user = requireUser(c)
    return c.json({
      user: { id: user.id, role: user.role, isDemo: user.is_demo === 1, displayName: user.display_name },
      today: c.get('today'),
      policyVersion: c.env.POLICY_VERSION || 'unknown',
      ai: getAiStatus(c.env),
    })
  })
}
