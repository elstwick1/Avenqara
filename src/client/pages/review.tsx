import { useCallback, useEffect, useState } from 'react'
import { Link, useToast } from '../App'
import { api, type ReviewsResponse } from '../lib/api'
import { EmptyState, ErrorMessage, Notice, Spinner } from '../lib/ui'
import type { ReviewItem } from '../../shared/types'

export function ReviewPage() {
  const toast = useToast()
  const [data, setData] = useState<ReviewsResponse | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState('')
  const [notes, setNotes] = useState<Record<string, string>>({})

  const load = useCallback(async () => {
    try {
      const r = await api.reviews()
      setData(r)
      setError(null)
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  if (loading) return <Spinner label="Memuat murajaah…" />
  if (error) return <ErrorMessage error={error} />
  if (!data) return null

  const complete = async (r: ReviewItem) => {
    setBusyId(r.id)
    try {
      const res = await api.completeReview(r.id, notes[r.id] || '')
      toast(`Tinjauan selesai. Berikutnya dijadwalkan ${res.nextDueDate} (+${res.nextIntervalDays} hari).`)
      await load()
    } catch (e) {
      toast('Gagal menyimpan. Coba lagi.')
    } finally {
      setBusyId('')
    }
  }

  const reschedule = async (r: ReviewItem, days: 1 | 2 | 3 | 7) => {
    setBusyId(r.id)
    try {
      await api.rescheduleReview(r.id, days)
      toast(`Dijadwalkan ulang ke ${days} hari lagi.`)
      await load()
    } catch (e) {
      toast('Gagal menjadwalkan ulang.')
    } finally {
      setBusyId('')
    }
  }

  const archive = async (r: ReviewItem) => {
    setBusyId(r.id)
    try {
      await api.archiveReview(r.id)
      toast('Kartu diarsipkan.')
      await load()
    } catch {
      toast('Gagal mengarsipkan.')
    } finally {
      setBusyId('')
    }
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">MURAJAAH · {data.today}</p>
        <h1>Tinjau yang jatuh tempo.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Jeda bawaan: {data.intervals.join(' → ')} hari. Setiap kali selesai, kartu naik ke jeda berikutnya. Ini default produk eksperimental, bukan
          jaminan retensi.
        </p>
      </div>

      {data.dueTotal > data.due.length && (
        <Notice tone="info">
          <span>
            Menampilkan {data.due.length} dari {data.dueTotal} kartu jatuh tempo (dibatasi oleh pengaturan harian). Selesaikan beberapa, lalu kembali lagi.
          </span>
        </Notice>
      )}

      <section style={{ marginTop: 16 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Jatuh tempo ({data.dueTotal})</h2>
        {data.due.length === 0 ? (
          <EmptyState title="Tidak ada yang jatuh tempo">Kartu baru dibuat otomatis setelah kamu mencatat sesi belajar baru.</EmptyState>
        ) : (
          <div className="stack">
            {data.due.map((r) => (
              <article className="card" key={r.id}>
                <div className="spread">
                  <div>
                    <h3 style={{ marginBottom: 4 }}>{r.title}</h3>
                    <div className="small muted">
                      Jatuh tempo {r.dueDate} · interval {r.intervalDays} hari · level {r.level} · selesai {r.completedCount}×
                      {r.reschedules > 0 ? ` · dijadwalkan ulang ${r.reschedules}×` : ''}
                    </div>
                  </div>
                  <div className="row">
                    <button className="btn btn-primary btn-sm" onClick={() => void complete(r)} disabled={busyId === r.id}>
                      Tandai selesai
                    </button>
                  </div>
                </div>
                <div className="field" style={{ marginTop: 10, marginBottom: 8 }}>
                  <label htmlFor={`note-${r.id}`} className="small">
                    Catatan tinjauan (opsional)
                  </label>
                  <input
                    id={`note-${r.id}`}
                    className="input"
                    maxLength={280}
                    value={notes[r.id] || ''}
                    onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))}
                    placeholder="mis. lancar, perlu diulang bagian akhir"
                  />
                </div>
                <div className="row">
                  <span className="small muted">Tunda:</span>
                  {[1, 2, 3, 7].map((d) => (
                    <button key={d} className="btn btn-secondary btn-sm" onClick={() => void reschedule(r, d as 1 | 2 | 3 | 7)} disabled={busyId === r.id}>
                      +{d} hari
                    </button>
                  ))}
                  <button className="btn btn-ghost btn-sm" onClick={() => void archive(r)} disabled={busyId === r.id}>
                    Arsipkan
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section style={{ marginTop: 28 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Terjadwal berikutnya</h2>
        {data.upcoming.length === 0 ? (
          <p className="small muted">Belum ada tinjauan berikutnya.</p>
        ) : (
          <ul className="list-reset card">
            {data.upcoming.map((r) => (
              <li className="list-row" key={r.id}>
                <div>
                  <strong>{r.title}</strong>
                  <div className="small muted">
                    {r.dueDate} · interval {r.intervalDays} hari · level {r.level}
                  </div>
                </div>
                <span className="badge">{r.intervalDays} hari</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="small muted" style={{ marginTop: 16 }}>
        Kartu murajaah tidak memuat teks ayat — judulnya berasal dari label bagian yang kamu tulis sendiri. Tinjauan ini melatih pengambilan kembali
        dari ingatan; ketepatan bacaan tetap perlu diperiksa bersama guru atau pendamping. <Link to="/app/latihan">Catat sesi murajaah mandiri</Link>.
      </p>
    </>
  )
}
