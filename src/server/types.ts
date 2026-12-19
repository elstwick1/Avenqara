import type { Db } from './db/sql'

export interface UserRow {
  id: string
  email: string
  password_hash: string
  display_name: string
  role: 'learner' | 'admin'
  status: 'active' | 'disabled'
  is_demo: number
  created_at: string
  updated_at: string
}

export interface AppEnv {
  Bindings: Env
  Variables: {
    db: Db
    user: UserRow | null
    today: string
  }
}

export interface AppContext {
  db: Db
  env: Env
}

export const SESSION_COOKIE = 'avenqara_session'
export const SESSION_TTL_DAYS = 30
