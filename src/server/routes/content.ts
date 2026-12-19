import type { Hono } from 'hono'
import { z } from 'zod'
import type { AppDeps } from '../app'
import { ApiError, enforceRateLimit, logAudit, parseBody } from '../lib/http'
import { requireUser } from '../lib/authz'
import { randomId } from '../lib/crypto'
import { getAssetById, getAssetBySlug, listLessonProgress, listPublishedAssets, mapAsset, mapReport, listReports } from '../repo'
import type { AppEnv } from '../types'

const reportSchema = z.object({
  assetId: z.string().max(60).nullable().optional(),
  category: z.enum(['content_error', 'source_issue', 'unclear', 'other']),
  message: z.string().trim().min(10, 'Jelaskan sedikit lebih rinci (minimal 10 karakter).').max(1000),
})

export function registerContentRoutes(app: Hono<AppEnv>, _deps: AppDeps): void {
  // ---------------- public: published library ----------------
  app.get('/api/content', (c) => {
    const db = c.get('db')
    const assets = listPublishedAssets(db).map((row) => {
      const mapped = mapAsset(row)
      // Public listing omits full body; detail endpoint returns it.
      return { ...mapped, body: [] }
    })
    return c.json({ assets })
  })

  app.get('/api/content/:slug', (c) => {
    const db = c.get('db')
    const slug = c.req.param('slug')
    const row = getAssetBySlug(db, slug)
    if (!row || row.status !== 'published') throw new ApiError(404, 'not_found', 'Materi tidak ditemukan atau belum dipublikasikan.')
    return c.json({ asset: mapAsset(row) })
  })

  // ---------------- learner: lesson progress ----------------
  app.get('/api/me/lessons', (c) => {
    const user = requireUser(c)
    return c.json({ progress: listLessonProgress(c.get('db'), user.id) })
  })

  app.post('/api/me/lessons/:slug/start', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const row = getAssetBySlug(db, c.req.param('slug'))
    if (!row || row.status !== 'published') throw new ApiError(404, 'not_found', 'Materi tidak ditemukan atau belum dipublikasikan.')
    const nowIso = new Date().toISOString()
    db.run(
      `INSERT INTO lesson_progress (user_id, asset_id, status, started_at, completed_at, updated_at)
       VALUES (?, ?, 'started', ?, NULL, ?)
       ON CONFLICT(user_id, asset_id) DO UPDATE SET updated_at = excluded.updated_at
       WHERE lesson_progress.status = 'started'`,
      user.id,
      row.id,
      nowIso,
      nowIso,
    )
    return c.json({ ok: true })
  })

  app.post('/api/me/lessons/:slug/complete', (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    const row = getAssetBySlug(db, c.req.param('slug'))
    if (!row || row.status !== 'published') throw new ApiError(404, 'not_found', 'Materi tidak ditemukan atau belum dipublikasikan.')
    const nowIso = new Date().toISOString()
    db.run(
      `INSERT INTO lesson_progress (user_id, asset_id, status, started_at, completed_at, updated_at)
       VALUES (?, ?, 'completed', ?, ?, ?)
       ON CONFLICT(user_id, asset_id) DO UPDATE SET status = 'completed', completed_at = excluded.completed_at, updated_at = excluded.updated_at`,
      user.id,
      row.id,
      nowIso,
      nowIso,
      nowIso,
    )
    logAudit(db, { actorId: user.id, actorRole: user.role, action: 'lesson.completed', entityType: 'content_asset', entityId: row.id }, nowIso)
    return c.json({ ok: true })
  })

  // ---------------- correction reports (anyone can report; rate-limited) ----------------
  app.post('/api/content/reports', async (c) => {
    const db = c.get('db')
    const user = c.get('user')
    enforceRateLimit(db, `reports:${user?.id ?? 'anon'}`, 20, 3600)
    const body = await parseBody(c, reportSchema)
    if (body.assetId) {
      const asset = getAssetById(db, body.assetId)
      if (!asset) throw new ApiError(404, 'not_found', 'Materi yang dilaporkan tidak ditemukan.')
    }
    const id = randomId('rep')
    const nowIso = new Date().toISOString()
    db.run(
      'INSERT INTO content_reports (id, user_id, asset_id, category, message, status, resolution_note, created_at, resolved_at, resolved_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL)',
      id,
      user?.id ?? null,
      body.assetId ?? null,
      body.category,
      body.message,
      'open',
      '',
      nowIso,
    )
    logAudit(db, { actorId: user?.id ?? null, actorRole: user?.role ?? 'anonymous', action: 'report.created', entityType: 'content_report', entityId: id, detail: { category: body.category } }, nowIso)
    return c.json({ ok: true, reportId: id }, 201)
  })

  // A learner can see their own submitted reports (no one else's).
  app.get('/api/me/reports', (c) => {
    const user = requireUser(c)
    const rows = c.get('db').all<Parameters<typeof mapReport>[0]>(
      `SELECT r.id, r.user_id AS userId, r.asset_id AS assetId, a.title AS assetTitle, r.category, r.message,
              r.status, r.resolution_note AS resolutionNote, r.created_at AS createdAt, r.resolved_at AS resolvedAt
       FROM content_reports r LEFT JOIN content_assets a ON a.id = r.asset_id
       WHERE r.user_id = ? ORDER BY r.created_at DESC LIMIT 50`,
      user.id,
    )
    return c.json({ reports: rows.map(mapReport), total: rows.length })
  })
}

export { listReports }
