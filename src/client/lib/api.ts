import type {
  AdminOverview,
  AiStatus,
  AuditEvent,
  ContentAsset,
  ContentAssetAdmin,
  ContentReport,
  LearnerOverview,
  LessonProgress,
  PlanUnit,
  ProgressStats,
  ReviewItem,
  SessionRecord,
  SessionUser,
  StudyTask,
} from '../../shared/types'

export interface ApiFailure {
  code: string
  message: string
  details?: { path: string; message: string }[]
  status: number
}

export class ApiClientError extends Error {
  code: string
  status: number
  details?: { path: string; message: string }[]
  constructor(failure: ApiFailure) {
    super(failure.message)
    this.code = failure.code
    this.status = failure.status
    this.details = failure.details
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiClientError({ code: 'network_error', message: 'Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.', status: 0 })
  }
  const contentType = res.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    if (res.ok) return undefined as T
    throw new ApiClientError({ code: 'unexpected_response', message: `Respons server tidak terduga (${res.status}).`, status: res.status })
  }
  const data = await res.json()
  if (!res.ok) {
    const err = data?.error ?? {}
    throw new ApiClientError({
      code: err.code || 'error',
      message: err.message || 'Terjadi kesalahan. Coba lagi.',
      details: Array.isArray(err.details) ? err.details : undefined,
      status: res.status,
    })
  }
  return data as T
}

const get = <T>(path: string) => request<T>('GET', path)
const post = <T>(path: string, body?: unknown) => request<T>('POST', path, body ?? {})
const put = <T>(path: string, body?: unknown) => request<T>('PUT', path, body ?? {})
const patch = <T>(path: string, body?: unknown) => request<T>('PATCH', path, body ?? {})

export interface MeResponse {
  user: SessionUser | null
  ai: AiStatus
  policyVersion: string
}

export interface OverviewResponse extends LearnerOverview {}
export interface SessionsResponse {
  sessions: (SessionRecord & { steps: string[] })[]
}
export interface ReviewsResponse {
  today: string
  due: ReviewItem[]
  dueTotal: number
  upcoming: ReviewItem[]
  intervals: number[]
}
export interface ProgressResponse {
  today: string
  stats: ProgressStats
}
export interface UnitsResponse {
  units: PlanUnit[]
}
export interface LessonListResponse {
  progress: LessonProgress[]
}
export interface PublicLibraryResponse {
  assets: ContentAsset[]
}
export interface AdminContentResponse {
  assets: ContentAssetAdmin[]
}
export interface AdminContentDetailResponse {
  asset: ContentAssetAdmin
  revisions: { version: number; changeNote: string; createdAt: string; changedBy: string | null }[]
}
export interface AdminReportsResponse {
  reports: ContentReport[]
}
export interface AdminUsersResponse {
  users: { id: string; email: string; displayName: string; role: 'learner' | 'admin'; status: 'active' | 'disabled'; isDemo: boolean; createdAt: string; updatedAt: string }[]
}
export interface AdminAuditResponse {
  events: AuditEvent[]
}
export interface ExportResponse {
  exportedAt: string
  schema: string
  account: { id: string; email: string; role: string; createdAt: string }
  profile: unknown
  plan: unknown
  units: PlanUnit[]
  sessions: unknown[]
  reviews: unknown[]
  lessonProgress: unknown[]
  consent: unknown[]
  stats: ProgressStats
}

