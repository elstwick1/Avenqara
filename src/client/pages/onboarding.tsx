import { useEffect, useState, type FormEvent } from 'react'
import { Link, useRouter, useSession, useToast } from '../App'
import { api } from '../lib/api'
import { ErrorMessage, Notice } from '../lib/ui'
import { DAY_NAMES_ID, describeCadence } from '../../shared/domain'

const STAGES = [
  { v: 'baru', label: 'Baru mulai', hint: 'Belum pernah atau hampir belum pernah memulai.' },
  { v: 'mulai_kembali', label: 'Mulai kembali', hint: 'Pernah belajar, lalu berhenti cukup lama.' },
  { v: 'berjalan', label: 'Sedang berjalan', hint: 'Sudah punya ritme dan ingin lebih teratur.' },
] as const

const GOALS = [
  { v: 'konsistensi', label: 'Membangun konsistensi', hint: 'Ingin rutin hadir setiap pekan.' },
  { v: 'mulai_baru', label: 'Memulai dari awal', hint: 'Ingin langkah pertama yang ringan.' },
  { v: 'mengulang', label: 'Menguatkan yang sudah dipelajari', hint: 'Fokus pada tinjauan ulang.' },
  { v: 'menambah', label: 'Menambah beban secara bertahap', hint: 'Ingin perlahan menambah intensitas.' },
] as const

const MINUTES = [10, 15, 20, 30, 45]

export function OnboardingPage() {
  const { me, refresh } = useSession()
  const { navigate } = useRouter()
  const toast = useToast()
  const [stage, setStage] = useState<'baru' | 'mulai_kembali' | 'berjalan'>('baru')
  const [goal, setGoal] = useState<'konsistensi' | 'mulai_baru' | 'mengulang' | 'menambah'>('konsistensi')
  const [minutes, setMinutes] = useState(15)
  const [days, setDays] = useState<number[]>([1, 3, 5])
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [localError, setLocalError] = useState('')
  const [busy, setBusy] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!me?.user) return
    api
      .overview()
      .then((o) => {
        if (o.profile) {
          setStage(o.profile.stage)
          setGoal(o.profile.goal)
          setMinutes(o.profile.minutesPerSession)
          setDays(o.profile.daysPerWeek)
          setConsent(true)
          setChecking(false)
          navigate('/app')
        } else {
          setChecking(false)
        }
      })
      .catch(() => setChecking(false))
  }, [me?.user, navigate])

  const toggleDay = (d: number) => setDays((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d].sort((a, b) => a - b)))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setLocalError('')
    if (!days.length) {
      setLocalError('Pilih minimal satu hari belajar.')
      return
    }
    if (!consent) {
      setLocalError('Centang persetujuan untuk menyimpan rencana di akunmu.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await api.saveProfile({ stage, goal, minutesPerSession: minutes, daysPerWeek: days, consent: true })
      await refresh()
      toast('Rencana pertamamu sudah tersimpan.')
      navigate('/app')
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  if (!me?.user) {
    return (
      <main className="wrap-narrow" style={{ paddingTop: 56 }}>
        <p className="lead">Memeriksa sesi…</p>
      </main>
    )
  }

  if (checking) {
    return (
      <main className="wrap-narrow" style={{ paddingTop: 56 }}>
        <p className="lead">Menyiapkan…</p>
      </main>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--paper)' }}>
      <div className="wrap" style={{ paddingTop: 24 }}>
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">AVENQARA</span>
        </Link>
      </div>
      <main className="wrap-narrow" style={{ paddingTop: 28, paddingBottom: 64 }}>
        <p className="eyebrow">LANGKAH 1 DARI 1 · ORIENTASI</p>
        <h1>Susun rencana yang wajar.</h1>
        <p className="lead">
          Beberapa pertanyaan singkat untuk menyesuaikan ritme. Jawaban ini bisa diubah kapan pun di halaman Rencana saya. Kami tidak
          menanyakan nama asli, usia, atau data sensitif.
        </p>

        <form onSubmit={submit} className="card" style={{ marginTop: 22 }}>
          <ErrorMessage error={error} />
          {localError && <Notice tone="danger">{localError}</Notice>}

          <fieldset style={{ border: 0, padding: 0, margin: '0 0 18px' }}>
            <legend className="field-label" style={{ marginBottom: 8 }}>
              Di mana posisimu sekarang?
            </legend>
            <div className="chip-group" role="radiogroup" aria-label="Tahap belajar">
              {STAGES.map((s) => (
                <button
                  type="button"
                  key={s.v}
                  className="day-chip"
                  role="radio"
                  aria-checked={stage === s.v}
                  aria-pressed={stage === s.v}
                  onClick={() => setStage(s.v)}
                  title={s.hint}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="hint" style={{ marginTop: 6 }}>
              {STAGES.find((s) => s.v === stage)?.hint}
            </p>
          </fieldset>

          <fieldset style={{ border: 0, padding: 0, margin: '0 0 18px' }}>
            <legend className="field-label" style={{ marginBottom: 8 }}>
              Apa tujuan terdekatmu?
            </legend>
            <div className="chip-group" role="radiogroup" aria-label="Tujuan belajar">
              {GOALS.map((g) => (
                <button
                  type="button"
                  key={g.v}
                  className="day-chip"
                  role="radio"
                  aria-checked={goal === g.v}
                  aria-pressed={goal === g.v}
                  onClick={() => setGoal(g.v)}
                  title={g.hint}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <p className="hint" style={{ marginTop: 6 }}>
              {GOALS.find((g) => g.v === goal)?.hint}
            </p>
          </fieldset>

          <div className="field">
            <label htmlFor="ob-minutes">Berapa menit per sesi yang terasa mungkin?</label>
            <select id="ob-minutes" className="select" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
              {MINUTES.map((m) => (
                <option key={m} value={m}>
                  {m} menit
                </option>
              ))}
            </select>
            <span className="hint">Durasi pendek yang rutin lebih mudah dipertahankan. Bisa diubah nanti.</span>
          </div>

          <fieldset style={{ border: 0, padding: 0, margin: '0 0 18px' }}>
            <legend className="field-label" style={{ marginBottom: 8 }}>
              Hari belajar yang tersedia
            </legend>
            <div className="day-picker" role="group" aria-label="Pilih hari belajar">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                <button type="button" key={d} className="day-chip" aria-pressed={days.includes(d)} onClick={() => toggleDay(d)}>
                  {DAY_NAMES_ID[d]}
                </button>
              ))}
            </div>
            <p className="hint" style={{ marginTop: 8 }}>
              {days.length ? describeCadence(days, minutes) : 'Belum ada hari dipilih.'}
            </p>
          </fieldset>

          <Notice tone="info">
            <div>
              <strong>Tentang konten</strong>
              <p className="small" style={{ margin: '4px 0 0' }}>
                Versi ini tidak memuat teks ayat, terjemahan, atau panduan tajwid. Kamu dapat menuliskan label bahan belajarmu sendiri
                (mis. nama bagian) — jangan menganggap catatan aplikasi sebagai verifikasi bacaan.
              </p>
            </div>
          </Notice>

          <div className="checkbox-row" style={{ marginTop: 16 }}>
            <input id="ob-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <label htmlFor="ob-consent">
              Saya setuju data rencana dan aktivitas belajar saya disimpan di akun ini sesuai <Link to="/privasi">kebijakan privasi</Link>.
            </label>
          </div>

          <div className="row" style={{ marginTop: 18 }}>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Menyimpan…' : 'Simpan rencana'}
            </button>
            <Link to="/app" className="btn btn-ghost">
              Lewati dulu
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}
