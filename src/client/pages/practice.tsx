import { useEffect, useState } from 'react'
import { Link, useToast } from '../App'
import { api, type OverviewResponse } from '../lib/api'
import { ErrorMessage, Notice, Spinner } from '../lib/ui'
import type { PlanUnit } from '../../shared/types'

const DEFAULT_STEPS = [
  'Pemanasan singkat: ingat kembali bagian sebelumnya',
  'Bagian inti: pelajari bagian baru dengan pendampingan/bacaan terpercaya',
  'Penutup: uji ingat dengan mengulang tanpa melihat (sesuai arahan guru)',
  'Catat refleksi singkat untuk sesi berikutnya',
]

export function PracticePage() {
  const toast = useToast()
  const [overview, setOverview] = useState<OverviewResponse | null>(null)
  const [units, setUnits] = useState<PlanUnit[]>([])
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)
  const [kind, setKind] = useState<'new' | 'review'>('new')
  const [unitId, setUnitId] = useState<string>('')
  const [minutes, setMinutes] = useState(15)
  const [note, setNote] = useState('')
  const [checked, setChecked] = useState<number[]>([])
  const [busy, setBusy] = useState(false)
  const [submitError, setSubmitError] = useState<unknown>(null)
  const [done, setDone] = useState<{ reviewScheduled: boolean } | null>(null)

  useEffect(() => {
    Promise.all([api.overview(), api.units()])
      .then(([o, u]) => {
        setOverview(o)
        setUnits(u.units.filter((x) => x.status === 'active'))
        if (o.plan) setMinutes(o.plan.minutesPerSession)
        if (o.units[0]) setUnitId(o.units[0].id)
      })
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner label="Memuat sesi…" />
  if (error) return <ErrorMessage error={error} />
  if (!overview?.plan) {
    return (
      <>
        <div className="page-head">
          <h1>Sesi latihan</h1>
        </div>
        <Notice tone="warn">
          <span>
            Belum ada rencana. <Link to="/mulai">Susun rencana</Link> terlebih dahulu agar sesi dapat dicatat.
          </span>
        </Notice>
      </>
    )
  }
  const plan = overview.plan

  const submit = async () => {
    setSubmitError(null)
    setBusy(true)
    try {
      const steps = DEFAULT_STEPS.filter((_, i) => checked.includes(i))
      const r = await api.createSession({ kind, unitId: unitId || null, durationMinutes: minutes, note, steps, taskId: overview.todayTask?.status === 'pending' ? overview.todayTask.id : undefined })
      setOverview(r.overview)
      setDone({ reviewScheduled: Boolean(r.reviewScheduled) })
      toast('Sesi tercatat.')
    } catch (e) {
      setSubmitError(e)
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <>
        <div className="page-head">
          <p className="eyebrow">SESI TERCATAT</p>
          <h1>Sesi tersimpan.</h1>
        </div>
        <Notice tone="success">
          <div>
            Aktivitas ini tercatat sebagai <strong>kebiasaan belajar</strong> — bukan verifikasi bacaan.
            {done.reviewScheduled ? ' Satu kartu murajaah dibuat otomatis untuk dijadwalkan ulang nanti.' : ''}
          </div>
        </Notice>
        <div className="row" style={{ marginTop: 20 }}>
          <Link to="/app" className="btn btn-primary">
            Kembali ke ringkasan
          </Link>
          <Link to="/app/murajaah" className="btn btn-secondary">
            Lihat murajaah
          </Link>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setDone(null)
              setNote('')
              setChecked([])
            }}
          >
            Catat sesi lain
          </button>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">SESI LATIHAN</p>
        <h1>Jalankan satu sesi.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Catat sesi yang sudah kamu kerjakan. Ini tidak menilai atau memverifikasi bacaan.
        </p>
      </div>

      {plan.status === 'paused' && (
        <Notice tone="warn">
          <span>
            Rencana sedang dijeda. Kamu tetap bisa mencatat <strong>murajaah</strong>, tetapi sesi baru dinonaktifkan hingga rencana diaktifkan
            di <Link to="/app/rencana">Rencana saya</Link>.
          </span>
        </Notice>
      )}

      <form
        className="card"
        style={{ marginTop: 16 }}
        onSubmit={(e) => {
          e.preventDefault()
          void submit()
        }}
      >
        <ErrorMessage error={submitError} />
        <fieldset style={{ border: 0, padding: 0, margin: '0 0 16px' }}>
          <legend className="field-label" style={{ marginBottom: 8 }}>
            Jenis sesi
          </legend>
          <div className="chip-group" role="radiogroup" aria-label="Jenis sesi">
            <button type="button" className="day-chip" role="radio" aria-checked={kind === 'new'} aria-pressed={kind === 'new'} onClick={() => setKind('new')} disabled={plan.status === 'paused'}>
              Sesi baru
            </button>
            <button type="button" className="day-chip" role="radio" aria-checked={kind === 'review'} aria-pressed={kind === 'review'} onClick={() => setKind('review')}>
              Murajaah mandiri
            </button>
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="pr-unit">Bagian belajar</label>
          <select id="pr-unit" className="select" value={unitId} onChange={(e) => setUnitId(e.target.value)}>
            <option value="">Tanpa bagian (umum)</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <span className="hint">Label adalah milikmu. Aplikasi tidak menyimpan teks ayat atau bacaan.</span>
        </div>

        <div className="field">
          <label htmlFor="pr-minutes">Durasi (menit)</label>
          <input id="pr-minutes" type="number" className="input" min={1} max={180} value={minutes} onChange={(e) => setMinutes(Math.min(180, Math.max(1, Number(e.target.value) || 1)))} />
        </div>

        <fieldset style={{ border: 0, padding: 0, margin: '0 0 16px' }}>
          <legend className="field-label" style={{ marginBottom: 8 }}>
            Langkah yang sempat dikerjakan (opsional)
          </legend>
          <div className="stack">
            {DEFAULT_STEPS.map((s, i) => (
              <label key={i} className="checkbox-row">
                <input
                  type="checkbox"
                  checked={checked.includes(i)}
                  onChange={(e) => setChecked((cur) => (e.target.checked ? [...cur, i] : cur.filter((x) => x !== i)))}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
          <p className="hint" style={{ marginTop: 6 }}>
            Langkah bersifat panduan umum. Kamu dapat mengikuti arahan guru atau pendamping belajarmu.
          </p>
        </fieldset>

        <div className="field">
          <label htmlFor="pr-note">Catatan pribadi (opsional)</label>
          <textarea id="pr-note" className="textarea" value={note} onChange={(e) => setNote(e.target.value)} maxLength={280} placeholder="mis. terasa ringan, ingin mengulang besok" />
          <span className="hint">{note.length}/280 karakter · tersimpan di akunmu · hindari data pribadi yang sensitif.</span>
        </div>

        <button type="submit" className="btn btn-primary" disabled={busy || (kind === 'new' && plan.status === 'paused')}>
          {busy ? 'Menyimpan…' : 'Tandai sesi selesai'}
        </button>
        {kind === 'new' && (
          <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>
            Sesi baru akan membuat satu kartu murajaah dengan jeda pertama {plan.reviewIntervals[0]} hari (dapat diubah di Rencana saya).
          </p>
        )}
      </form>
    </>
  )
}
