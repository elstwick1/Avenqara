import type { Db } from './db/sql'
import { parseJson } from './db/sql'
import { addDays, isPlannedDay, weekStart, weeklyBuckets } from '../shared/domain'
import type {
  AuditEvent,
  ContentAsset,
  ContentAssetAdmin,
  ContentReport,
  LearnerProfile,
  LearningPlan,
  LessonProgress,
  PlanUnit,
  ProgressStats,
  ReviewItem,
  SessionRecord,
  StudyTask,
} from '../shared/types'

// ---------- rows ----------
interface ProfileRow {
  stage: LearnerProfile['stage']
  goal: LearnerProfile['goal']
  minutesPerSession: number
  daysPerWeek: string
  createdAt: string
  updatedAt: string
}
interface PlanRow {
  id: string
  status: LearningPlan['status']
  minutesPerSession: number
  daysPerWeek: string
  reviewIntervals: string
  dailyReviewLimit: number
  createdAt: string
  updatedAt: string
}
interface UnitRow {
  id: string
  label: string
  note: string
  status: PlanUnit['status']
  createdAt: string
  updatedAt: string
}
interface TaskRow {
  id: string
  kind: StudyTask['kind']
  title: string
  scheduledDate: string
  durationMinutes: number
  status: StudyTask['status']
  unitId: string | null
  completedAt: string | null
}
interface ReviewRow {
  id: string
  unitId: string | null
  title: string
  level: number
  intervalDays: number
  dueDate: string
  reschedules: number
  completedCount: number
  lastCompletedAt: string | null
  createdAt: string
}
interface SessionRow {
  id: string
  kind: SessionRecord['kind']
  title: string
  localDate: string
  completedAt: string
  durationMinutes: number
  note: string
  unitId: string | null
  stepsJson: string
}
interface AssetRow {
  id: string
  slug: string
  kind: ContentAsset['kind']
  stage: string
  orderIndex: number
  title: string
  summary: string
  bodyJson: string
  status: ContentAsset['status']
  reviewStatus: ContentAsset['reviewStatus']
  requiresEducatorReview: number
  version: number
  sourceNote: string
  license: string
  reviewer: string
  reviewedAt: string | null
  createdBy?: string | null
  updatedBy?: string | null
  createdAt: string
  updatedAt: string
}
interface ReportRow {
  id: string
  userId: string | null
  assetId: string | null
  assetTitle?: string | null
  category: ContentReport['category']
  message: string
  status: ContentReport['status']
  resolutionNote: string
  createdAt: string
  resolvedAt: string | null
}
interface AuditRow {
  id: string
  actorId: string | null
  actorRole: string | null
  action: string
  entityType: string
  entityId: string
  detailJson: string
  createdAt: string
}

// ---------- mappers ----------
export function getProfile(db: Db, userId: string): LearnerProfile | null {
  const row = db.get<ProfileRow>(
    `SELECT stage, goal, minutes_per_session AS minutesPerSession, days_per_week AS daysPerWeek,
            created_at AS createdAt, updated_at AS updatedAt
     FROM learner_profiles WHERE user_id = ?`,
    userId,
  )
  if (!row) return null
  return { ...row, daysPerWeek: parseJson<number[]>(row.daysPerWeek, []) }
}

export function getPlan(db: Db, userId: string): LearningPlan | null {
  const row = db.get<PlanRow>(
    `SELECT id, status, minutes_per_session AS minutesPerSession, days_per_week AS daysPerWeek,
            review_intervals AS reviewIntervals, daily_review_limit AS dailyReviewLimit,
            created_at AS createdAt, updated_at AS updatedAt
     FROM learning_plans WHERE user_id = ? ORDER BY created_at ASC LIMIT 1`,
    userId,
  )
  if (!row) return null
  return {
    ...row,
    daysPerWeek: parseJson<number[]>(row.daysPerWeek, []),
    reviewIntervals: parseJson<number[]>(row.reviewIntervals, []),
  }
}

