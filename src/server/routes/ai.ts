import type { Hono } from 'hono'
import { z } from 'zod'
import type { AppDeps } from '../app'
import { ApiError, enforceRateLimit, parseBody } from '../lib/http'
import { requireUser } from '../lib/authz'
import { askStudyAssistant, AiUnavailableError, getAiStatus, isReligiousAuthorityRequest } from '../lib/ai'
import { getPlan } from '../repo'
import type { AppEnv } from '../types'

export function registerAiRoutes(app: Hono<AppEnv>, _deps: AppDeps): void {
  app.get('/api/ai/status', (c) => c.json(getAiStatus(c.env)))

  // Optional study-planning assistant. Fails gracefully (503) when no provider key is configured;
  // the rest of the product works completely without it.
  app.post('/api/ai/assist', async (c) => {
    const user = requireUser(c)
    const db = c.get('db')
    enforceRateLimit(db, `ai:assist:${user.id}`, 20, 3600)

    const body = await parseBody(
      c,
      z.object({
        question: z.string().trim().min(5, 'Tulis pertanyaan singkat (minimal 5 karakter).').max(600),
      }),
    )

    if (isReligiousAuthorityRequest(body.question)) {
      throw new ApiError(422, 'ai_scope_restricted', 'Asisten hanya membantu perencanaan dan kebiasaan belajar. Untuk teks Al-Qur’an, terjemahan, tafsir, tajwid, atau hukum agama, gunakan sumber terverifikasi dan guru yang kompeten.')
    }

    if (!getAiStatus(c.env).available) {
      throw new ApiError(503, 'ai_unavailable', 'Asisten AI belum dikonfigurasi. Semua fitur belajar lain tetap dapat digunakan.')
    }

    const plan = getPlan(db, user.id)
    // Context is strictly non-sensitive scheduling facts; no notes, no email, no personal data.
    const contextLine = plan
      ? `Rencana aktif: ${plan.daysPerWeek.length} hari/minggu, ${plan.minutesPerSession} menit per sesi, jeda tinjauan ${plan.reviewIntervals.join('/')} hari, status ${plan.status}.`
      : 'Belum ada rencana aktif.'

    try {
      const result = await askStudyAssistant(c.env, body.question, contextLine)
      return c.json({ answer: result.answer, model: result.model, provider: result.provider })
    } catch (err) {
      if (err instanceof AiUnavailableError) {
        throw new ApiError(503, 'ai_unavailable', 'Asisten AI belum dikonfigurasi.')
      }
      throw new ApiError(502, 'ai_error', 'Asisten AI tidak dapat dihubungi saat ini. Coba lagi nanti.')
    }
  })
}
