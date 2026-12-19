// Thin synchronous SQL wrapper over the Durable Object SQLite API.
// The same wrapper is used by tests with a node:sqlite adapter.

export type SqlParam = string | number | null

export interface SqlCursorLike<T> {
  toArray(): T[]
  readonly rowsWritten: number
}

export interface SqlExecLike {
  exec<T extends Record<string, unknown>>(query: string, ...bindings: unknown[]): SqlCursorLike<T>
}

export interface Db {
  all<T>(query: string, ...params: SqlParam[]): T[]
  get<T>(query: string, ...params: SqlParam[]): T | null
  run(query: string, ...params: SqlParam[]): number
  execScript(script: string): void
  tx<T>(fn: () => T): T
}

export function createDb(sql: SqlExecLike, txImpl?: <T>(fn: () => T) => T): Db {
  const run = (query: string, params: SqlParam[]) => sql.exec(query, ...params)
  return {
    all<T>(query: string, ...params: SqlParam[]): T[] {
      return run(query, params).toArray() as T[]
    },
    get<T>(query: string, ...params: SqlParam[]): T | null {
      const rows = run(query, params).toArray() as T[]
      return rows.length ? rows[0] : null
    },
    run(query: string, ...params: SqlParam[]): number {
      return run(query, params).rowsWritten
    },
    execScript(script: string): void {
      sql.exec(script)
    },
    tx<T>(fn: () => T): T {
      return txImpl ? txImpl(fn) : fn()
    },
  }
}

/** Convert boolean/undefined-ish values for binding safety. */
export function toParam(value: unknown): SqlParam {
  if (value === null || value === undefined) return null
  if (typeof value === 'boolean') return value ? 1 : 0
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  return String(value)
}

export function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}