export function listUnits(db: Db, userId: string, includeArchived = false): PlanUnit[] {
  return db.all<UnitRow>(
    `SELECT id, label, note, status, created_at AS createdAt, updated_at AS updatedAt
     FROM plan_units WHERE user_id = ? ${includeArchived ? '' : "AND status = 'active'"}
     ORDER BY created_at ASC`,
    userId,
  )
}

export function mapTask(row: TaskRow): StudyTask {
  return { ...row }
}

const TASK_COLS = `id, kind, title, scheduled_date AS scheduledDate, duration_minutes AS durationMinutes,
  status, unit_id AS unitId, completed_at AS completedAt`

export function getTask(db: Db, userId: string, taskId: string): StudyTask | null {
  const row = db.get<TaskRow>(`SELECT ${TASK_COLS} FROM study_tasks WHERE id = ? AND user_id = ?`, taskId, userId)
  return row ? mapTask(row) : null
}

export function listDueReviews(db: Db, userId: string, today: string, limit: number): ReviewItem[] {
  return db.all<ReviewRow>(
    `SELECT id, unit_id AS unitId, title, level, interval_days AS intervalDays, due_date AS dueDate,
            reschedules, completed_count AS completedCount, last_completed_at AS lastCompletedAt,
            created_at AS createdAt
     FROM review_items
     WHERE user_id = ? AND status = 'scheduled' AND due_date <= ?
     ORDER BY due_date ASC, created_at ASC LIMIT ?`,
    userId,
    today,
    limit,
  )
}

export function countDueReviews(db: Db, userId: string, today: string): number {
  const row = db.get<{ n: number }>(
    "SELECT COUNT(*) AS n FROM review_items WHERE user_id = ? AND status = 'scheduled' AND due_date <= ?",
    userId,
    today,
  )
  return row?.n ?? 0
}

export function listUpcomingReviews(db: Db, userId: string, today: string, limit: number): ReviewItem[] {
  return db.all<ReviewRow>(
    `SELECT id, unit_id AS unitId, title, level, interval_days AS intervalDays, due_date AS dueDate,
            reschedules, completed_count AS completedCount, last_completed_at AS lastCompletedAt,
            created_at AS createdAt
     FROM review_items
     WHERE user_id = ? AND status = 'scheduled' AND due_date > ?
     ORDER BY due_date ASC LIMIT ?`,
    userId,
    today,
    limit,
  )
}

export type ReviewWithStatus = ReviewItem & { status: 'scheduled' | 'archived'; sourceSessionId: string | null }

export function getReview(db: Db, userId: string, reviewId: string): ReviewWithStatus | null {
  const row = db.get<ReviewRow & { status: 'scheduled' | 'archived'; sourceSessionId: string | null }>(
    `SELECT id, unit_id AS unitId, title, level, interval_days AS intervalDays, due_date AS dueDate,
            reschedules, completed_count AS completedCount, last_completed_at AS lastCompletedAt,
            created_at AS createdAt, status, source_session_id AS sourceSessionId
     FROM review_items WHERE id = ? AND user_id = ?`,
    reviewId,
    userId,
  )
  return row ?? null
}

export function mapSession(row: SessionRow): SessionRecord & { steps: string[] } {
  return {
    id: row.id,
    kind: row.kind,
    title: row.title,
    localDate: row.localDate,
    completedAt: row.completedAt,
    durationMinutes: row.durationMinutes,
    note: row.note,
    unitId: row.unitId,
    steps: parseJson<string[]>(row.stepsJson, []),
  }
}

export function listSessions(db: Db, userId: string, limit: number): (SessionRecord & { steps: string[] })[] {
  return db
    .all<SessionRow>(
      `SELECT id, kind, title, local_date AS localDate, completed_at AS completedAt,
              duration_minutes AS durationMinutes, note, unit_id AS unitId, steps_json AS stepsJson
       FROM practice_sessions WHERE user_id = ? ORDER BY completed_at DESC LIMIT ?`,
      userId,
      limit,
    )
    .map(mapSession)
}

