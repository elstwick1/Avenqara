import { useEffect, useState } from 'react'
import { Link, useToast } from '../App'
import { api, type OverviewResponse } from '../lib/api'
import { EmptyState, ErrorMessage, Notice, Spinner } from '../lib/ui'
import { ALLOWED_INTERVALS, DAY_NAMES_ID, MAX_INTERVALS, describeCadence } from '../../shared/domain'
import type { PlanUnit } from '../../shared/types'

export function PlanPage() {
  const toast = useToast()
  const [overview, setOverview] = useState<OverviewResponse | null>(null)
  const [units, setUnits] = useState<PlanUnit[]>([])
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [minutes, setMinutes] = useState(15)
  const [days, setDays] = useState<number[]>([])
  const [intervals, setIntervals] = useState<number[]>([])
  const [limit, setLimit] = useState(10)
  const [newUnit, setNewUnit] = useState('')
  const [saveError, setSaveError] = useState<unknown>(null)

  useEffect(() => {
    Promise.all([api.overview(), api.units()])
      .then(([o, u]) => {
        setOverview(o)
        setUnits(u.units)
        if (o.plan) {
          setMinutes(o.plan.minutesPerSession)
          setDays(o.plan.daysPerWeek)
          setIntervals(o.plan.reviewIntervals)
          setLimit(o.plan.dailyReviewLimit)
        }
      })
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner label="Memuat rencana…" />
  if (error) return <ErrorMessage error={error} />
  if (!overview?.plan) {
    return (
      <>
        <div className="page-head">
          <h1>Rencana saya</h1>
        </div>
        <EmptyState title="Belum ada rencana" action={<Link to="/mulai" className="btn btn-primary">Susun rencana</Link>}>
          Buat rencana pertamamu untuk mulai melihat jadwal dan langkah harian.
        </EmptyState>
      </>
    )
  }

  const plan = overview.plan
  const toggleDay = (d: number) => setDays((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d].sort((a, b) => a - b)))
  const toggleInterval = (v: number) =>
    setIntervals((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v].sort((a, b) => a - b)))

  const save = async (extra: Record<string, unknown> = {}) => {
    setSaveError(null)
    if (!days.length) {
      setSaveError(new Error('Pilih minimal satu hari belajar.'))
      return
    }
    if (intervals.length > MAX_INTERVALS) {
      setSaveError(new Error(`Maksimal ${MAX_INTERVALS} jeda.`))
      return
    }
    setBusy(true)
    try {
      const o = await api.patchPlan({ minutesPerSession: minutes, daysPerWeek: days, reviewIntervals: intervals, dailyReviewLimit: limit, ...extra })
      setOverview(o)
      toast(extra.status ? (extra.status === 'paused' ? 'Rencana dijeda. Riwayat tetap tersimpan.' : 'Rencana diaktifkan kembali.') : 'Rencana diperbarui.')
    } catch (e) {
      setSaveError(e)
    } finally {
      setBusy(false)
    }
  }

  const addUnit = async () => {
    const label = newUnit.trim()
    if (!label) return
    try {
      const r = await api.createUnit(label)
      setUnits((u) => [...u, r.unit])
      setNewUnit('')
      toast('Bagian ditambahkan.')
    } catch (e) {
      setSaveError(e)
    }
  }

  const patchUnit = async (id: string, body: Record<string, unknown>) => {
    try {
      await api.patchUnit(id, body)
      const r = await api.units()
      setUnits(r.units)
    } catch (e) {
      setSaveError(e)
    }
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">RENCANA SAYA</p>
        <h1>Atur ritme yang wajar.</h1>
        <p className="muted" style={{ margin: 0 }}>
          {describeCadence(plan.daysPerWeek, plan.minutesPerSession)} · status: {plan.status === 'active' ? 'aktif' : 'dijeda'}
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="card">
          <h2 style={{ fontSize: '1.3rem' }}>Jadwal mingguan</h2>
          <ErrorMessage error={saveError} />
          <div className="field">
            <label htmlFor="plan-minutes">Durasi per sesi</label>
            <select id="plan-minutes" className="select" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
              {[5, 10, 15, 20, 30, 45, 60].map((m) => (
                <option key={m} value={m}>
                  {m} menit
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <span className="field-label" id="plan-days-label">
              Hari belajar
            </span>
            <div className="day-picker" role="group" aria-labelledby="plan-days-label">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                <button type="button" key={d} className="day-chip" aria-pressed={days.includes(d)} onClick={() => toggleDay(d)}>
                  {DAY_NAMES_ID[d]}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="plan-limit">Batas kartu murajaah per hari</label>
            <input id="plan-limit" type="number" className="input" min={1} max={50} value={limit} onChange={(e) => setLimit(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} />
            <span className="hint">Membatasi berapa kartu jatuh tempo yang ditampilkan agar tidak menumpuk.</span>
          </div>

          <div className="field">
            <span className="field-label">Jeda murajaah (hari) — eksperimental</span>
            <div className="chip-group" role="group" aria-label="Pilih jeda murajaah">
              {ALLOWED_INTERVALS.map((v) => (
                <button type="button" key={v} className="day-chip" aria-pressed={intervals.includes(v)} onClick={() => toggleInterval(v)}>
                  {v} hari
                </button>
              ))}
            </div>
            <span className="hint">
              Kartu baru dijadwalkan pada jeda pertama, lalu naik ke jeda berikutnya tiap kali kamu menyelesaikan tinjauan. Ini default produk
              yang transparan, bukan aturan belajar universal.
            </span>
          </div>

          <div className="row">
            <button className="btn btn-primary" onClick={() => void save()} disabled={busy}>
              {busy ? 'Menyimpan…' : 'Simpan perubahan'}
            </button>
            {plan.status === 'active' ? (
              <button className="btn btn-secondary" onClick={() => void save({ status: 'paused' })} disabled={busy}>
                Jeda rencana
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => void save({ status: 'active' })} disabled={busy}>
                Aktifkan kembali
              </button>
            )}
          </div>
          <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}>
            Saat rencana dijeda, sesi baru tidak dapat dicatat dan hari tidak dijadwalkan. Riwayat dan kartu murajaah tetap tersimpan dan tetap bisa
            ditinjau.
          </p>
        </section>

        <section className="card">
          <h2 style={{ fontSize: '1.3rem' }}>Bagian belajar</h2>
          <p className="small muted">
            Label ini milikmu untuk menamai bagian yang sedang dipelajari (mis. "Bagian pertama"). Jangan menuliskan teks ayat di sini — aplikasi
            tidak memverifikasi isi label.
          </p>
          {units.length === 0 ? (
            <p className="small muted">Belum ada bagian.</p>
          ) : (
            <ul className="list-reset">
              {units.map((u) => (
                <li className="list-row" key={u.id}>
                  <div>
                    <strong style={{ textDecoration: u.status === 'archived' ? 'line-through' : 'none' }}>{u.label}</strong>
                    <div className="small muted">{u.status === 'archived' ? 'Diarsipkan' : 'Aktif'}</div>
                  </div>
                  <div className="row">
                    <button className="btn btn-ghost btn-sm" onClick={() => void patchUnit(u.id, { status: u.status === 'active' ? 'archived' : 'active' })}>
                      {u.status === 'active' ? 'Arsipkan' : 'Aktifkan'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="field" style={{ marginTop: 14 }}>
            <label htmlFor="new-unit">Tambah bagian baru</label>
            <div className="row">
              <input id="new-unit" className="input grow" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} maxLength={80} placeholder="mis. Bagian pertama" />
              <button className="btn btn-secondary btn-sm" onClick={() => void addUnit()} disabled={!newUnit.trim()}>
                Tambah
              </button>
            </div>
          </div>
          <Notice tone="info">
            <span>
              Kartu murajaah dibuat otomatis satu per sesi belajar baru. Kamu dapat menjadwalkan ulang, menyelesaikan, atau mengarsipkannya di halaman{' '}
              <Link to="/app/murajaah">Murajaah</Link>.
            </span>
          </Notice>
        </section>
      </div>
    </>
  )
}
