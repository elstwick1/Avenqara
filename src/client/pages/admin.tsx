import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useRouter, useToast } from '../App'
import { api, type AdminContentDetailResponse, type AdminUsersResponse } from '../lib/api'
import { Badge, EmptyState, ErrorMessage, Notice, Spinner, Stat } from '../lib/ui'
import type { AdminOverview, AuditEvent, ContentAssetAdmin, ContentReport } from '../../shared/types'
import { reviewLabel } from './public'

const STATUS_OPTIONS: { v: string; label: string }[] = [
  { v: 'draft', label: 'Draf' },
  { v: 'in_review', label: 'Dalam tinjauan' },
  { v: 'approved', label: 'Disetujui' },
  { v: 'published', label: 'Terbit' },
  { v: 'archived', label: 'Diarsipkan' },
]
const REVIEW_OPTIONS: { v: string; label: string }[] = [
  { v: 'pending_review', label: 'Menunggu tinjauan' },
  { v: 'pending_source_verification', label: 'Menunggu verifikasi sumber' },
  { v: 'editorial_reviewed', label: 'Tinjauan editorial internal' },
  { v: 'educator_reviewed', label: 'Telah ditinjau edukator' },
]
const KIND_OPTIONS: { v: string; label: string }[] = [
  { v: 'guide', label: 'Panduan' },
  { v: 'lesson', label: 'Pelajaran' },
  { v: 'placeholder', label: 'Placeholder' },
]

function statusBadge(status: string) {
  if (status === 'published') return <Badge tone="success">Terbit</Badge>
  if (status === 'in_review') return <Badge tone="brass">Dalam tinjauan</Badge>
  if (status === 'archived') return <Badge>Diarsipkan</Badge>
  if (status === 'approved') return <Badge tone="forest">Disetujui</Badge>
  return <Badge>Draf</Badge>
}

// ============================================================
export function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverview | null>(null)
  const [error, setError] = useState<unknown>(null)
  useEffect(() => {
    api.adminOverview().then(setData).catch(setError)
  }, [])
  if (error) return <ErrorMessage error={error} />
  if (!data) return <Spinner label="Memuat ringkasan admin…" />
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">PANEL ADMIN</p>
        <h1>Ringkasan operasional.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Ringkasan agregat — tanpa menampilkan isi catatan pribadi peserta.
        </p>
      </div>
      <div className="stat-grid">
        <Stat value={data.users.total} label="Total pengguna" />
        <Stat value={data.users.learners} label="Peserta" />
        <Stat value={data.users.admins} label="Admin" />
        <Stat value={data.users.demo} label="Akun tamu" />
        <Stat value={data.content.published} label="Materi terbit" />
        <Stat value={data.reportsOpen} label="Laporan terbuka" />
        <Stat value={data.sessionsLast7Days} label="Sesi 7 hari terakhir" />
        <Stat value={data.usersLast7Days} label="Pengguna baru 7 hari" />
      </div>

      <section className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: '1.2rem' }}>Status konten</h2>
        <div className="row">
          {STATUS_OPTIONS.map((s) => (
            <span key={s.v} className="badge">
              {s.label}: {data.content[s.v as keyof typeof data.content] ?? 0}
            </span>
          ))}
        </div>
        <div className="row" style={{ marginTop: 14 }}>
          <Link to="/admin/konten" className="btn btn-primary btn-sm">
            Kelola kurikulum & materi
          </Link>
          <Link to="/admin/laporan" className="btn btn-secondary btn-sm">
            Laporan koreksi ({data.reportsOpen})
          </Link>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: '1.2rem' }}>Aktivitas terbaru</h2>
        <AuditList events={data.recentAudit} />
      </section>
    </>
  )
}