export function mapAsset(row: AssetRow, admin = false): ContentAsset | ContentAssetAdmin {
  const base: ContentAsset = {
    id: row.id,
    slug: row.slug,
    kind: row.kind,
    stage: row.stage,
    orderIndex: row.orderIndex,
    title: row.title,
    summary: row.summary,
    body: parseJson<string[]>(row.bodyJson, []),
    status: row.status,
    reviewStatus: row.reviewStatus,
    version: row.version,
    sourceNote: row.sourceNote,
    license: row.license,
    reviewer: row.reviewer,
    reviewedAt: row.reviewedAt,
    requiresEducatorReview: row.requiresEducatorReview === 1,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
  if (!admin) return base
  return { ...base, createdBy: row.createdBy ?? null, updatedBy: row.updatedBy ?? null }
}

const ASSET_COLS = `id, slug, kind, stage, order_index AS orderIndex, title, summary, body_json AS bodyJson,
  status, review_status AS reviewStatus, requires_educator_review AS requiresEducatorReview, version,
  source_note AS sourceNote, license, reviewer, reviewed_at AS reviewedAt,
  created_by AS createdBy, updated_by AS updatedBy, created_at AS createdAt, updated_at AS updatedAt`

export function getAssetById(db: Db, id: string): AssetRow | null {
  return db.get<AssetRow>(`SELECT ${ASSET_COLS} FROM content_assets WHERE id = ?`, id)
}

export function getAssetBySlug(db: Db, slug: string): AssetRow | null {
  return db.get<AssetRow>(`SELECT ${ASSET_COLS} FROM content_assets WHERE slug = ?`, slug)
}

export function listPublishedAssets(db: Db): AssetRow[] {
  return db.all<AssetRow>(
    `SELECT ${ASSET_COLS} FROM content_assets WHERE status = 'published' ORDER BY order_index ASC, title ASC`,
  )
}

export function listAllAssets(db: Db): AssetRow[] {
  return db.all<AssetRow>(`SELECT ${ASSET_COLS} FROM content_assets ORDER BY order_index ASC, title ASC`)
}

export function mapReport(row: ReportRow): ContentReport {
  return {
    id: row.id,
    userId: row.userId,
    assetId: row.assetId,
    assetTitle: row.assetTitle ?? null,
    category: row.category,
    message: row.message,
    status: row.status,
    resolutionNote: row.resolutionNote,
    createdAt: row.createdAt,
    resolvedAt: row.resolvedAt,
  }
}

export function listReports(db: Db, limit = 100): ContentReport[] {
  return db
    .all<ReportRow>(
      `SELECT r.id, r.user_id AS userId, r.asset_id AS assetId, a.title AS assetTitle, r.category, r.message,
              r.status, r.resolution_note AS resolutionNote, r.created_at AS createdAt, r.resolved_at AS resolvedAt
       FROM content_reports r LEFT JOIN content_assets a ON a.id = r.asset_id
       ORDER BY r.created_at DESC LIMIT ?`,
      limit,
    )
    .map(mapReport)
}

export function listAudit(db: Db, limit: number, actionPrefix?: string): AuditEvent[] {
  const rows = actionPrefix
    ? db.all<AuditRow>(
        `SELECT id, actor_id AS actorId, actor_role AS actorRole, action, entity_type AS entityType,
                entity_id AS entityId, detail_json AS detailJson, created_at AS createdAt
         FROM audit_events WHERE action LIKE ? ORDER BY created_at DESC LIMIT ?`,
        `${actionPrefix}%`,
        limit,
      )
    : db.all<AuditRow>(
        `SELECT id, actor_id AS actorId, actor_role AS actorRole, action, entity_type AS entityType,
                entity_id AS entityId, detail_json AS detailJson, created_at AS createdAt
         FROM audit_events ORDER BY created_at DESC LIMIT ?`,
        limit,
      )
  return rows.map((r) => ({
    id: r.id,
    actorId: r.actorId,
    actorRole: r.actorRole,
    action: r.action,
    entityType: r.entityType,
    entityId: r.entityId,
    detail: parseJson<Record<string, string | number | boolean | null>>(r.detailJson, {}),
    createdAt: r.createdAt,
  }))
}

export function listLessonProgress(db: Db, userId: string): LessonProgress[] {
  return db.all<LessonProgress>(
    `SELECT asset_id AS assetId, status, started_at AS startedAt, completed_at AS completedAt
     FROM lesson_progress WHERE user_id = ?`,
    userId,
  )
}

export function computeStats(db: Db, userId: string, today: string): ProgressStats {
  const sessions = db.all<{ localDate: string; kind: string }>(
    'SELECT local_date AS localDate, kind FROM practice_sessions WHERE user_id = ? ORDER BY local_date ASC',
    userId,
  )
  const ws = weekStart(today)
  const since28 = addDays(today, -27)
  const activeSet = new Set<string>()
  for (const s of sessions) {
    if (s.localDate >= since28 && s.localDate <= today) activeSet.add(s.localDate)
  }
  const reviewsCompleted =
    db.get<{ n: number }>('SELECT COALESCE(SUM(completed_count), 0) AS n FROM review_items WHERE user_id = ?', userId)?.n ?? 0
  const reviewsScheduled =
    db.get<{ n: number }>("SELECT COUNT(*) AS n FROM review_items WHERE user_id = ? AND status = 'scheduled'", userId)?.n ?? 0

  return {
    totalSessions: sessions.length,
    sessionsThisWeek: sessions.filter((s) => s.localDate >= ws && s.localDate <= today).length,
    activeDaysLast28: [...activeSet].sort(),
    reviewsCompleted,
    reviewsDue: countDueReviews(db, userId, today),
    reviewsScheduled,
    weekly: weeklyBuckets(sessions.map((s) => s.localDate), today, 8),
    firstSessionDate: sessions.length ? sessions[0].localDate : null,
    lastSessionDate: sessions.length ? sessions[sessions.length - 1].localDate : null,
  }
}

/** Materialize today's study task when today is a planned day for an active plan. Idempotent. */
export function materializeTodayTask(db: Db, userId: string, plan: LearningPlan, today: string): StudyTask | null {
  if (plan.status !== 'active') return null
  if (!isPlannedDay(plan.daysPerWeek, today)) return null
  const existing = db.get<TaskRow>(
    `SELECT ${TASK_COLS} FROM study_tasks WHERE user_id = ? AND scheduled_date = ? AND kind = 'new'`,
    userId,
    today,
  )
  if (existing) return mapTask(existing)
  const unit = db.get<{ id: string; label: string }>(
    "SELECT id, label FROM plan_units WHERE user_id = ? AND status = 'active' ORDER BY created_at ASC LIMIT 1",
    userId,
  )
  const id = `tsk_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`
  const now = new Date().toISOString()
  db.run(
    `INSERT OR IGNORE INTO study_tasks (id, user_id, plan_id, unit_id, kind, title, scheduled_date, duration_minutes, status, completed_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, 'new', ?, ?, ?, 'pending', NULL, ?, ?)`,
    id,
    userId,
    plan.id,
    unit?.id ?? null,
    unit ? `Sesi baru · ${unit.label}` : 'Sesi belajar mandiri',
    today,
    plan.minutesPerSession,
    now,
    now,
  )
  const row = db.get<TaskRow>(
    `SELECT ${TASK_COLS} FROM study_tasks WHERE user_id = ? AND scheduled_date = ? AND kind = 'new'`,
    userId,
    today,
  )
  return row ? mapTask(row) : null
}
