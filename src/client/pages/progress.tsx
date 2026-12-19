import { useEffect, useState } from 'react'
import { Link } from '../App'
import { api, type ProgressResponse, type SessionsResponse } from '../lib/api'
import { EmptyState, ErrorMessage, Notice, Spinner, Stat } from '../lib/ui'
import { DAY_SHORT_ID } from '../../shared/domain'

export function ProgressPage() {
  const [progress, setProgress] = useState<ProgressResponse | null>(null)
  const [sessions, setSessions] = useState<SessionsResponse['sessions']>([])
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.progress(), api.sessions(30)])
      .then(([p, s]) => {
        setProgress(p)
        setSessions(s.sessions)
      })
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner label="Memuat progres…" />
  if (error) return <ErrorMessage error={error} />
  if (!progress) return null
  const { stats } = progress
  const max = Math.max(1, ...stats.weekly.map((w) => w.sessions))

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">PROGRES · {progress.today}</p>
        <h1>Catatan kebiasaan belajarmu.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Angka di sini menunjukkan <strong>aktivitas</strong> — jumlah sesi dan hari aktif — bukan bukti hafalan, ketepatan bacaan, atau penilaian
          kualitas.
        </p>
      </div>

      <div className="stat-grid">
        <Stat value={stats.totalSessions} label="Total sesi tercatat" />
        <Stat value={stats.sessionsThisWeek} label="Sesi pekan ini" />
        <Stat value={stats.activeDaysLast28.length} label="Hari aktif (28 hari terakhir)" />
        <Stat value={stats.reviewsCompleted} label="Tinjauan selesai" />
        <Stat value={stats.reviewsScheduled} label="Kartu murajaah terjadwal" />
        <Stat value={stats.reviewsDue} label="Jatuh tempo hari ini" />
      </div>

      <section className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Aktivitas 8 pekan terakhir</h2>
        {stats.totalSessions === 0 ? (
          <p className="small muted" style={{ margin: 0 }}>
            Belum ada sesi. Grafik akan terisi setelah kamu mencatat sesi pertamamu.
          </p>
        ) : (
          <div className="bar-chart" role="img" aria-label={`Grafik sesi per pekan selama 8 pekan terakhir, tertinggi ${max} sesi`}>
            {stats.weekly.map((w) => (
              <div className="bar-col" key={w.weekStart}>
                <span className="small muted">{w.sessions}</span>
                <div className="bar" style={{ height: `${Math.round((w.sessions / max) * 100)}%` }} title={`${w.sessions} sesi pada pekan ${w.weekStart}`} />
                <span className="bar-label">{w.weekStart.slice(5)}</span>
              </div>
            ))}
          </div>
        )}
        <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}>
          Satu batang = satu pekan (mulai Senin, tanggal dalam format UTC).
        </p>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Riwayat sesi terakhir</h2>
        {sessions.length === 0 ? (
          <EmptyState title="Belum ada sesi tercatat" action={<Link to="/app/latihan" className="btn btn-primary btn-sm">Mulai sesi pertama</Link>}>
            Setiap sesi yang kamu tandai selesai akan muncul di sini.
          </EmptyState>
        ) : (
          <ul className="list-reset card">
            {sessions.map((s) => (
              <li className="list-row" key={s.id}>
                <div>
                  <strong>{s.title}</strong>
                  <div className="small muted">
                    {s.localDate} · {s.kind === 'new' ? 'Sesi baru' : 'Murajaah'} · {s.durationMinutes} menit
                  </div>
                  {s.note && <div className="small" style={{ marginTop: 4 }}>“{s.note}”</div>}
                </div>
                <span className="badge">{s.kind === 'new' ? 'Baru' : 'Tinjau'}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card-soft" style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 8 }}>Cara membaca angka ini</h3>
        <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
          <li>Hari aktif adalah tanggal (UTC) saat ada minimal satu sesi tercatat.</li>
          <li>Jeda hari tidak mengurangi angka dan tidak menghapus riwayat.</li>
          <li>Menyelesaikan sesi tidak berarti bacaan telah benar — itu memerlukan penilaian guru/pendamping.</li>
        </ul>
      </section>

      <div className="row" style={{ marginTop: 18 }}>
        <Link to="/app" className="btn btn-ghost btn-sm">
          ← Kembali ke ringkasan
        </Link>
        <Link to="/app/murajaah" className="btn btn-secondary btn-sm">
          Buka murajaah
        </Link>
      </div>

      {stats.activeDaysLast28.length > 0 && (
        <section style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: '1.25rem' }}>28 hari terakhir</h2>
          <div className="row" style={{ gap: 4 }}>
            {Array.from({ length: 28 }).map((_, i) => {
              const d = new Date(`${progress.today}T00:00:00.000Z`)
              d.setUTCDate(d.getUTCDate() - (27 - i))
              const dateStr = d.toISOString().slice(0, 10)
              const active = stats.activeDaysLast28.includes(dateStr)
              return (
                <span
                  key={dateStr}
                  title={`${dateStr}${active ? ' — ada sesi' : ' — tidak ada sesi'}`}
                  aria-label={`${dateStr}${active ? ' ada sesi' : ' tidak ada sesi'}`}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    background: active ? 'var(--forest)' : 'var(--paper-2)',
                    border: '1px solid var(--line)',
                    display: 'inline-block',
                  }}
                />
              )
            })}
          </div>
          <p className="small muted" style={{ marginTop: 8 }}>
            Hari aktif ditandai hijau. Tidak ada hukuman untuk hari kosong.
          </p>
        </section>
      )}
    </>
  )
}
