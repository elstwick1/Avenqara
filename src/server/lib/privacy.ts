import type { Db } from '../db/sql'

/**
 * Hard-delete a user's learner data. Explicit ordered deletes (do not rely on FK pragma).
 * Returns counts for an audit record (no personal content in the audit detail).
 */
export function deleteUserData(db: Db, userId: string): Record<string, number> {
  const counts: Record<string, number> = {}
  const tables: [string, string][] = [
    ['sessions', 'user_id'],
    ['consent_records', 'user_id'],
    ['learner_profiles', 'user_id'],
    ['plan_units', 'user_id'],
    ['study_tasks', 'user_id'],
    ['practice_sessions', 'user_id'],
    ['review_items', 'user_id'],
    ['lesson_progress', 'user_id'],
    ['learning_plans', 'user_id'],
  ]
  for (const [table, col] of tables) {
    counts[table] = db.run(`DELETE FROM ${table} WHERE ${col} = ?`, userId)
  }
  // Keep content reports for content quality (anonymised: detach the user), never the other way round.
  db.run('UPDATE content_reports SET user_id = NULL WHERE user_id = ?', userId)
  counts.users = db.run('DELETE FROM users WHERE id = ?', userId)
  return counts
}

/** Remove demo (guest) accounts older than the retention window. Called opportunistically. */
export function sweepExpiredDemoUsers(db: Db, nowIso: string, retentionDays = 7): number {
  const cutoff = new Date(Date.parse(nowIso) - retentionDays * 86_400_000).toISOString()
  const expired = db.all<{ id: string }>('SELECT id FROM users WHERE is_demo = 1 AND created_at < ?', cutoff)
  for (const row of expired) deleteUserData(db, row.id)
  return expired.length
}
