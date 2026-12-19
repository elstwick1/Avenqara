import { DurableObject } from 'cloudflare:workers'
import { createApp } from './app'
import { createDb, type Db, type SqlExecLike } from './db/sql'
import { bootstrapAdmin, ensureSchemaAndSeed } from './db/bootstrap'

/**
 * Single SQLite-backed Durable Object — the relational store for AVENQARA.
 *
 * D1 was the documented first choice (docs/07, docs/08). The account's free-plan D1
 * quota (10 databases) was already fully used when this project was deployed, so the
 * same relational schema lives in one SQLite-backed Durable Object (identical SQL
 * dialect, strong consistency, included in the Workers free plan).
 * See docs/IMPLEMENTATION_STATUS.md for this deviation and its rationale.
 */
export class AvenqaraDB extends DurableObject<Env> {
  private db: Db | null = null
  private app: ReturnType<typeof createApp> | null = null
  private bootstrapped = false
  private bootstrapPromise: Promise<void> | null = null

  private getDb(): Db {
    if (!this.db) {
      const sql = this.ctx.storage.sql as unknown as SqlExecLike
      this.db = createDb(sql, (fn) => this.ctx.storage.transactionSync(fn))
    }
    return this.db
  }

  private async ensureBootstrapped(): Promise<void> {
    if (this.bootstrapped) return
    if (!this.bootstrapPromise) {
      this.bootstrapPromise = (async () => {
        const db = this.getDb()
        ensureSchemaAndSeed(db)
        try {
          await bootstrapAdmin(db, this.env.ADMIN_EMAIL, this.env.ADMIN_PASSWORD)
        } catch (err) {
          console.error('admin_bootstrap_failed', err instanceof Error ? err.message.slice(0, 160) : 'unknown')
        }
      })()
    }
    await this.bootstrapPromise
    this.bootstrapped = true
  }

  async fetch(request: Request): Promise<Response> {
    await this.ensureBootstrapped()
    if (!this.app) this.app = createApp({ db: this.getDb(), env: this.env })
    return this.app.fetch(request)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname.startsWith('/api/')) {
      try {
        const id = env.DB_DO.idFromName('primary')
        const stub = env.DB_DO.get(id)
        return await stub.fetch(request)
      } catch (err) {
        console.error('worker_proxy_error', err instanceof Error ? err.message.slice(0, 200) : 'unknown')
        return Response.json(
          { error: { code: 'service_unavailable', message: 'Layanan sedang tidak tersedia. Coba lagi sebentar lagi.' } },
          { status: 503 },
        )
      }
    }
    // Non-API routes are served by static assets directly (assets.run_worker_first = ["/api/*"]).
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