export const api = {
  me: () => get<MeResponse>('/api/auth/me'),
  register: (email: string, password: string, displayName?: string) => post<{ user: SessionUser }>('/api/auth/register', { email, password, displayName }),
  login: (email: string, password: string) => post<{ user: SessionUser }>('/api/auth/login', { email, password }),
  logout: () => post<{ ok: true }>('/api/auth/logout'),
  demo: () => post<{ user: SessionUser }>('/api/auth/demo'),

  overview: () => get<OverviewResponse>('/api/me/overview'),
  saveProfile: (body: { stage: string; goal: string; minutesPerSession: number; daysPerWeek: number[]; consent: true }) =>
    put<OverviewResponse>('/api/me/profile', body),
  patchPlan: (body: Record<string, unknown>) => patch<OverviewResponse>('/api/me/plan', body),
  units: () => get<UnitsResponse>('/api/me/units'),
  createUnit: (label: string, note?: string) => post<{ unit: PlanUnit }>('/api/me/units', { label, note }),
  patchUnit: (id: string, body: Record<string, unknown>) => patch<{ ok: true }>(`/api/me/units/${encodeURIComponent(id)}`, body),
  sessions: (limit = 50) => get<SessionsResponse>(`/api/me/sessions?limit=${limit}`),
  createSession: (body: Record<string, unknown>) =>
    post<{ session: (SessionRecord & { steps: string[] }) | null; reviewScheduled: ReviewItem | null; overview: OverviewResponse }>('/api/me/sessions', body),
  reviews: () => get<ReviewsResponse>('/api/me/reviews'),
  completeReview: (id: string, note?: string) =>
    post<{ ok: true; nextDueDate: string; nextIntervalDays: number; overview: OverviewResponse }>(`/api/me/reviews/${encodeURIComponent(id)}/complete`, { note }),
  rescheduleReview: (id: string, days: 1 | 2 | 3 | 7) =>
    post<{ ok: true; dueDate: string; overview: OverviewResponse }>(`/api/me/reviews/${encodeURIComponent(id)}/reschedule`, { days }),
  archiveReview: (id: string) => post<{ ok: true; overview: OverviewResponse }>(`/api/me/reviews/${encodeURIComponent(id)}/archive`),
  progress: () => get<ProgressResponse>('/api/me/progress'),
  lessons: () => get<LessonListResponse>('/api/me/lessons'),
  startLesson: (slug: string) => post<{ ok: true }>(`/api/me/lessons/${encodeURIComponent(slug)}/start`),
  completeLesson: (slug: string) => post<{ ok: true }>(`/api/me/lessons/${encodeURIComponent(slug)}/complete`),
  aiStatus: () => get<AiStatus>('/api/ai/status'),
  aiAssist: (question: string) => post<{ answer: string; model: string; provider: string }>('/api/ai/assist', { question }),

  library: () => get<PublicLibraryResponse>('/api/content'),
  asset: (slug: string) => get<{ asset: ContentAsset }>(`/api/content/${encodeURIComponent(slug)}`),
  reportContent: (body: { assetId?: string | null; category: string; message: string }) => post<{ ok: true; reportId: string }>('/api/content/reports', body),
  myReports: () => get<{ reports: ContentReport[]; total: number }>('/api/me/reports'),
  consent: () => get<{ records: { purpose: string; policyVersion: string; grantedAt: string; revokedAt: string | null }[]; policyVersion: string }>('/api/me/consent'),
  revokeConsent: () => post<{ ok: true }>('/api/me/consent/revoke'),
  exportData: () => get<ExportResponse>('/api/me/data/export'),
  deleteData: (password?: string) => post<{ ok: true }>('/api/me/data/delete', { confirm: true, password }),

  adminOverview: () => get<AdminOverview>('/api/admin/overview'),
  adminContent: () => get<AdminContentResponse>('/api/admin/content'),
  adminAsset: (id: string) => get<AdminContentDetailResponse>(`/api/admin/content/${encodeURIComponent(id)}`),
  adminCreateAsset: (body: Record<string, unknown>) => post<{ asset: ContentAssetAdmin }>('/api/admin/content', body),
  adminPatchAsset: (id: string, body: Record<string, unknown>) => patch<{ asset: ContentAssetAdmin }>(`/api/admin/content/${encodeURIComponent(id)}`, body),
  adminReports: (status?: string) => get<AdminReportsResponse>(`/api/admin/reports${status ? `?status=${status}` : ''}`),
  adminPatchReport: (id: string, body: { status: string; resolutionNote?: string }) => patch<{ report: ContentReport | null }>(`/api/admin/reports/${encodeURIComponent(id)}`, body),
  adminUsers: (q?: string) => get<AdminUsersResponse>(`/api/admin/users${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  adminPatchUser: (id: string, body: { role?: string; status?: string }) => patch<{ ok: true }>(`/api/admin/users/${encodeURIComponent(id)}`, body),
  adminAudit: (limit = 50) => get<AdminAuditResponse>(`/api/admin/audit?limit=${limit}`),
}

export type { StudyTask }
