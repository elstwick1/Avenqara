// Shared domain types between Worker API and React client.
// NOTE: No Quran text, translations, ayah references or tajwid rulings are stored or produced here.
// Content assets are general study-skills material only.

export type Role = 'learner' | 'admin'
export type LearnerStage = 'baru' | 'mulai_kembali' | 'berjalan'
export type Goal = 'konsistensi' | 'mulai_baru' | 'mengulang' | 'menambah'
export type PlanStatus = 'active' | 'paused'
export type TaskStatus = 'pending' | 'completed' | 'skipped'
export type ReviewStatus = 'scheduled' | 'archived'
export type ContentStatus = 'draft' | 'in_review' | 'approved' | 'published' | 'archived'
export type ReviewDecision = 'pending_review' | 'pending_source_verification' | 'editorial_reviewed' | 'educator_reviewed'
export type ContentKind = 'lesson' | 'guide' | 'placeholder'
export type ReportCategory = 'content_error' | 'source_issue' | 'unclear' | 'other'
export type ReportStatus = 'open' | 'in_review' | 'resolved' | 'dismissed'

export interface SessionUser {
  id: string
  email: string
  displayName: string
  role: Role
  isDemo: boolean
}

export interface LearnerProfile {
  stage: LearnerStage
  goal: Goal
  minutesPerSession: number
  daysPerWeek: number[]
  createdAt: string
  updatedAt: string
}

export interface LearningPlan {
  id: string
  status: PlanStatus
  minutesPerSession: number
  daysPerWeek: number[]
  reviewIntervals: number[]
  dailyReviewLimit: number
  createdAt: string
  updatedAt: string
}

export interface PlanUnit {
  id: string
  label: string
  note: string
  status: 'active' | 'archived'
  createdAt: string
  updatedAt: string
}

export interface StudyTask {
  id: string
  kind: 'new' | 'review'
  title: string
  scheduledDate: string
  durationMinutes: number
  status: TaskStatus
  unitId: string | null
  completedAt: string | null
}

export interface ReviewItem {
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

export interface SessionRecord {
  id: string
  kind: 'new' | 'review'
  title: string
  localDate: string
  completedAt: string
  durationMinutes: number
  note: string
  unitId: string | null
}

export interface ContentAsset {
  id: string
  slug: string
  kind: ContentKind
  stage: string
  orderIndex: number
  title: string
  summary: string
  body: string[]
  status: ContentStatus
  reviewStatus: ReviewDecision
  version: number
  sourceNote: string
  license: string
  reviewer: string
  reviewedAt: string | null
  requiresEducatorReview: boolean
  createdAt: string
  updatedAt: string
}

export interface ContentAssetAdmin extends ContentAsset {
  createdBy: string | null
  updatedBy: string | null
}

export interface ContentReport {
  id: string
  userId: string | null
  assetId: string | null
  assetTitle: string | null
  category: ReportCategory
  message: string
  status: ReportStatus
  resolutionNote: string
  createdAt: string
  resolvedAt: string | null
}

export interface AuditEvent {
  id: string
  actorId: string | null
  actorRole: string | null
  action: string
  entityType: string
  entityId: string
  detail: Record<string, string | number | boolean | null>
  createdAt: string
}

export interface WeeklyBucket {
  weekStart: string
  sessions: number
}

export interface ProgressStats {
  totalSessions: number
  sessionsThisWeek: number
  activeDaysLast28: string[]
  reviewsCompleted: number
  reviewsDue: number
  reviewsScheduled: number
  weekly: WeeklyBucket[]
  firstSessionDate: string | null
  lastSessionDate: string | null
}

export interface LearnerOverview {
  profile: LearnerProfile | null
  plan: LearningPlan | null
  today: string
  isPlannedDay: boolean
  todayTask: StudyTask | null
  dueReviews: ReviewItem[]
  dueReviewsTotal: number
  upcomingReviews: ReviewItem[]
  units: PlanUnit[]
  stats: ProgressStats
}

export interface SessionWithMeta extends SessionRecord {
  steps: string[]
}

export interface LessonProgress {
  assetId: string
  status: 'started' | 'completed'
  startedAt: string
  completedAt: string | null
}

export interface ApiError {
  error: {
    code: string
    message: string
    details?: unknown
  }
}

export interface AiStatus {
  available: boolean
  provider: 'configured-compatible-endpoint' | 'none'
  model: string | null
}

export interface AdminOverview {
  users: { total: number; learners: number; admins: number; demo: number }
  content: Record<ContentStatus, number>
  reportsOpen: number
  sessionsLast7Days: number
  usersLast7Days: number
  recentAudit: AuditEvent[]
}
