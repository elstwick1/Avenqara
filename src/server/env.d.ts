/// <reference types="@cloudflare/workers-types" />

declare module '*.sql' {
  const content: string
  export default content
}

interface Env {
  DB_DO: DurableObjectNamespace
  ASSETS: Fetcher
  APP_NAME: string
  APP_ENV: string
  POLICY_VERSION: string
  ADMIN_EMAIL?: string
  ADMIN_PASSWORD?: string
  AI_BASE_URL?: string
  AI_MODEL?: string
  AI_API_KEY?: string
  TESTING_MODE?: string
}