function AuditList({ events }: { events: AuditEvent[] }) {
  if (!events.length) return <p className="small muted">Belum ada aktivitas tercatat.</p>
  return (
    <div className="table-wrap card">
      <table className="table">
        <thead>
          <tr>
            <th>Waktu</th>
            <th>Tindakan</th>
            <th>Objek</th>
            <th>Detail</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.id}>
              <td className="small muted">{e.createdAt.replace('T', ' ').slice(0, 16)}</td>
              <td>
                <code className="small">{e.action}</code>
              </td>
              <td className="small">
                {e.entityType} {e.entityId ? `· ${e.entityId.slice(0, 18)}` : ''}
              </td>
              <td className="small muted">{Object.keys(e.detail).length ? JSON.stringify(e.detail) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ============================================================
export function AdminContentPage() {
  const [assets, setAssets] = useState<ContentAssetAdmin[] | null>(null)
  const [error, setError] = useState<unknown>(null)
  const { navigate } = useRouter()
  const [showCreate, setShowCreate] = useState(false)
  const [slug, setSlug] = useState('')
  const [title, setTitle] = useState('')
  const [kind, setKind] = useState('guide')
  const [stage, setStage] = useState('Fondasi')
  const [createError, setCreateError] = useState<unknown>(null)
  const [creating, setCreating] = useState(false)

  const load = useCallback(() => {
    api.adminContent().then((r) => setAssets(r.assets)).catch(setError)
  }, [])
  useEffect(() => {
    load()
  }, [load])

  const create = async (e: FormEvent) => {
    e.preventDefault()
    setCreateError(null)
    setCreating(true)
    try {
      const r = await api.adminCreateAsset({ slug: slug.trim(), title: title.trim(), kind, stage: stage.trim(), summary: '', body: [], sourceNote: '', license: '' })
      navigate(`/admin/konten/${r.asset.id}`)
    } catch (err) {
      setCreateError(err)
    } finally {
      setCreating(false)
    }
  }

  if (error) return <ErrorMessage error={error} />
  if (!assets) return <Spinner label="Memuat daftar materi…" />

  return (
    <>
      <div className="page-head spread">
        <div>
          <p className="eyebrow">KURIKULUM & MATERI</p>
          <h1>Kelola konten.</h1>
          <p className="muted" style={{ margin: 0 }}>
            Setiap perubahan menaikkan versi dan tercatat di jejak audit. Publikasi diblokir sampai sumber, lisensi, peninjau, dan tanggal terisi.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowCreate((v) => !v)}>
          {showCreate ? 'Tutup' : 'Materi baru'}
        </button>
      </div>

      {showCreate && (
        <form className="card" onSubmit={create} style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: '1.2rem' }}>Buat materi baru (status draf)</h2>
          <ErrorMessage error={createError} />
          <div className="grid-2">
            <div className="field">
              <label htmlFor="nc-slug">Slug</label>
              <input id="nc-slug" className="input" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="mis. panduan-ritme-liburan" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" />
              <span className="hint">Huruf kecil, angka, dan tanda hubung.</span>
            </div>
            <div className="field">
              <label htmlFor="nc-title">Judul</label>
              <input id="nc-title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={3} maxLength={160} />
            </div>
            <div className="field">
              <label htmlFor="nc-kind">Jenis</label>
              <select id="nc-kind" className="select" value={kind} onChange={(e) => setKind(e.target.value)}>
                {KIND_OPTIONS.map((k) => (
                  <option key={k.v} value={k.v}>
                    {k.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="nc-stage">Tahap</label>
              <input id="nc-stage" className="input" value={stage} onChange={(e) => setStage(e.target.value)} maxLength={80} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm" disabled={creating}>
            {creating ? 'Membuat…' : 'Buat draf'}
          </button>
          <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>
            Materi dengan jenis <strong>placeholder</strong> tidak dapat dipublikasikan. Materi yang memerlukan tinjauan edukator wajib berstatus
            "Telah ditinjau edukator" sebelum terbit.
          </p>
        </form>
      )}

      <div className="table-wrap card">
        <table className="table">
          <thead>
            <tr>
              <th>Judul</th>
              <th>Jenis</th>
              <th>Status</th>
              <th>Tinjauan</th>
              <th>Versi</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {assets.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong>{a.title}</strong>
                  <div className="small muted">
                    {a.slug} · {a.stage}
                  </div>
                </td>
                <td className="small">{a.kind}</td>
                <td>{statusBadge(a.status)}</td>
                <td className="small">
                  {reviewLabel(a.reviewStatus)}
                  {a.requiresEducatorReview && <div className="muted">perlu edukator</div>}
                </td>
                <td className="small">v{a.version}</td>
                <td>
                  <Link to={`/admin/konten/${a.id}`} className="btn btn-secondary btn-sm">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {assets.length === 0 && <EmptyState title="Belum ada materi" />}
    </>
  )
}

// ============================================================
export function AdminContentEditPage({ id }: { id: string }) {
  const toast = useToast()
  const [data, setData] = useState<AdminContentDetailResponse | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [saveError, setSaveError] = useState<unknown>(null)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState<Record<string, string | boolean | number>>({})
  const [bodyText, setBodyText] = useState('')
  const [changeNote, setChangeNote] = useState('')
  const [reason, setReason] = useState('')

  const load = useCallback(() => {
    api
      .adminAsset(id)
      .then((r) => {
        setData(r)
        const a = r.asset
        setForm({
          title: a.title,
          summary: a.summary,
          stage: a.stage,
          kind: a.kind,
          orderIndex: a.orderIndex,
          sourceNote: a.sourceNote,
          license: a.license,
          reviewer: a.reviewer,
          reviewedAt: a.reviewedAt ?? '',
          reviewStatus: a.reviewStatus,
          requiresEducatorReview: a.requiresEducatorReview,
          status: a.status,
        })
        setBodyText(a.body.join('\n\n'))
        setError(null)
      })
      .catch(setError)
  }, [id])
  useEffect(() => {
    load()
  }, [load])

  if (error) return <ErrorMessage error={error} />
  if (!data) return <Spinner label="Memuat materi…" />

  const asset = data.asset
  const set = (k: string, v: string | boolean | number) => setForm((f) => ({ ...f, [k]: v }))

  const save = async (patch: Record<string, unknown>) => {
    setSaveError(null)
    setReason('')
    setBusy(true)
    try {
      await api.adminPatchAsset(id, patch)
      toast('Perubahan tersimpan (versi baru dibuat).')
      setChangeNote('')
      load()
    } catch (e) {
      setSaveError(e)
      setReason('')
    } finally {
      setBusy(false)
    }
  }

  const saveAll = () =>
    save({
      title: String(form.title),
      summary: String(form.summary),
      stage: String(form.stage),
      kind: String(form.kind),
      orderIndex: Number(form.orderIndex),
      sourceNote: String(form.sourceNote),
      license: String(form.license),
      reviewer: String(form.reviewer),
      reviewedAt: String(form.reviewedAt) || null,
      reviewStatus: String(form.reviewStatus),
      requiresEducatorReview: Boolean(form.requiresEducatorReview),
      body: bodyText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      changeNote,
    })

  const publish = () =>
    save({
      status: 'published',
      reviewer: String(form.reviewer),
      reviewedAt: String(form.reviewedAt) || null,
      sourceNote: String(form.sourceNote),
      license: String(form.license),
      reviewStatus: String(form.reviewStatus),
      requiresEducatorReview: Boolean(form.requiresEducatorReview),
      changeNote: changeNote || 'Publikasi',
    })

  const setStatus = (status: string) =>
    save({
      status,
      reviewer: String(form.reviewer),
      reviewedAt: String(form.reviewedAt) || null,
      reviewStatus: String(form.reviewStatus),
      requiresEducatorReview: Boolean(form.requiresEducatorReview),
      changeNote: changeNote || `Status → ${status}`,
    })

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">
          <Link to="/admin/konten">Kurikulum & materi</Link> · {asset.slug}
        </p>
        <h1>{asset.title}</h1>
        <div className="row">
          {statusBadge(asset.status)}
          <Badge tone="forest">Versi {asset.version}</Badge>
          <Badge tone={asset.requiresEducatorReview ? 'brass' : undefined}>{asset.requiresEducatorReview ? 'Perlu tinjauan edukator' : 'Bukan materi keagamaan'}</Badge>
        </div>
      </div>

      <ErrorMessage error={saveError} />
      {reason && (
        <Notice tone="danger">
          <span>{reason}</span>
        </Notice>
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="card">
          <h2 style={{ fontSize: '1.2rem' }}>Isi materi</h2>
          <div className="field">
            <label htmlFor="ed-title">Judul</label>
            <input id="ed-title" className="input" value={String(form.title)} onChange={(e) => set('title', e.target.value)} maxLength={160} />
          </div>
          <div className="field">
            <label htmlFor="ed-summary">Ringkasan</label>
            <textarea id="ed-summary" className="textarea" value={String(form.summary)} onChange={(e) => set('summary', e.target.value)} maxLength={400} />
          </div>
          <div className="field">
            <label htmlFor="ed-body">Isi (pisahkan paragraf dengan baris kosong)</label>
            <textarea id="ed-body" className="textarea" style={{ minHeight: 220 }} value={bodyText} onChange={(e) => setBodyText(e.target.value)} />
            <span className="hint">Tulis hanya panduan keterampilan belajar umum. Teks ayat, terjemahan, tajwid, atau fatwa tidak boleh dimasukkan di sini tanpa verifikasi.</span>
          </div>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="ed-kind">Jenis</label>
              <select id="ed-kind" className="select" value={String(form.kind)} onChange={(e) => set('kind', e.target.value)}>
                {KIND_OPTIONS.map((k) => (
                  <option key={k.v} value={k.v}>
                    {k.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="ed-stage">Tahap</label>
              <input id="ed-stage" className="input" value={String(form.stage)} onChange={(e) => set('stage', e.target.value)} maxLength={80} />
            </div>
            <div className="field">
              <label htmlFor="ed-order">Urutan</label>
              <input id="ed-order" type="number" className="input" value={Number(form.orderIndex)} onChange={(e) => set('orderIndex', Number(e.target.value) || 0)} min={0} max={9999} />
            </div>
            <div className="field">
              <label htmlFor="ed-note">Catatan perubahan (opsional)</label>
              <input id="ed-note" className="input" value={changeNote} onChange={(e) => setChangeNote(e.target.value)} maxLength={300} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => void saveAll()} disabled={busy}>
            {busy ? 'Menyimpan…' : 'Simpan perubahan'}
          </button>
        </section>

        <div className="stack">
          <section className="card">
            <h2 style={{ fontSize: '1.2rem' }}>Provenance & tinjauan</h2>
            <div className="field">
              <label htmlFor="ed-source">Catatan sumber</label>
              <input id="ed-source" className="input" value={String(form.sourceNote)} onChange={(e) => set('sourceNote', e.target.value)} maxLength={400} />
            </div>
            <div className="field">
              <label htmlFor="ed-license">Lisensi</label>
              <input id="ed-license" className="input" value={String(form.license)} onChange={(e) => set('license', e.target.value)} maxLength={200} />
            </div>
            <div className="field">
              <label htmlFor="ed-reviewer">Peninjau</label>
              <input id="ed-reviewer" className="input" value={String(form.reviewer)} onChange={(e) => set('reviewer', e.target.value)} maxLength={120} placeholder="Nama peninjau yang bertanggung jawab" />
            </div>
            <div className="field">
              <label htmlFor="ed-reviewed">Tanggal tinjauan</label>
              <input id="ed-reviewed" type="date" className="input" value={String(form.reviewedAt)} onChange={(e) => set('reviewedAt', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="ed-review-status">Status tinjauan</label>
              <select id="ed-review-status" className="select" value={String(form.reviewStatus)} onChange={(e) => set('reviewStatus', e.target.value)}>
                {REVIEW_OPTIONS.map((r) => (
                  <option key={r.v} value={r.v}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="checkbox-row">
              <input id="ed-req" type="checkbox" checked={Boolean(form.requiresEducatorReview)} onChange={(e) => set('requiresEducatorReview', e.target.checked)} />
              <label htmlFor="ed-req">Materi ini memerlukan tinjauan edukator kompeten sebelum terbit</label>
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>
              Status "Terbit" hanya dapat dipilih bila sumber, lisensi, peninjau, dan tanggal tinjauan terisi, dan bila materi memerlukan edukator
              review maka statusnya harus "Telah ditinjau edukator". Placeholder selalu ditolak.
            </p>
            <div className="row" style={{ marginTop: 12 }}>
              <select className="select" aria-label="Ubah status" defaultValue="" onChange={(e) => { if (e.target.value) void setStatus(e.target.value) }} disabled={busy}>
                <option value="">Ubah status…</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.v} value={s.v}>
                    {s.label}
                  </option>
                ))}
              </select>
              <button className="btn btn-primary btn-sm" onClick={() => void publish()} disabled={busy}>
                Terbitkan
              </button>
            </div>
          </section>

          <section className="card">
            <h2 style={{ fontSize: '1.2rem' }}>Riwayat versi</h2>
            {data.revisions.length === 0 ? (
              <p className="small muted">Belum ada riwayat.</p>
            ) : (
              <ul className="list-reset">
                {data.revisions.map((r) => (
                  <li className="list-row" key={r.version}>
                    <div>
                      <strong>v{r.version}</strong>
                      <div className="small muted">
                        {r.createdAt.replace('T', ' ').slice(0, 16)} · {r.changeNote || '—'}
                      </div>
                    </div>
                    <Badge>{r.changedBy ? 'admin' : 'sistem'}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  )
}

// ============================================================
export function AdminReportsPage() {
  const toast = useToast()
  const [reports, setReports] = useState<ContentReport[] | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [busyId, setBusyId] = useState('')
  const [notes, setNotes] = useState<Record<string, string>>({})

  const load = useCallback(() => {
    api.adminReports().then((r) => setReports(r.reports)).catch(setError)
  }, [])
  useEffect(() => {
    load()
  }, [load])

  const update = async (id: string, status: string) => {
    setBusyId(id)
    try {
      await api.adminPatchReport(id, { status, resolutionNote: notes[id] || '' })
      toast(`Laporan ditandai ${status}.`)
      load()
    } catch {
      toast('Gagal memperbarui laporan.')
    } finally {
      setBusyId('')
    }
  }

  if (error) return <ErrorMessage error={error} />
  if (!reports) return <Spinner label="Memuat laporan…" />

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">LAPORAN KOREKSI KONTEN</p>
        <h1>Tinjau laporan pengguna.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Setiap perubahan status laporan tercatat di jejak audit. Jangan menyalin data pribadi pelapor ke catatan resolusi.
        </p>
      </div>
      {reports.length === 0 ? (
        <EmptyState title="Belum ada laporan">Laporan dari halaman materi akan muncul di sini.</EmptyState>
      ) : (
        <div className="stack">
          {reports.map((r) => (
            <article className="card" key={r.id}>
              <div className="spread">
                <div>
                  <div className="row" style={{ marginBottom: 6 }}>
                    <Badge tone={r.status === 'open' ? 'brass' : r.status === 'resolved' ? 'success' : r.status === 'dismissed' ? undefined : 'forest'}>{r.status}</Badge>
                    <Badge>{r.category}</Badge>
                    {r.assetTitle && <span className="small muted">Materi: {r.assetTitle}</span>}
                  </div>
                  <p style={{ margin: '0 0 4px' }}>{r.message}</p>
                  <div className="small muted">
                    {r.createdAt.replace('T', ' ').slice(0, 16)}
                    {r.resolvedAt ? ` · selesai ${r.resolvedAt.slice(0, 10)}` : ''}
                  </div>
                  {r.resolutionNote && <div className="small" style={{ marginTop: 6 }}>Catatan: {r.resolutionNote}</div>}
                </div>
              </div>
              {(r.status === 'open' || r.status === 'in_review') && (
                <div style={{ marginTop: 12 }}>
                  <div className="field" style={{ marginBottom: 8 }}>
                    <label htmlFor={`res-${r.id}`} className="small">
                      Catatan resolusi
                    </label>
                    <input id={`res-${r.id}`} className="input" value={notes[r.id] || ''} onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))} maxLength={500} />
                  </div>
                  <div className="row">
                    {r.status === 'open' && (
                      <button className="btn btn-secondary btn-sm" onClick={() => void update(r.id, 'in_review')} disabled={busyId === r.id}>
                        Tandai ditinjau
                      </button>
                    )}
                    <button className="btn btn-primary btn-sm" onClick={() => void update(r.id, 'resolved')} disabled={busyId === r.id}>
                      Selesaikan
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => void update(r.id, 'dismissed')} disabled={busyId === r.id}>
                      Tolak
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  )
}

// ============================================================
export function AdminUsersPage() {
  const toast = useToast()
  const [users, setUsers] = useState<AdminUsersResponse['users'] | null>(null)
  const [q, setQ] = useState('')
  const [error, setError] = useState<unknown>(null)
  const [busyId, setBusyId] = useState('')

  const load = useCallback((query: string) => {
    api.adminUsers(query || undefined).then((r) => setUsers(r.users)).catch(setError)
  }, [])
  useEffect(() => {
    load('')
  }, [load])

  const patch = async (id: string, body: { role?: string; status?: string }) => {
    setBusyId(id)
    try {
      await api.adminPatchUser(id, body)
      toast('Akses pengguna diperbarui.')
      load(q)
    } catch (e) {
      toast('Gagal memperbarui pengguna.')
    } finally {
      setBusyId('')
    }
  }

  if (error) return <ErrorMessage error={error} />
  if (!users) return <Spinner label="Memuat pengguna…" />

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">PENGGUNA & PERAN</p>
        <h1>Akses pengguna.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Peran dan status ditegakkan di server pada setiap permintaan. Kata sandi dan token sesi tidak pernah ditampilkan.
        </p>
      </div>
      <form
        className="row"
        style={{ marginBottom: 14 }}
        onSubmit={(e) => {
          e.preventDefault()
          load(q)
        }}
      >
        <input className="input grow" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari email atau nama…" aria-label="Cari pengguna" maxLength={80} />
        <button className="btn btn-secondary btn-sm" type="submit">
          Cari
        </button>
      </form>
      <div className="table-wrap card">
        <table className="table">
          <thead>
            <tr>
              <th>Pengguna</th>
              <th>Peran</th>
              <th>Status</th>
              <th>Dibuat</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <strong>{u.displayName || '—'}</strong>
                  <div className="small muted">{u.email}</div>
                </td>
                <td>
                  <Badge tone={u.role === 'admin' ? 'forest' : undefined}>{u.role === 'admin' ? 'Admin' : 'Peserta'}</Badge>
                </td>
                <td>
                  <Badge tone={u.status === 'active' ? 'success' : 'danger'}>{u.status === 'active' ? 'Aktif' : 'Nonaktif'}</Badge>
                  {u.isDemo && <div className="small muted">tamu</div>}
                </td>
                <td className="small muted">{u.createdAt.slice(0, 10)}</td>
                <td>
                  <div className="row" style={{ gap: 6 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => void patch(u.id, { role: u.role === 'admin' ? 'learner' : 'admin' })} disabled={busyId === u.id}>
                      {u.role === 'admin' ? 'Jadikan peserta' : 'Jadikan admin'}
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => void patch(u.id, { status: u.status === 'active' ? 'disabled' : 'active' })} disabled={busyId === u.id}>
                      {u.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {users.length === 0 && <EmptyState title="Tidak ada pengguna cocok" />}
    </>
  )
}

// ============================================================
export function AdminAuditPage() {
  const [events, setEvents] = useState<AuditEvent[] | null>(null)
  const [error, setError] = useState<unknown>(null)
  useEffect(() => {
    api.adminAudit(100).then((r) => setEvents(r.events)).catch(setError)
  }, [])
  if (error) return <ErrorMessage error={error} />
  if (!events) return <Spinner label="Memuat jejak audit…" />
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">JEJAK AUDIT</p>
        <h1>Riwayat tindakan penting.</h1>
        <p className="muted" style={{ margin: 0 }}>
          Jejak audit bersifat append-only di lapisan aplikasi; tidak memuat kata sandi, token, atau isi catatan pribadi.
        </p>
      </div>
      <AuditList events={events} />
    </>
  )
}
