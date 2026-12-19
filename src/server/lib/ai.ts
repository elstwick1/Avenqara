import type { AiStatus } from '../../shared/types'

// Server-side AI adapter (BYOK). OpenAI-compatible chat completions.
// - API key is read only from a Worker secret (AI_API_KEY); never returned to the browser.
// - No key configured => AI is disabled and the product works fully without it.
// - The assistant is scoped to STUDY PLANNING / HABIT questions only. It is explicitly
//   forbidden from producing Quran text, translations, ayah references, tajwid rulings or
//   religious verdicts. It never presents itself as a religious authority.

export const AI_SYSTEM_PROMPT = `You are the study-planning assistant inside AVENQARA, an app that helps adult learners plan and review memorization practice.
Rules you must always follow:
1. You only help with general study habits, planning, motivation, time management and reflecting on practice sessions.
2. You must NEVER write, quote, reconstruct, translate, transliterate or reference Quran verses or surah/ayah numbers, and never give tajwid rulings or religious verdicts. If asked, reply in Indonesian that you cannot answer religious content questions and suggest consulting a qualified teacher and the verified curriculum section of the app.
3. Recommendations about memorisation content belong to the app's verified curriculum; do not invent curriculum content.
4. Never claim that the app or you can verify recitation accuracy or guarantee memorisation results.
5. Be concise (max ~120 words), calm, respectful, non-shaming, and reply in the language of the user (default Indonesian).
6. Do not request personal or sensitive information.`

/**
 * Conservative input guard: the assistant may support planning for memorization,
 * but must not answer scripture lookup, translation, tafsir, tajwid or religious
 * authority questions. This is defense-in-depth; it is not a semantic guarantee.
 */
export function isReligiousAuthorityRequest(question: string): boolean {
  const normalized = question.normalize('NFKC').toLowerCase()
  if (/[\\u0600-\\u06ff]/.test(normalized)) return true
  return /(?:\\b(?:ayat|ayah|surah|surat|tajwid|tafsir|fatwa|dalil)\\b|\\bhukum\\s+(?:islam|agama)\\b|\\bterjemahan\\s+(?:ayat|quran)\\b|\\b(?:tuliskan|bacakan|kutip|sebutkan)\\s+(?:ayat|surah)\\b|\\bquran.{0,40}(?:ayat|surah|tafsir|terjemahan|hukum)\\b)/i.test(normalized)
}

export interface AiConfig {
  available: boolean
  provider: AiStatus['provider']
  model: string | null
  baseUrl: string
  apiKey: string
}

export function getAiConfig(env: Env): AiConfig {
  const baseUrl = (env.AI_BASE_URL || '').trim().replace(/\/+$/, '')
  const apiKey = (env.AI_API_KEY || '').trim()
  const model = (env.AI_MODEL || '').trim() || null
  const available = Boolean(baseUrl && apiKey && model)
  let provider: AiStatus['provider'] = 'none'
  if (available) provider = /deepseek\.com/i.test(baseUrl) ? 'deepseek' : 'openai-compatible'
  return { available, provider, model, baseUrl, apiKey }
}

export function getAiStatus(env: Env): AiStatus {
  const cfg = getAiConfig(env)
  return { available: cfg.available, provider: cfg.provider, model: cfg.model }
}

export class AiUnavailableError extends Error {}

export interface AiResult {
  answer: string
  model: string
  provider: AiStatus['provider']
}

export async function askStudyAssistant(env: Env, question: string, contextLine: string): Promise<AiResult> {
  const cfg = getAiConfig(env)
  if (!cfg.available) throw new AiUnavailableError('AI tidak dikonfigurasi.')

  const body = {
    model: cfg.model,
    temperature: 0.3,
    max_tokens: 400,
    messages: [
      { role: 'system', content: AI_SYSTEM_PROMPT },
      { role: 'user', content: `${contextLine ? `Konteks singkat (dari aplikasi): ${contextLine}\n\n` : ''}Pertanyaan: ${question}` },
    ],
  }

  let lastError: unknown = null
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 20_000)
      let res: Response
      try {
        res = await fetch(`${cfg.baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.apiKey}`,
          },
          body: JSON.stringify(body),
          signal: controller.signal,
        })
      } finally {
        clearTimeout(timer)
      }
      if (!res.ok) {
        // Do not log or echo provider bodies that might contain sensitive info.
        lastError = new Error(`provider_status_${res.status}`)
        if (res.status === 429 || res.status >= 500) continue
        break
      }
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] }
      const answer = (data.choices?.[0]?.message?.content || '').trim().slice(0, 4000)
      if (!answer) throw new Error('empty_answer')
      return { answer, model: cfg.model as string, provider: cfg.provider }
    } catch (err) {
      lastError = err
    }
  }
  throw new Error(`AI provider gagal: ${lastError instanceof Error ? lastError.message : 'unknown'}`)
}
