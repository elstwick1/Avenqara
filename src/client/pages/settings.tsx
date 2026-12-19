import { useEffect, useState } from 'react'
import { Link, useSession, useToast } from '../App'
import { api } from '../lib/api'
import { ErrorMessage, Modal, Notice, Spinner } from '../lib/ui'

export function SettingsPage() {
  const { me, setMe, refresh } = useSession()
  const toast = useToast()
  const [consent, setConsent] = useState<{ purpose: string; policyVersion: string; grantedAt: string; revokedAt: string | null }[] | null>(null)
  const [reports, setReports] = useState<{ id: string; category: string; status: string; message: string; createdAt: string }[]>([])
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')
  const [deleteError, setDeleteError] = useState<unknown>(null)
  const [deleting, setDeleting] = useState(false)
  const [aiQuestion, setAiQuestion] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')
  const [aiError, setAiError] = useState<unknown>(null)
  const [aiBusy, setAiBusy] = useState(false)

  const load = async () => {
    try {
      const [c, r] = await Promise.all([api.consent(), api.myReports()])
      setConsent(c.records)
      setReports(r.reports)
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const doExport = async () => {
    setExporting(true)
    try {
      const data = await api.exportData()
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `avenqara-export-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      toast('Berkas ekspor data diunduh.')
    } catch (e) {
      toast('Gagal mengekspor data.')
    } finally {
      setExporting(false)
    }
  }

  const revoke = async () => {
    try {
      await api.revokeConsent()
      toast('Persetujuan dicabut. Kamu dapat menyetujui lagi dengan menyimpan ulang rencana.')
      await load()
    } catch {
      toast('Gagal menarik persetujuan.')
    }
  }

  const doDelete = async () => {
    setDeleteError(null)
    setDeleting(true)
    try {
      await api.deleteData(deletePassword || undefined)
      setMe(null)
      window.location.href = '/'
    } catch (e) {
      setDeleteError(e)
    } finally {
      setDeleting(false)
    }
  }

  const askAi = async () => {
    setAiError(null)
    setAiAnswer('')
    setAiBusy(true)
    try {
      const r = await api.aiAssist(aiQuestion.trim())
      setAiAnswer(r.answer)
    } catch (e) {
      setAiError(e)
    } finally {
      setAiBusy(false)
    }
  }

  if (loading) return <Spinner label="Memuat pengaturan…" />
  if (error) return <ErrorMessage error={error} />

  const aiAvailable = me?.ai?.available ?? false

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">PENGATURAN</p>
        <h1>Akun, privasi, dan data.</h1>
      </div>

      <section className="card">
        <h2 style={{ fontSize: '1.25rem' }}>Akun</h2>
        <dl className="small" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '6px 16px', margin: 0 }}>
          <dt className="muted">Email</dt>
          <dd style={{ margin: 0 }}>{me?.user?.isDemo ? 'Mode tamu (tanpa email)' : me?.user?.email}</dd>
          <dt className="muted">Nama tampilan</dt>
          <dd style={{ margin: 0 }}>{me?.user?.displayName || '—'}</dd>
          <dt className="muted">Peran</dt>
          <dd style={{ margin: 0 }}>{me?.user?.role === 'admin' ? 'Admin' : 'Peserta'}</dd>
          <dt className="muted">Versi kebijakan</dt>
          <dd style={{ margin: 0 }}>{me?.policyVersion}</dd>
        </dl>
        {me?.user?.isDemo && (
          <div style={{ marginTop: 12 }}>
            <Notice tone="info">
              <span>
                Ini akun tamu sementara. Datanya dihapus otomatis setelah 7 hari. <Link to="/daftar">Buat akun</Link> untuk menyimpan jangka panjang.
              </span>
            </Notice>
          </div>
        )}
        <div className="row" style={{ marginTop: 14 }}>
          <Link to="/app/pengaturan" className="btn btn-secondary btn-sm" onClick={() => void refresh()}>
            Segarkan data akun
          </Link>
        </div>
      </section>

      <section className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Persetujuan</h2>
        <p className="small muted">Persetujuan bersifat spesifik dan dapat dicabut. Catatan persetujuan disimpan untuk audit.</p>
        {!consent || consent.length === 0 ? (
          <p className="small muted">Belum ada catatan persetujuan.</p>
        ) : (
          <ul className="list-reset">
            {consent.map((c) => (
              <li className="list-row" key={c.grantedAt + c.purpose}>
                <div>
                  <strong>{c.purpose === 'core_learning_data' ? 'Pemrosesan data belajar inti' : c.purpose}</strong>
                  <div className="small muted">
                    Diberikan {c.grantedAt.slice(0, 10)} · kebijakan {c.policyVersion}
                  </div>
                </div>
                <span className={`badge ${c.revokedAt ? 'badge-danger' : 'badge-success'}`}>{c.revokedAt ? `Dicabut ${c.revokedAt.slice(0, 10)}` : 'Aktif'}</span>
              </li>
            ))}
          </ul>
        )}
        {consent?.some((c) => c.purpose === 'core_learning_data' && !c.revokedAt) ? (
          <button className="btn btn-secondary btn-sm" onClick={() => void revoke()}>
            Tarik persetujuan
          </button>
        ) : (
          <p className="small muted" style={{ margin: 0 }}>
            Persetujuan dicabut. Fitur belajar memerlukan persetujuan — simpan ulang rencana di <Link to="/app/rencana">Rencana saya</Link> atau{' '}
            <Link to="/mulai">Orientasi</Link> untuk menyetujui kembali.
          </p>
        )}
      </section>

      <section className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Ekspor dan hapus data</h2>
        <p className="small muted">
          Ekspor berisi akun, profil, rencana, bagian, sesi, kartu murajaah, progres materi, persetujuan, dan ringkasan statistik — dalam satu berkas JSON.
        </p>
        <div className="row">
          <button className="btn btn-secondary" onClick={() => void doExport()} disabled={exporting}>
            {exporting ? 'Menyiapkan…' : 'Unduh data saya (JSON)'}
          </button>
          <button className="btn btn-danger-outline" onClick={() => setShowDelete(true)}>
            Hapus akun dan data
          </button>
        </div>
        <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}>
          Penghapusan bersifat permanen dan langsung menghapus profil, rencana, sesi, kartu murajaah, progres, dan catatan.
        </p>
      </section>

      <section className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Asisten belajar (opsional)</h2>
        {aiAvailable ? (
          <>
            <p className="small muted">
              Asisten ini hanya membantu pertanyaan seputar <strong>perencanaan dan kebiasaan belajar</strong>. Ia tidak menjawab pertanyaan teks
              ayat, tajwid, atau hukum agama — untuk itu hubungi guru yang kompeten. Model: {me?.ai?.model}.
            </p>
            <div className="field">
              <label htmlFor="ai-q">Pertanyaanmu</label>
              <textarea id="ai-q" className="textarea" value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} maxLength={600} placeholder="mis. bagaimana menyusun ritme kalau saya hanya punya 2 hari seminggu?" />
              <span className="hint">{aiQuestion.length}/600 karakter · jangan menulis data pribadi.</span>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => void askAi()} disabled={aiBusy || aiQuestion.trim().length < 5}>
              {aiBusy ? 'Bertanya…' : 'Tanya asisten'}
            </button>
            <ErrorMessage error={aiError} />
            {aiAnswer && (
              <div className="card-soft" style={{ marginTop: 12 }}>
                <span className="eyebrow">JAWABAN ASISTEN</span>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{aiAnswer}</p>
                <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>
                  Jawaban AI dapat keliru dan bukan nasihat keagamaan.
                </p>
              </div>
            )}
          </>
        ) : (
          <Notice tone="info">
            <span>
              Asisten AI belum dikonfigurasi oleh pengelola (tidak ada kunci API yang dipasang). Semua fitur belajar lain tetap berfungsi penuh tanpa
              AI.
            </span>
          </Notice>
        )}
      </section>

      <section className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: '1.25rem' }}>Laporan yang pernah kamu kirim</h2>
        {reports.length === 0 ? (
          <p className="small muted" style={{ margin: 0 }}>
            Belum ada laporan. Kamu dapat melapor dari halaman materi di <Link to="/perpustakaan">Pustaka</Link>.
          </p>
        ) : (
          <ul className="list-reset">
            {reports.map((r) => (
              <li className="list-row" key={r.id}>
                <div>
                  <strong>{r.category}</strong>
                  <div className="small muted">{r.createdAt.slice(0, 10)} · {r.message.slice(0, 120)}</div>
                </div>
                <span className="badge">{r.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {showDelete && (
        <Modal title="Hapus akun dan seluruh data?" onClose={() => setShowDelete(false)}>
          <p className="small">
            Tindakan ini permanen. Profil, rencana, bagian, sesi, kartu murajaah, progres, catatan, dan persetujuan akan dihapus dari server.
          </p>
          <ErrorMessage error={deleteError} />
          {!me?.user?.isDemo && (
            <div className="field">
              <label htmlFor="del-pass">Konfirmasi kata sandi</label>
              <input id="del-pass" type="password" className="input" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} autoComplete="current-password" />
              <span className="hint">Diperlukan untuk akun dengan email.</span>
            </div>
          )}
          {me?.user?.isDemo && <p className="small muted">Akun tamu tidak memerlukan kata sandi.</p>}
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setShowDelete(false)} disabled={deleting}>
              Batal
            </button>
            <button className="btn btn-danger" onClick={() => void doDelete()} disabled={deleting || (!me?.user?.isDemo && !deletePassword)}>
              {deleting ? 'Menghapus…' : 'Ya, hapus permanen'}
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
