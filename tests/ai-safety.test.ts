import { describe, expect, it } from 'vitest'
import { isReligiousAuthorityRequest } from '../src/server/lib/ai'

describe('AI assistant safety boundary', () => {
  it('blocks requests for scripture, religious rulings, or verse references', () => {
    expect(isReligiousAuthorityRequest('Tuliskan ayat lengkap tentang sabar')).toBe(true)
    expect(isReligiousAuthorityRequest('Apa hukum tajwid untuk bacaan ini?')).toBe(true)
    expect(isReligiousAuthorityRequest('Berikan tafsir Surah Al-Fatihah')).toBe(true)
    expect(isReligiousAuthorityRequest('Beri fatwa tentang masalah ini')).toBe(true)
  })

  it('allows ordinary study planning even when user mentions memorization', () => {
    expect(isReligiousAuthorityRequest('Bagaimana menyusun jadwal hafalan 15 menit setiap hari?')).toBe(false)
    expect(isReligiousAuthorityRequest('Bagaimana membangun kebiasaan belajar yang konsisten?')).toBe(false)
  })
})
