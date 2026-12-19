import { useCallback, useEffect, useState } from 'react'
import { Link, useSession, useToast } from '../App'
import { api, type OverviewResponse } from '../lib/api'
import { EmptyState, ErrorMessage, Notice, Spinner, Stat } from '../lib/ui'
import { DAY_SHORT_ID, describeCadence, lapseMessage, toDateString } from '../../shared/domain'

export function useOverview() {
  const [overview, setOverview] = useState<OverviewResponse | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)
  const refresh = useCallback(async () => {
    try {
      const o = await api.overview()
      setOverview(o)
      setError(null)
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }, [])
  useEffect(() => {
    void refresh()
  }, [refresh])
  return { overview, setOverview, error, loading, refresh }
}

export function DashboardPage() {
  const { me } = useSession()
  const { overview, loading, error, refresh } = useOverview()

  if (loading) return <Spinner label="Memuat ringkasan…" />
  if (error) return <ErrorMessage error={error} />
  if (!overview) return null

  if (!overview.profile || !overview.plan) {
    return (
      <>
        <div className="page-head">
          <p className="eyebrow">RINGKASAN HARI INI</p>
          <h1>
            Selamat datang{me?.user?.displayName ? `, ${me.user.displayName}` : ''}.
          </h1>
        </div>
        <EmptyState
          title="Belum ada rencana"
          action={
            <Link to="/mulai" className="btn btn-primary">
              Susun rencana pertamamu
            </Link>
          }
        >
          Isi orientasi singkat (dua menit) untuk mendapatkan rencana mingguan yang bisa kamu ubah kapan pun. Tidak ada biaya dan tidak ada
          data sensitif yang diminta.
        </EmptyState>
      </>
    )
  }

  const { plan, today, todayTask, isPlannedDay, dueReviews, dueReviewsTotal, upcomingReviews, stats } = overview
  const lastSession = stats.lastSessionDate
  const daysSince = lastSession ? Math.round((Date.parse(today) - Date.parse(lastSession)) / 86_400_000) : null

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">RINGKASAN · {today}</p>
        <h1>
          Satu langkah untuk hari ini{me?.user?.displayName ? `, ${me.user.displayName}` : ''}.
        </h1>
        <p className="muted" style={{ margin: 0 }}>
          {lapseMessage(daysSince)}
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="card">
          <div className="card-title">
            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>Langkah hari ini</h2>
            <span className="badge badge-forest">{plan.status === 'paused' ? 'Rencana dijeda' : 'Rencana aktif'}</span>
          </div>
          {plan.status === 'paused' ? (
            <p className="small muted">
              Rencana sedang dijeda. Riwayatmu tetap aman — lanjutkan kapan pun di <Link to="/app/rencana">Rencana saya</Link>.
            </p>
          ) : todayTask ? (
            <div>
              <p style={{ marginBottom: 6 }}>
                <strong>{todayTask.title}</strong>
              </p>
              <p className="small muted">
                {todayTask.durationMinutes} menit · status: {todayTask.status === 'completed' ? 'selesai' : 'belum dikerjakan'}
              </p>
              {todayTask.status === 'completed' ? (
                <Notice tone="success">Sesi hari ini sudah tercatat. Istirahat atau tinjau kartu murajaah.</Notice>
              ) : (
                <Link to="/app/latihan" className="btn btn-primary">
                  Mulai sesi hari ini
                </Link>
              )}
            </div>
          ) : isPlannedDay ? (
            <p className="small muted">Hari ini termasuk hari rencanamu. Buka sesi latihan untuk mulai.</p>
          ) : (
            <div>
              <p style={{ margin: 0 }}>Hari ini bukan hari belajar dalam rencanamu.</p>
              <p className="small muted" style={{ marginTop: 6 }}>
                Kamu tetap bisa berlatih kapan saja di <Link to="/app/latihan">Sesi latihan</Link>, atau ubah hari di{' '}
                <Link to="/app/rencana">Rencana saya</Link>.
              </p>
            </div>
          )}
        </section>

        <section className="card">
          <div className="card-title">
            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>Murajaah</h2>
            {dueReviewsTotal > 0 && <span className="badge badge-brass">{dueReviewsTotal} jatuh tempo</span>}
          </div>
          {dueReviewsTotal === 0 ? (
            <p className="small muted" style={{ margin: 0 }}>
              Tidak ada kartu yang jatuh tempo hari ini.
              {upcomingReviews[0] ? ` Berikutnya: ${upcomingReviews[0].title} (${upcomingReviews[0].dueDate}).` : ' Kartu akan muncul otomatis setelah kamu mencatat sesi baru.'}
            </p>
          ) : (
            <>
              <ul className="list-reset" style={{ marginBottom: 12 }}>
                {dueReviews.slice(0, 3).map((r) => (
                  <li className="list-row" key={r.id}>
                    <div>
                      <strong>{r.title}</strong>
                      <div className="small muted">Jatuh tempo {r.dueDate}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/app/murajaah" className="btn btn-secondary btn-sm">
                Buka murajaah
              </Link>
            </>
          )}
        </section>
      </div>

      <div className="stat-grid" style={{ marginTop: 20 }}>
        <Stat value={stats.sessionsThisWeek} label="Sesi pekan ini" />
        <Stat value={stats.totalSessions} label="Total sesi tercatat" />
        <Stat value={stats.reviewsCompleted} label="Tinjauan selesai" />
        <Stat value={stats.activeDaysLast28.length} label="Hari aktif (28 hari)" />
      </div>

      <section className="card-soft" style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 6 }}>Ritme rencanamu</h3>
        <p className="small muted" style={{ marginBottom: 10 }}>
          {describeCadence(plan.daysPerWeek, plan.minutesPerSession)}
        </p>
        <div className="row">
          {[1, 2, 3, 4, 5, 6, 0].map((d) => (
            <span key={d} className={`badge ${plan.daysPerWeek.includes(d) ? 'badge-forest' : ''}`}>
              {DAY_SHORT_ID[d]}
            </span>
          ))}
          <Link to="/app/rencana" className="btn btn-ghost btn-sm">
            Ubah rencana
          </Link>
        </div>
        <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}>
          Progres di sini mencatat <em>kebiasaan</em> (jumlah sesi dan hari aktif) — bukan bukti hafalan atau ketepatan bacaan.
        </p>
      </section>

      <p className="small muted" style={{ marginTop: 16 }}>
        Tanggal hari ini dihitung dalam UTC ({toDateString(new Date())}).
      </p>
      <button className="btn btn-ghost btn-sm" onClick={() => void refresh()}>
        Muat ulang ringkasan
      </button>
    </>
  )
}
