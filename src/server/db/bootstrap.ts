import type { Db } from './sql'
import schemaSql from './schema.sql'
import { SEED_ASSETS } from './seed'
import { hashPassword, randomId } from '../lib/crypto'
import { sweepExpiredDemoUsers } from '../lib/privacy'

/** Creates tables (idempotent) and seeds the initial content library once. */
export function ensureSchemaAndSeed(db: Db, nowIso = new Date().toISOString()): void {
  db.execScript(schemaSql)

  const seeded = db.get<{ value: string }>("SELECT value FROM meta WHERE key = 'seeded_v1'")
  if (!seeded) {
    db.tx(() => {
      for (const a of SEED_ASSETS) {
        db.run(
          `INSERT OR IGNORE INTO content_assets
            (id, slug, kind, stage, order_index, title, summary, body_json, status, review_status, requires_educator_review,
             version, source_note, license, reviewer, reviewed_at, created_by, updated_by, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, NULL, NULL, ?, ?)`,
          a.id,
          a.slug,
          a.kind,
          a.stage,
          a.orderIndex,
          a.title,
          a.summary,
          JSON.stringify(a.body),
          a.status,
          a.reviewStatus,
          a.requiresEducatorReview ? 1 : 0,
          a.sourceNote,
          a.license,
          a.reviewer,
          a.reviewedAt,
          nowIso,
          nowIso,
        )
        db.run(
          'INSERT OR IGNORE INTO content_revisions (id, asset_id, version, snapshot_json, changed_by, change_note, created_at) VALUES (?, ?, 1, ?, NULL, ?, ?)',
          `revs_seed_${a.id}`,
          a.id,
          JSON.stringify(a),
          'Seed awal',
          nowIso,
        )
      }
      db.run("INSERT INTO meta (key, value) VALUES ('seeded_v1', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", nowIso)
    })
  }

  try {
    sweepExpiredDemoUsers(db, nowIso, 7)
  } catch {
    // non-fatal
  }
}

/** One-time admin bootstrap from the ADMIN_EMAIL / ADMIN_PASSWORD secret (only if no admin exists). */
export async function bootstrapAdmin(db: Db, adminEmail: string | undefined, adminPassword: string | undefined, nowIso = new Date().toISOString()): Promise<boolean> {
  const adminCount = db.get<{ n: number }>("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'")?.n ?? 0
  if (adminCount > 0) return false
  const email = (adminEmail || '').trim().toLowerCase()
  const password = (adminPassword || '').trim()
  if (!email || password.length < 10) return false
  const passwordHash = await hashPassword(password)
  db.run(
    "INSERT OR IGNORE INTO users (id, email, password_hash, display_name, role, status, is_demo, created_at, updated_at) VALUES (?, ?, ?, 'Admin', 'admin', 'active', 0, ?, ?)",
    randomId('usr'),
    email,
    passwordHash,
    nowIso,
    nowIso,
  )
  return true
}
