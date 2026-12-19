import type { Hono } from 'hono'
import { z } from 'zod'
import type { AppDeps } from '../app'
import { ApiError, enforceRateLimit, logAudit, parseBody } from '../lib/http'
import { requireAdmin } from '../lib/authz'
import { randomId } from '../lib/crypto'
import {
  getAssetById,
  getAssetBySlug,
  listAllAssets,
  listAudit,
  listReports,
  mapAsset,
  mapReport,
} from '../repo'
import type { AppEnv } from '../types'
import type { AdminOverview, AuditEvent, ContentAssetAdmin, ContentReport } from '../../shared/types'

const assetBaseSchema = z.object({
  title: z.string().trim().min(3).max(160),
  summary: z.string().trim().max(400).default(''),
  stage: z.string().trim().min(1).max(80),
  kind: z.enum(['lesson', 'guide', 'placeholder']),
  body: z.array(z.string().max(2000)).max(40).default([]),
  sourceNote: z.string().trim().max(400).default(''),
  license: z.string().trim().max(200).default(''),
})

const EDITABLE = ['draft', 'in_review', 'approved', 'published', 'archived'] as const
type AssetStatus = (typeof EDITABLE)[number]

/**
 * Publication policy (docs/06 FR-07, docs/13 religious-content integrity):
 *  - An asset may only be published when it has a reviewer, a reviewedAt date, a source note
 *    and a license, AND is either `educator_reviewed` or explicitly flagged as not requiring
 *    educator review (general study-skills material with `editorial_reviewed`).
 *  - A placeholder can never be published.
 */
function validatePublishable(asset: { kind: string; reviewer: string; reviewedAt: string | null; sourceNote: string; license: string; reviewStatus: string; requiresEducatorReview: boolean }): string | null {
  if (asset.kind === 'placeholder') return 'Placeholder tidak boleh dipublikasikan sebelum berisi materi terverifikasi.'
  if (!asset.reviewer.trim()) return 'Nama peninjau wajib diisi sebelum publikasi.'
  if (!asset.reviewedAt) return 'Tanggal tinjauan wajib diisi sebelum publikasi.'
  if (!asset.sourceNote.trim()) return 'Catatan sumber wajib diisi sebelum publikasi.'
  if (!asset.license.trim()) return 'Lisensi wajib diisi sebelum publikasi.'
  if (asset.requiresEducatorReview && asset.reviewStatus !== 'educator_reviewed') {
    return 'Materi ini memerlukan status "educator_reviewed" sebelum dapat dipublikasikan.'
  }
  return null
}

export function registerAdminRoutes(app: Hono<AppEnv>, _deps: AppDeps): void {
  // Global admin guard — every route under /api/admin requires role === 'admin' server-side.
  app.use('/api/admin/*', async (c, next) => {
    requireAdmin(c)
    await next()
  })

  // ---------------- overview ----------------
  app.get('/api/admin/overview', (c) => {
    const db = c.get('db')
    const today = c.get('today')
    const since7 = new Date(Date.parse(`${today}T00:00:00.000Z`) - 6 * 86_400_000).toISOString().slice(0, 10)

    const users = db.get<{ total: number; learners: number; admins: number; demo: number }>(
      `SELECT COUNT(*) AS total,
              SUM(CASE WHEN role = 'learner' THEN 1 ELSE 0 END) AS learners,
              SUM(CASE WHEN role = 'admin' THEN 1 ELSE 0 END) AS admins,
              SUM(CASE WHEN is_demo = 1 THEN 1 ELSE 0 END) AS demo
       FROM users`,
    ) ?? { total: 0, learners: 0, admins: 0, demo: 0 }

    const content: Record<AssetStatus, number> = { draft: 0, in_review: 0, approved: 0, published: 0, archived: 0 }
    for (const row of db.all<{ status: AssetStatus; n: number }>('SELECT status, COUNT(*) AS n FROM content_assets GROUP BY status')) {
      if (row.status in content) content[row.status] = row.n
    }

    const reportsOpen = db.get<{ n: number }>("SELECT COUNT(*) AS n FROM content_reports WHERE status IN ('open', 'in_review')")?.n ?? 0
    const sessionsLast7Days = db.get<{ n: number }>('SELECT COUNT(*) AS n FROM practice_sessions WHERE local_date >= ?', since7)?.n ?? 0
    const usersLast7Days = db.get<{ n: number }>('SELECT COUNT(*) AS n FROM users WHERE substr(created_at, 1, 10) >= ?', since7)?.n ?? 0

    const payload: AdminOverview = {
      users: { total: users.total ?? 0, learners: users.learners ?? 0, admins: users.admins ?? 0, demo: users.demo ?? 0 },
      content,
      reportsOpen,
      sessionsLast7Days,
      usersLast7Days,
      recentAudit: listAudit(db, 15),
    }
    return c.json(payload)
  })

  // ---------------- content management ----------------
  app.get('/api/admin/content', (c) => {
    const db = c.get('db')
    const assets = listAllAssets(db).map((row) => mapAsset(row, true) as ContentAssetAdmin)
    return c.json({ assets })
  })

  app.get('/api/admin/content/:id', (c) => {
    const db = c.get('db')
    const row = getAssetById(db, c.req.param('id'))
    if (!row) throw new ApiError(404, 'not_found', 'Materi tidak ditemukan.')
    const revisions = db.all<{ version: number; changeNote: string; createdAt: string; changedBy: string | null }>(
      'SELECT version, change_note AS changeNote, created_at AS createdAt, changed_by AS changedBy FROM content_revisions WHERE asset_id = ? ORDER BY version DESC LIMIT 30',
      row.id,
    )
    return c.json({ asset: mapAsset(row, true) as ContentAssetAdmin, revisions })
  })

  app.post('/api/admin/content', async (c) => {
    const admin = requireAdmin(c)
    const db = c.get('db')
    enforceRateLimit(db, `admin:content:write:${admin.id}`, 120, 3600)
    const body = await parseBody(
      c,
      assetBaseSchema.extend({
        slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug hanya huruf kecil, angka, dan tanda hubung.').min(3).max(80),
        reviewStatus: z.enum(['pending_review', 'pending_source_verification', 'editorial_reviewed', 'educator_reviewed']).default('pending_review'),
        // General study-skills guides default to no educator-review requirement; lessons/placeholders do require it.
        requiresEducatorReview: z.boolean().optional(),
      }),
    )
    if (getAssetBySlug(db, body.slug)) throw new ApiError(409, 'slug_taken', 'Slug sudah dipakai materi lain.')
    const orderRow = db.get<{ maxOrder: number | null }>('SELECT MAX(order_index) AS maxOrder FROM content_assets')
    const nowIso = new Date().toISOString()
    const id = randomId('ast')
    db.run(
      `INSERT INTO content_assets (id, slug, kind, stage, order_index, title, summary, body_json, status, review_status, requires_educator_review,
        version, source_note, license, reviewer, reviewed_at, created_by, updated_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, 1, ?, ?, '', NULL, ?, ?, ?, ?)`,
      id,
      body.slug,
      body.kind,
      body.stage,
      (orderRow?.maxOrder ?? 0) + 1,
      body.title,
      body.summary,
      JSON.stringify(body.body),
      body.reviewStatus,
      (body.requiresEducatorReview ?? body.kind !== 'guide') ? 1 : 0,
      body.sourceNote,
      body.license,
      admin.id,
      admin.id,
      nowIso,
      nowIso,
    )
    logAudit(db, { actorId: admin.id, actorRole: admin.role, action: 'content.created', entityType: 'content_asset', entityId: id, detail: { slug: body.slug, kind: body.kind } }, nowIso)
    return c.json({ asset: mapAsset(getAssetById(db, id)!, true) }, 201)
  })

  app.patch('/api/admin/content/:id', async (c) => {
    const admin = requireAdmin(c)
    const db = c.get('db')
    enforceRateLimit(db, `admin:content:write:${admin.id}`, 120, 3600)
    const row = getAssetById(db, c.req.param('id'))
    if (!row) throw new ApiError(404, 'not_found', 'Materi tidak ditemukan.')

    const body = await parseBody(
      c,
      z.object({
        title: z.string().trim().min(3).max(160).optional(),
        summary: z.string().trim().max(400).optional(),
        stage: z.string().trim().min(1).max(80).optional(),
        kind: z.enum(['lesson', 'guide', 'placeholder']).optional(),
        orderIndex: z.number().int().min(0).max(9999).optional(),
        body: z.array(z.string().max(2000)).max(40).optional(),
        sourceNote: z.string().trim().max(400).optional(),
        license: z.string().trim().max(200).optional(),
        reviewer: z.string().trim().max(120).optional(),
        reviewedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
        reviewStatus: z.enum(['pending_review', 'pending_source_verification', 'editorial_reviewed', 'educator_reviewed']).optional(),
        requiresEducatorReview: z.boolean().optional(),
        status: z.enum(EDITABLE).optional(),
        changeNote: z.string().trim().max(300).optional(),
      }),
    )

    const merged = {
      kind: body.kind ?? row.kind,
      title: body.title ?? row.title,
      summary: body.summary ?? row.summary,
      stage: body.stage ?? row.stage,
      orderIndex: body.orderIndex ?? row.orderIndex,
      bodyJson: body.body ? JSON.stringify(body.body) : row.bodyJson,
      sourceNote: body.sourceNote ?? row.sourceNote,
      license: body.license ?? row.license,
      reviewer: body.reviewer ?? row.reviewer,
      reviewedAt: body.reviewedAt === undefined ? row.reviewedAt : body.reviewedAt,
      reviewStatus: body.reviewStatus ?? row.reviewStatus,
      requiresEducatorReview: body.requiresEducatorReview === undefined ? row.requiresEducatorReview === 1 : body.requiresEducatorReview,
      status: body.status ?? row.status,
    }

    if (merged.status === 'published') {
      const problem = validatePublishable({ ...merged, requiresEducatorReview: merged.requiresEducatorReview })
      if (problem) throw new ApiError(422, 'publish_blocked', problem)
    }

    const nowIso = new Date().toISOString()
    const nextVersion = row.version + 1
    db.tx(() => {
      db.run(
        `UPDATE content_assets SET kind = ?, title = ?, summary = ?, stage = ?, order_index = ?, body_json = ?,
           status = ?, review_status = ?, requires_educator_review = ?, source_note = ?, license = ?, reviewer = ?,
           reviewed_at = ?, version = ?, updated_by = ?, updated_at = ? WHERE id = ?`,
        merged.kind,
        merged.title,
        merged.summary,
        merged.stage,
        merged.orderIndex,
        merged.bodyJson,
        merged.status,
        merged.reviewStatus,
        merged.requiresEducatorReview ? 1 : 0,
        merged.sourceNote,
        merged.license,
        merged.reviewer,
        merged.reviewedAt,
        nextVersion,
        admin.id,
        nowIso,
        row.id,
      )
      // Immutable revision snapshot (audit trail for important content changes).
      db.run(
        'INSERT INTO content_revisions (id, asset_id, version, snapshot_json, changed_by, change_note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        randomId('revs'),
        row.id,
        nextVersion,
        JSON.stringify({ ...merged, version: nextVersion }),
        admin.id,
        (body.changeNote ?? '').slice(0, 300),
        nowIso,
      )
    })

    const statusChanged = merged.status !== row.status
    logAudit(
      db,
      {
        actorId: admin.id,
        actorRole: admin.role,
        action: statusChanged ? `content.status.${merged.status}` : 'content.updated',
        entityType: 'content_asset',
        entityId: row.id,
        detail: { version: nextVersion, previousStatus: row.status, status: merged.status, reviewStatus: merged.reviewStatus },
      },
      nowIso,
    )
    return c.json({ asset: mapAsset(getAssetById(db, row.id)!, true) })
  })

  // ---------------- reports / corrections ----------------
  app.get('/api/admin/reports', (c) => {
    const db = c.get('db')
    const status = c.req.query('status')
    const all = listReports(db, 200)
    const filtered = status ? all.filter((r) => r.status === status) : all
    return c.json({ reports: filtered })
  })

  app.patch('/api/admin/reports/:id', async (c) => {
    const admin = requireAdmin(c)
    const db = c.get('db')
    const id = c.req.param('id')
    const row = db.get<{ id: string; status: string }>('SELECT id, status FROM content_reports WHERE id = ?', id)
    if (!row) throw new ApiError(404, 'not_found', 'Laporan tidak ditemukan.')
    const body = await parseBody(
      c,
      z.object({
        status: z.enum(['open', 'in_review', 'resolved', 'dismissed']),
        resolutionNote: z.string().trim().max(500).optional(),
      }),
    )
    const nowIso = new Date().toISOString()
    const closed = body.status === 'resolved' || body.status === 'dismissed'
    db.run(
      'UPDATE content_reports SET status = ?, resolution_note = ?, resolved_at = ?, resolved_by = ? WHERE id = ?',
      body.status,
      (body.resolutionNote ?? '').slice(0, 500),
      closed ? nowIso : null,
      closed ? admin.id : null,
      id,
    )
    logAudit(db, { actorId: admin.id, actorRole: admin.role, action: `report.${body.status}`, entityType: 'content_report', entityId: id, detail: { previousStatus: row.status } }, nowIso)
    const updated = listReports(db, 500).find((r) => r.id === id) as ContentReport | undefined
    return c.json({ report: updated ?? null })
  })

  // ---------------- users & roles ----------------
  app.get('/api/admin/users', (c) => {
    const db = c.get('db')
    const q = (c.req.query('q') ?? '').trim().toLowerCase().slice(0, 80)
    const rows = q
      ? db.all<AdminUserRow>(
          `SELECT id, email, display_name AS displayName, role, status, is_demo AS isDemo, created_at AS createdAt, updated_at AS updatedAt
           FROM users WHERE lower(email) LIKE ? OR lower(display_name) LIKE ? ORDER BY created_at DESC LIMIT 100`,
          `%${q}%`,
          `%${q}%`,
        )
      : db.all<AdminUserRow>(
          `SELECT id, email, display_name AS displayName, role, status, is_demo AS isDemo, created_at AS createdAt, updated_at AS updatedAt
           FROM users ORDER BY created_at DESC LIMIT 100`,
        )
    // Never return password hashes or session tokens.
    return c.json({ users: rows.map((r) => ({ ...r, isDemo: r.isDemo === 1 })) })
  })

  app.patch('/api/admin/users/:id', async (c) => {
    const admin = requireAdmin(c)
    const db = c.get('db')
    const id = c.req.param('id')
    const target = db.get<{ id: string; role: string; status: string }>('SELECT id, role, status FROM users WHERE id = ?', id)
    if (!target) throw new ApiError(404, 'not_found', 'Pengguna tidak ditemukan.')
    const body = await parseBody(
      c,
      z.object({ role: z.enum(['learner', 'admin']).optional(), status: z.enum(['active', 'disabled']).optional() }),
    )
    if (target.id === admin.id && (body.role === 'learner' || body.status === 'disabled')) {
      throw new ApiError(409, 'self_lockout', 'Kamu tidak dapat menurunkan atau menonaktifkan akunmu sendiri.')
    }
    const nowIso = new Date().toISOString()
    if (body.role !== undefined) db.run('UPDATE users SET role = ?, updated_at = ? WHERE id = ?', body.role, nowIso, id)
    if (body.status !== undefined) {
      db.run('UPDATE users SET status = ?, updated_at = ? WHERE id = ?', body.status, nowIso, id)
      if (body.status === 'disabled') db.run('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL', nowIso, id)
    }
    logAudit(db, { actorId: admin.id, actorRole: admin.role, action: 'user.access.updated', entityType: 'user', entityId: id, detail: { role: body.role ?? target.role, status: body.status ?? target.status } }, nowIso)
    return c.json({ ok: true })
  })

  // ---------------- audit trail ----------------
  app.get('/api/admin/audit', (c) => {
    const db = c.get('db')
    const limitRaw = Number(c.req.query('limit') ?? 50)
    const limit = Number.isFinite(limitRaw) ? Math.min(Math.max(Math.trunc(limitRaw), 1), 200) : 50
    const prefix = (c.req.query('action') ?? '').slice(0, 40)
    const events: AuditEvent[] = listAudit(db, limit, prefix || undefined)
    return c.json({ events })
  })
}

interface AdminUserRow {
  id: string
  email: string
  displayName: string
  role: 'learner' | 'admin'
  status: 'active' | 'disabled'
  isDemo: number
  createdAt: string
  updatedAt: string
}
