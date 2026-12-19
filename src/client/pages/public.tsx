import { useEffect, useState, type FormEvent } from 'react'
import { Link, useRouter, useSession, useToast } from '../App'
import { api } from '../lib/api'
import { ErrorMessage, Notice, Spinner } from '../lib/ui'
import type { ContentAsset } from '../../shared/types'

const REVIEW_LABEL: Record<string, string> = {
  pending_review: 'Menunggu tinjauan',
  pending_source_verification: 'Menunggu verifikasi sumber',
  editorial_reviewed: 'Tinjauan editorial internal',
  educator_reviewed: 'Telah ditinjau edukator',
}

export function reviewLabel(status: string): string {
  return REVIEW_LABEL[status] ?? status
}

export function HomePage() {
  const { me } = useSession()
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">RUANG BELAJAR HAFALAN · VERSI AWAL</p>
            <h1>
              Mulai kembali.
              <br />
              Dalam ritmemu.
            </h1>
            <p className="lead">
              AVENQARA membantu kamu menyusun rencana kecil yang wajar, menjalankan sesi belajar, dan meninjau ulang apa yang sudah
              dipelajari — tanpa rasa bersalah saat ritme terganggu.
            </p>
            <div className="row" style={{ marginTop: 22 }}>
              <Link to={me?.user ? '/app' : '/mulai'} className="btn btn-primary">
                {me?.user ? 'Buka ruang belajar' : 'Susun rencana pertamamu'}
              </Link>
              <Link to="/metode" className="btn btn-secondary">
                Kenali pendekatannya
              </Link>
            </div>
            <p className="small muted" style={{ marginTop: 16 }}>
              Bisa dimulai dengan akun gratis, atau coba mode tamu tanpa mendaftar.
            </p>
          </div>
          <div className="hero-ornament" aria-hidden="true">
            <div className="hero-ornament-inner">
              <span className="eyebrow" style={{ marginBottom: 6 }}>
                HARI INI
              </span>
              <strong>
                Satu langkah
                <br />
                yang mungkin.
              </strong>
              <div style={{ height: 1, background: 'var(--brass-soft)', margin: '16px auto', width: 36 }} />
              <span className="small muted">rencana · latihan · tinjau</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="trust-strip">
          <div>
            <strong>Jelas, tidak berlebihan</strong>
            <span>Langkah yang bisa kamu atur ulang kapan saja.</span>
          </div>
          <div>
            <strong>Dirancang untuk kembali</strong>
            <span>Istirahat bukan kehilangan progres.</span>
          </div>
          <div>
            <strong>Konten suci dijaga</strong>
            <span>Tanpa teks ayat atau panduan tajwid buatan AI.</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', gap: 56, alignItems: 'start' }}>
          <div>
            <p className="eyebrow">SISTEM PERJALANAN BELAJAR · KONSEP AWAL</p>
            <h2>
              Belajar adalah perjalanan,
              <br />
              bukan hitungan hari.
            </h2>
            <p className="muted" style={{ maxWidth: 420 }}>
              Rangkaian orientasi, rencana, sesi, tinjau, dan refleksi yang bisa mengikuti hidupmu. Pendekatan ini masih konsep awal —
              bukan metode tervalidasi, dan bukan pengganti guru atau pendamping bacaan.
            </p>
            <Link to="/metode" className="btn btn-ghost">
              Lihat alur belajar →
            </Link>
          </div>
          <ol className="step-list">
            {[
              ['01', 'Orientasi', 'Menamai titik awal, tujuan, dan waktu yang benar-benar tersedia.'],
              ['02', 'Rencana', 'Memilih hari dan durasi dengan batas yang wajar, lalu bisa diubah kapan pun.'],
              ['03', 'Latihan', 'Mencatat proses sesi — bukan menilai ketepatan bacaan.'],
              ['04', 'Murajaah', 'Menjadwalkan tinjauan dengan jeda yang transparan dan bisa disesuaikan.'],
              ['05', 'Kembali', 'Setelah jeda, mulai lagi tanpa penalti dan tanpa rasa bersalah.'],
            ].map(([n, title, desc]) => (
              <li key={n}>
                <span className="step-num">{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="small muted" style={{ margin: 0 }}>
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap grid-3">
          <div className="card">
            <p className="eyebrow">PUSTAKA BELAJAR</p>
            <h3>Panduan keterampilan belajar</h3>
            <p className="small muted">Panduan umum tentang ritme, sesi, tinjauan terjadwal, dan pemulihan — bukan materi keagamaan.</p>
            <Link to="/perpustakaan" className="btn btn-secondary btn-sm">
              Jelajahi pustaka
            </Link>
          </div>
          <div className="card">
            <p className="eyebrow">KURIKULUM</p>
            <h3>Slot kurikulum yang jujur</h3>
            <p className="small muted">
              Kurikulum inti belum dipublikasikan. Slot menunggu sumber terverifikasi, lisensi, dan tinjauan edukator kompeten.
            </p>
            <Link to="/keamanan-belajar" className="btn btn-secondary btn-sm">
              Baca batas konten
            </Link>
          </div>
          <div className="card">
            <p className="eyebrow">PRIVASI</p>
            <h3>Data seminim mungkin</h3>
            <p className="small muted">Tanpa nama asli, tanpa rekaman suara, tanpa data anak. Ekspor dan hapus data kapan pun dari pengaturan.</p>
            <Link to="/privasi" className="btn btn-secondary btn-sm">
              Lihat kebijakan privasi
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-narrow center">
          <p className="eyebrow">LANGKAH PERTAMA</p>
          <h2>Sisakan ruang untuk memulai.</h2>
          <p className="lead" style={{ marginInline: 'auto' }}>
            Susun jadwal sederhana dalam beberapa menit, lalu ubah kapan pun kamu membutuhkannya.
          </p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <Link to={me?.user ? '/app' : '/mulai'} className="btn btn-primary">
              {me?.user ? 'Buka ruang belajar' : 'Mulai menyusun'}
            </Link>
            <Link to="/daftar" className="btn btn-secondary">
              Buat akun gratis
            </Link>
          </div>
          <div style={{ marginTop: 28, textAlign: 'left' }}>
            <Notice tone="warn">
              <span>
                <strong>Ini versi awal produk.</strong> Tidak ada ayat, terjemahan, audio, atau panduan tajwid yang ditampilkan. Materi
                keagamaan memerlukan sumber terverifikasi dan tinjauan edukator yang kompeten sebelum dipublikasikan.
              </span>
            </Notice>
          </div>
        </div>
      </section>
    </main>
  )
}

export function MethodPage() {
  const steps = [
    ['01', 'Orientasi', 'Kenali titik awal, pengalaman, dan waktu yang benar-benar tersedia. Refleksi ini bersifat mandiri — bukan penilaian kemampuan.'],
    ['02', 'Rencanakan', 'Pilih hari dan durasi per sesi. Rencana dihitung secara deterministik dan transparan, lalu bisa diubah, dijeda, atau dilanjutkan.'],
    ['03', 'Latih', 'Jalankan sesi terstruktur dan catat aktivitasnya. Mencatat "selesai" bukan berarti pelafalan atau hafalan telah diperiksa.'],
    ['04', 'Tinjau', 'Setiap sesi baru membuat satu kartu murajaah. Jeda bawaan 1 → 3 → 7 → 14 hari bersifat eksperimental, terbuka untuk dievaluasi, dan bisa diubah.'],
    ['05', 'Pulih', 'Jika ritme berubah, sesuaikan target. Riwayat tetap tersimpan dan tidak ada penalti untuk memulai lagi.'],
  ]
  return (
    <main>
      <section className="section">
        <div className="wrap-narrow">
          <p className="eyebrow">METODE BELAJAR · KERANGKA AWAL</p>
          <h1>
            Langkah terarah,
            <br />
            ruang untuk bertumbuh.
          </h1>
          <p className="lead">
            AVENQARA memakai kerangka perjalanan belajar: orientasi → rencana → latihan → tinjau → pulih. Kerangka ini adalah konsep
            produk awal, bukan kurikulum tervalidasi dan bukan nasihat agama.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap-narrow">
          <ol className="step-list">
            {steps.map(([n, title, body]) => (
              <li key={n}>
                <span className="step-num">{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="small muted" style={{ margin: 0 }}>
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 28 }} className="stack">
            <Notice tone="warn">
              <div>
                <strong>Yang sudah dan belum dapat dilakukan</strong>
                <p className="small" style={{ margin: '6px 0 0' }}>
                  Versi ini dapat menyimpan rencana, sesi, kartu murajaah, dan progres pada akunmu. Belum ada sumber Quran terverifikasi,
                  kurikulum yang ditinjau edukator, layanan pengajar, atau bukti efektivitas belajar.
                </p>
              </div>
            </Notice>
            <div className="row">
              <Link to="/mulai" className="btn btn-primary">
                Susun rencana
              </Link>
              <Link to="/keamanan-belajar" className="btn btn-secondary">
                Batas & keamanan belajar
              </Link>
              <Link to="/perpustakaan" className="btn btn-ghost">
                Lihat pustaka
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export function LibraryPage() {
  const [assets, setAssets] = useState<ContentAsset[] | null>(null)
  const [error, setError] = useState<unknown>(null)
  useEffect(() => {
    api
      .library()
      .then((r) => setAssets(r.assets))
      .catch(setError)
  }, [])
  return (
    <main>
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">PUSTAKA BELAJAR</p>
          <h1>
            Panduan yang memberi
            <br />
            ruang untuk berpikir.
          </h1>
          <p className="lead">
            Materi di sini adalah panduan keterampilan belajar umum yang ditulis untuk AVENQARA dan ditinjau secara editorial internal —
            <strong> belum ditinjau edukator keagamaan</strong>. Tidak ada teks ayat, terjemahan, atau panduan tajwid.
          </p>
          <div style={{ marginTop: 18 }}>
            <Notice tone="info">
              <span>
                Setiap materi mencantumkan status tinjauan, versi, sumber, dan lisensi. Kurikulum inti keagamaan sengaja belum
                dipublikasikan sampai sumber terverifikasi dan tinjauan edukator tersedia.
              </span>
            </Notice>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap">
          {error ? <ErrorMessage error={error} /> : null}
          {!assets && !error && <Spinner label="Memuat pustaka…" />}
          {assets && assets.length === 0 && (
            <div className="empty-state">
              <h3>Belum ada materi terbit</h3>
              <p className="small">Materi akan muncul di sini setelah ditinjau dan diterbitkan.</p>
            </div>
          )}
          {assets && assets.length > 0 && (
            <div className="grid-2">
              {assets.map((a) => (
                <article className="card" key={a.id}>
                  <div className="row" style={{ marginBottom: 10 }}>
                    <span className="badge badge-forest">{a.stage}</span>
                    <span className="badge" title={`Status wartawan: ${a.status}`}>
                      {a.status === 'published' ? 'Terbit' : a.status}
                    </span>
                    {a.requiresEducatorReview && <span className="badge badge-brass">Perlu tinjauan edukator</span>}
                  </div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>
                    <Link to={`/perpustakaan/${a.slug}`}>{a.title}</Link>
                  </h2>
                  <p className="small muted">{a.summary}</p>
                  <div className="small muted" style={{ marginBottom: 12 }}>
                    {reviewLabel(a.reviewStatus)} · versi {a.version}
                  </div>
                  <Link to={`/perpustakaan/${a.slug}`} className="btn btn-secondary btn-sm">
                    Baca materi
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export function AssetPage({ slug }: { slug: string }) {
  const { me } = useSession()
  const toast = useToast()
  const [asset, setAsset] = useState<ContentAsset | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [reported, setReported] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const [category, setCategory] = useState('content_error')
  const [message, setMessage] = useState('')
  const [sendError, setSendError] = useState<unknown>(null)
  const [sending, setSending] = useState(false)
  const [lessonStatus, setLessonStatus] = useState<'none' | 'started' | 'completed'>('none')

  useEffect(() => {
    setAsset(null)
    setError(null)
    api
      .asset(slug)
      .then(async (r) => {
        setAsset(r.asset)
        if (me?.user) {
          try {
            if (r.asset.id) await api.startLesson(slug)
          } catch {
            /* non-fatal */
          }
          const lp = await api.lessons()
          const found = lp.progress.find((p) => p.assetId === r.asset.id)
          if (found) setLessonStatus(found.status)
        }
      })
      .catch(setError)
  }, [slug, me?.user])

  const markComplete = async () => {
    try {
      await api.completeLesson(slug)
      setLessonStatus('completed')
      toast('Materi ditandai selesai dibaca.')
    } catch (e) {
      toast('Gagal menyimpan status. Coba lagi.')
    }
  }

  const submitReport = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setSendError(null)
    try {
      await api.reportContent({ assetId: asset?.id ?? null, category, message })
      setReported(true)
      setReportOpen(false)
      setMessage('')
      toast('Laporan terkirim. Terima kasih telah membantu menjaga kualitas konten.')
    } catch (err) {
      setSendError(err)
    } finally {
      setSending(false)
    }
  }

  if (error) {
    return (
      <main className="wrap-narrow" style={{ paddingTop: 60 }}>
        <ErrorMessage error={error} />
        <p style={{ marginTop: 16 }}>
          <Link to="/perpustakaan" className="btn btn-secondary">
            Kembali ke pustaka
          </Link>
        </p>
      </main>
    )
  }
  if (!asset) {
    return (
      <main className="wrap-narrow" style={{ paddingTop: 40 }}>
        <Spinner label="Memuat materi…" />
      </main>
    )
  }
  return (
    <main className="wrap-narrow" style={{ paddingTop: 48, paddingBottom: 40 }}>
      <p className="eyebrow">{asset.stage}</p>
      <h1 style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}>{asset.title}</h1>
      <p className="lead">{asset.summary}</p>

      <div className="card-soft" style={{ margin: '18px 0 26px' }}>
        <div className="row" style={{ marginBottom: 8 }}>
          <span className="badge badge-forest">{reviewLabel(asset.reviewStatus)}</span>
          <span className="badge">Versi {asset.version}</span>
          {asset.requiresEducatorReview ? <span className="badge badge-brass">Memerlukan tinjauan edukator</span> : <span className="badge badge-success">Tidak memerlukan tinjauan edukator</span>}
        </div>
        <dl className="small" style={{ margin: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px' }}>
          <dt className="muted">Sumber</dt>
          <dd style={{ margin: 0 }}>{asset.sourceNote || '—'}</dd>
          <dt className="muted">Lisensi</dt>
          <dd style={{ margin: 0 }}>{asset.license || '—'}</dd>
          <dt className="muted">Peninjau</dt>
          <dd style={{ margin: 0 }}>{asset.reviewer || 'Belum ada'}</dd>
          <dt className="muted">Tanggal tinjauan</dt>
          <dd style={{ margin: 0 }}>{asset.reviewedAt || 'Belum ada'}</dd>
        </dl>
      </div>

      <article className="prose">
        {asset.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>

      <div className="card" style={{ marginTop: 28 }}>
        {!me?.user ? (
          <div>
            <p style={{ margin: 0 }}>
              <strong>Simpan progres belajar.</strong> Masuk atau buat akun gratis untuk menandai materi selesai dan melihatnya di
              ruang belajar.
            </p>
            <div className="row" style={{ marginTop: 12 }}>
              <Link to="/daftar" className="btn btn-primary btn-sm">
                Buat akun gratis
              </Link>
              <Link to="/masuk" className="btn btn-secondary btn-sm">
                Masuk
              </Link>
            </div>
          </div>
        ) : lessonStatus === 'completed' ? (
          <Notice tone="success">Materi ini sudah kamu tandai selesai dibaca.</Notice>
        ) : (
          <div className="spread">
            <span className="small muted">Selesai membaca materi ini? Tandai agar tercatat di progresmu.</span>
            <button className="btn btn-primary btn-sm" onClick={markComplete}>
              Tandai selesai dibaca
            </button>
          </div>
        )}
      </div>

      <div style={{ marginTop: 20 }}>
        {reported ? (
          <Notice tone="success">Terima kasih — laporanmu sudah tercatat dan akan ditinjau admin konten.</Notice>
        ) : !reportOpen ? (
          <button className="btn btn-ghost btn-sm" onClick={() => setReportOpen(true)}>
            Laporkan kesalahan atau minta koreksi
          </button>
        ) : (
          <form onSubmit={submitReport} className="card">
            <h3>Laporkan kesalahan konten</h3>
            <p className="small muted">Laporan dibaca admin konten. Mohon tidak menyertakan data pribadi.</p>
            <ErrorMessage error={sendError} />
            <div className="field">
              <label htmlFor="report-category">Jenis laporan</label>
              <select id="report-category" className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="content_error">Kesalahan konten</option>
                <option value="source_issue">Masalah sumber atau lisensi</option>
                <option value="unclear">Kurang jelas</option>
                <option value="other">Lainnya</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="report-message">Pesan (minimal 10 karakter)</label>
              <textarea id="report-message" className="textarea" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} required />
            </div>
            <div className="row">
              <button type="submit" className="btn btn-primary btn-sm" disabled={sending || message.trim().length < 10}>
                {sending ? 'Mengirim…' : 'Kirim laporan'}
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setReportOpen(false)}>
                Batal
              </button>
            </div>
          </form>
        )}
      </div>

      <p style={{ marginTop: 24 }}>
        <Link to="/perpustakaan" className="btn btn-ghost btn-sm">
          ← Kembali ke pustaka
        </Link>
      </p>
    </main>
  )
}

export function PricingPage() {
  return (
    <main>
      <section className="section">
        <div className="wrap-narrow">
          <p className="eyebrow">PENAWARAN · RENCANA AWAL</p>
          <h1>Gratis untuk versi awal.</h1>
          <p className="lead">
            Semua fitur yang tersedia saat ini dapat digunakan tanpa biaya. Belum ada pembayaran, langganan, atau checkout yang
            diaktifkan di produk ini.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap grid-2">
          <div className="card">
            <span className="badge badge-forest">Gratis</span>
            <h2 style={{ marginTop: 12 }}>Ruang belajar AVENQARA</h2>
            <p className="small muted">Semua yang ada di versi ini:</p>
            <ul className="small">
              <li>Rencana belajar mingguan yang bisa diubah dan dijeda</li>
              <li>Sesi latihan dan pencatatan aktivitas</li>
              <li>Kartu murajaah dengan jeda transparan (1/3/7/14 hari, dapat diatur)</li>
              <li>Progres dan riwayat sesi</li>
              <li>Pustaka panduan keterampilan belajar</li>
              <li>Ekspor dan hapus data</li>
            </ul>
            <Link to="/mulai" className="btn btn-primary btn-sm">
              Mulai gratis
            </Link>
          </div>
          <div className="card">
            <span className="badge">Mendatang — belum tersedia</span>
            <h2 style={{ marginTop: 12 }}>Rencana lanjutan (hipotesis)</h2>
            <p className="small muted">Belum ada harga, belum ada janji fitur. Akan diumumkan hanya bila sudah divalidasi.</p>
            <ul className="small">
              <li>Kurikulum terverifikasi dengan tinjauan edukator</li>
              <li>Paket rencana belajar bertingkat</li>
              <li>Buku kerja digital</li>
              <li>Akun keluarga / edukator (memerlukan riset dan safeguarding terpisah)</li>
            </ul>
            <p className="small muted" style={{ marginTop: 10 }}>
              Pembayaran tidak diaktifkan. Tidak ada tagihan atau langganan yang dapat terjadi dari aplikasi ini.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export function FaqPage() {
  const faqs: [string, string][] = [
    ['Apakah AVENQARA menampilkan teks ayat atau terjemahan?', 'Belum. Versi ini tidak menampilkan teks ayat, terjemahan, audio, atau panduan tajwid. Kurikulum inti hanya akan dipublikasikan setelah sumber terverifikasi dan tinjauan edukator kompeten tersedia.'],
    ['Apakah aplikasi ini bisa menilai bacaan saya?', 'Tidak. Aplikasi tidak merekam suara dan tidak menilai ketepatan bacaan. Mencatat sesi "selesai" hanyalah catatan aktivitas pribadi. Penilaian bacaan memerlukan guru atau pendamping yang kompeten.'],
    ['Apakah jeda murajaah 1-3-7-14 hari itu metode yang terbukti?', 'Itu adalah pilihan produk awal yang transparan dan dapat diubah di pengaturan rencana — bukan aturan universal atau janji retensi. Prinsip umumnya adalah mengambil kembali materi dengan jeda waktu.'],
    ['Bagaimana jika saya berhenti beberapa minggu?', 'Riwayatmu tetap tersimpan. Tidak ada penalti, tidak ada runtutan yang hangus. Kamu bisa mengecilkan ritme atau memulai lagi dengan satu sesi kecil.'],
    ['Data apa yang disimpan?', 'Email (jika mendaftar), preferensi rencana (tahap, tujuan, durasi, hari), sesi latihan, kartu murajaah, catatan pribadi opsional, dan progres membaca. Tanpa nama asli, tanpa tanggal lahir, tanpa rekaman suara, tanpa lokasi.'],
    ['Apakah ada AI di aplikasi ini?', 'Ada asisten opsional yang hanya membantu pertanyaan seputar perencanaan dan kebiasaan belajar. Asisten tidak pernah menghasilkan teks ayat atau fatwa, dan aplikasi tetap berfungsi penuh tanpa AI.'],
    ['Apakah saya bisa menghapus akun?', 'Ya. Di Pengaturan → Privasi & data, kamu bisa mengekspor seluruh data dalam format JSON atau menghapus akun beserta datanya secara permanen.'],
    ['Apakah ini layanan keagamaan yang resmi?', 'Tidak. AVENQARA adalah produk pembelajaran dan perencanaan. Aplikasi bukan otoritas keagamaan dan tidak menggantikan guru, lembaga, atau pendamping bacaan.'],
  ]
  return (
    <main>
      <section className="section">
        <div className="wrap-narrow">
          <p className="eyebrow">PERTANYAAN UMUM</p>
          <h1>Hal yang sering ditanyakan.</h1>
          <div style={{ marginTop: 24 }}>
            {faqs.map(([q, a]) => (
              <details className="faq-item" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 24 }}>
            Tidak menemukan jawabannya? <Link to="/bantuan">Hubungi kami</Link>.
          </p>
        </div>
      </section>
    </main>
  )
}

export function HelpPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('question')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const toast = useToast()

  // This form intentionally does NOT send data anywhere: it validates locally and opens the
  // user's own email client via a mailto: link. No message is stored or transmitted by AVENQARA.
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!message.trim() || message.trim().length < 10) {
      setError('Tulis pesan minimal 10 karakter.')
      return
    }
    if (!name.trim()) {
      setError('Nama atau inisial wajib diisi.')
      return
    }
    setError('')
    const subject = encodeURIComponent(`[AVENQARA] ${topic} — ${name.trim()}`)
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}`)
    const mailto = `mailto:sparkmind.support@gmail.com?subject=${subject}&body=${body}`
    window.location.href = mailto
    toast('Aplikasi email kamu akan dibuka. Pesan tidak disimpan oleh AVENQARA.')
  }

  return (
    <main>
      <section className="section">
        <div className="wrap-narrow">
          <p className="eyebrow">BANTUAN & KONTAK</p>
          <h1>Butuh bantuan atau ingin melapor?</h1>
          <p className="lead">
            Untuk laporan konten, koreksi, atau pertanyaan produk, gunakan formulir di bawah. Formulir ini <strong>tidak mengirim data
            ke server</strong> — ia hanya menyiapkan draf email di aplikasi email milikmu.
          </p>
          <div className="card" style={{ marginTop: 22 }}>
            <form onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="help-name">Nama atau inisial</label>
                <input id="help-name" className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
              </div>
              <div className="field">
                <label htmlFor="help-email">Email (opsional)</label>
                <input id="help-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} />
                <span className="hint">Hanya dimasukkan ke badan email bila kamu mengisinya.</span>
              </div>
              <div className="field">
                <label htmlFor="help-topic">Topik</label>
                <select id="help-topic" className="select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="question">Pertanyaan umum</option>
                  <option value="content-correction">Koreksi konten</option>
                  <option value="privacy">Privasi / data</option>
                  <option value="bug">Masalah teknis</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="help-message">Pesan</label>
                <textarea id="help-message" className="textarea" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} required />
              </div>
              {error && (
                <p className="field-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="btn btn-primary">
                Buka draf email
              </button>
              <p className="small muted" style={{ marginTop: 12 }}>
                Tidak ada pesan yang disimpan atau dikirim oleh aplikasi. Jika tombol tidak berfungsi, kirim email langsung ke
                sparkmind.support@gmail.com.
              </p>
            </form>
          </div>
          <div style={{ marginTop: 20 }}>
            <Notice tone="info">
              <span>
                Menemukan kesalahan pada materi pustaka? Kamu juga dapat menggunakan tombol <em>Laporkan kesalahan</em> pada halaman
                materi, yang tercatat di antrean admin konten.
              </span>
            </Notice>
          </div>
        </div>
      </section>
    </main>
  )
}

export function PolicyPage({ kind }: { kind: 'privacy' | 'terms' | 'safety' }) {
  const { me } = useSession()
  if (kind === 'privacy') {
    return (
      <main>
        <section className="section">
          <div className="wrap-narrow prose">
            <p className="eyebrow">PRIVASI · VERSI KEBIJAKAN: 2026-12-19-v1</p>
            <h1>Kebijakan privasi</h1>
            <p className="lead">
              AVENQARA mengumpulkan data sesedikit mungkin untuk menjalankan rencana belajar dan progresmu. Dokumen ini menjelaskan
              data apa yang disimpan, untuk apa, dan hakmu.
            </p>
            <h2>Data yang disimpan</h2>
            <ul>
              <li>
                <strong>Akun</strong>: email dan kata sandi (disimpan sebagai hash PBKDF2-SHA256, tidak pernah dalam bentuk teks biasa).
                Nama tampilan bersifat opsional.
              </li>
              <li>
                <strong>Preferensi rencana</strong>: tahap belajar, tujuan, durasi sesi, hari belajar.
              </li>
              <li>
                <strong>Aktivitas</strong>: sesi latihan, kartu murajaah, progres membaca materi, dan catatan pribadi opsional (maks. 280
                karakter per catatan).
              </li>
              <li>
                <strong>Persetujuan</strong>: catatan persetujuan beserta versi kebijakan.
              </li>
              <li>
                <strong>Jejak audit</strong>: tindakan penting (mis. publikasi konten oleh admin) tanpa isi catatan pribadi.
              </li>
            </ul>
            <h2>Data yang tidak dikumpulkan</h2>
            <ul>
              <li>Nama asli, tanggal lahir, lokasi, nomor telepon, atau dokumen identitas.</li>
              <li>Rekaman suara, biometrik, atau data anak.</li>
              <li>Cookie pelacak atau analitik pihak ketiga.</li>
            </ul>
            <h2>Mode tamu</h2>
            <p>
              Mode tamu membuat akun sementara tanpa email. Akun tamu dan datanya dihapus otomatis setelah 7 hari tidak digunakan.
            </p>
            <h2>Penyimpanan dan penyedia</h2>
            <p>
              Data disimpan di Cloudflare (Durable Object dengan SQLite) pada region yang ditentukan platform Cloudflare. Kata sandi
              di-hash; sesi memakai cookie HttpOnly, SameSite=Lax, dan Secure pada HTTPS.
            </p>
            <h2>Hakmu</h2>
            <ul>
              <li>
                <strong>Ekspor</strong>: unduh seluruh data akunmu dalam format JSON dari Pengaturan → Privasi & data.
              </li>
              <li>
                <strong>Hapus</strong>: menghapus akun akan menghapus profil, rencana, sesi, kartu murajaah, progres, dan catatan secara
                permanen. Laporan konten yang pernah kamu kirim dianonimkan.
              </li>
              <li>
                <strong>Tarik persetujuan</strong>: kamu dapat menarik persetujuan; fitur belajar akan berhenti memproses data baru.
              </li>
            </ul>
            <h2>AI opsional</h2>
            <p>
              Jika asisten AI diaktifkan oleh pengelola, pertanyaanmu dan ringkasan rencana (jumlah hari, durasi, jeda) dikirim ke
              penyedia model melalui server. Catatan pribadi, email, dan identitas tidak pernah dikirim ke penyedia AI.
            </p>
            <h2>Kontak</h2>
            <p>
              Pertanyaan privasi: <Link to="/bantuan">halaman bantuan</Link>. Dokumen ini adalah penjelasan produk versi awal dan
              bukan nasihat hukum.
            </p>
            {me?.user && (
              <p>
                <Link to="/app/pengaturan" className="btn btn-secondary btn-sm">
                  Kelola data saya
                </Link>
              </p>
            )}
          </div>
        </section>
      </main>
    )
  }
  if (kind === 'terms') {
    return (
      <main>
        <section className="section">
          <div className="wrap-narrow prose">
            <p className="eyebrow">KETENTUAN PENGGUNAAN · VERSI AWAL</p>
            <h1>Ketentuan penggunaan</h1>
            <p className="lead">Dengan menggunakan AVENQARA versi awal, kamu menyetujui ketentuan sederhana berikut.</p>
            <h2>Layanan apa ini</h2>
            <p>
              AVENQARA adalah alat perencanaan dan pencatatan kebiasaan belajar. Aplikasi ini bukan otoritas keagamaan, bukan lembaga
              pendidikan resmi, dan tidak memberikan penilaian bacaan atau fatwa.
            </p>
            <h2>Konten keagamaan</h2>
            <p>
              Versi ini tidak menampilkan teks ayat, terjemahan, audio, atau panduan tajwid. Kurikulum inti akan dipublikasikan hanya
              setelah sumber terverifikasi dan tinjauan edukator kompeten. Jangan menganggap materi pustaka umum sebagai nasihat
              keagamaan.
            </p>
            <h2>Akun</h2>
            <ul>
              <li>Kamu bertanggung jawab menjaga kerahasiaan kata sandi dan aktivitas di akunmu.</li>
              <li>Jangan menggunakan layanan untuk konten ilegal, pelecehan, atau upaya mengakses data pengguna lain.</li>
              <li>Akun dapat dinonaktifkan bila menyalahgunakan layanan.</li>
            </ul>
            <h2>Ketersediaan dan perubahan</h2>
            <p>
              Layanan disediakan apa adanya untuk tahap awal. Fitur dapat berubah, dan data dapat hilang bila terjadi gangguan. Kamu
              dapat mengekspor data kapan pun.
            </p>
            <h2>Pembayaran</h2>
            <p>Belum ada pembayaran yang diaktifkan. Tidak ada biaya yang dapat timbul dari penggunaan aplikasi ini.</p>
            <h2>Merek</h2>
            <p>AVENQARA adalah nama kerja kreatif; clearance merek belum dilakukan.</p>
          </div>
        </section>
      </main>
    )
  }
  return (
    <main>
      <section className="section">
        <div className="wrap-narrow prose">
          <p className="eyebrow">KEAMANAN BELAJAR & INTEGRITAS KONTEN</p>
          <h1>Batas dan keamanan belajar</h1>
          <p className="lead">Kami ingin jujur tentang apa yang bisa dan tidak bisa dilakukan aplikasi ini.</p>
          <h2>Tidak ada teks suci yang dihasilkan AI</h2>
          <p>
            Aplikasi ini tidak pernah menghasilkan, merekonstruksi, atau memparafrasekan teks ayat. Tidak ada terjemahan, referensi
            surah/ayat, atau keputusan tajwid yang dibuat oleh sistem. Asisten AI (bila diaktifkan) dibatasi hanya untuk pertanyaan
            perencanaan dan kebiasaan belajar.
          </p>
          <h2>Konten hanya dari sumber terverifikasi</h2>
          <p>
            Materi keagamaan hanya boleh diterbitkan setelah: sumber dan lisensi tercatat, riwayat edisi/riwayah diketahui, peninjau
            edukator kompeten tercatat, tanggal persetujuan ada, dan versi tercatat. Sistem memblokir publikasi bila syarat ini tidak
            terpenuhi. Placeholder tidak dapat dipublikasikan.
          </p>
          <h2>Mencatat sesi bukan verifikasi bacaan</h2>
          <p>
            Menekan "selesai" hanya mencatat bahwa kamu telah berlatih. Aplikasi tidak menilai ketepatan pelafalan atau hafalan. Untuk
            penilaian bacaan, bawalah kepada guru atau pendamping yang kompeten.
          </p>
          <h2>Bukan pengganti guru</h2>
          <p>
            AVENQARA adalah pendamping perencanaan. Gunakan bersama bimbingan guru, kelas, atau pendamping bacaan yang kamu percayai.
          </p>
          <h2>Melaporkan kesalahan</h2>
          <p>
            Setiap halaman materi memiliki tombol lapor kesalahan. Laporan masuk ke antrean admin konten, yang wajib meninjau dan
            mencatat keputusan di jejak audit.
          </p>
          <h2>Keamanan anak dan keluarga</h2>
          <p>
            Layanan ini ditujukan untuk pengguna dewasa. Tidak ada fitur khusus anak, dan kami tidak mengumpulkan data anak. Fitur
            keluarga memerlukan riset dan desain safeguarding terpisah sebelum diluncurkan.
          </p>
          <h2>Batas privasi</h2>
          <p>
            Data disimpan di akunmu dan hanya dapat diakses olehmu (dan admin sistem untuk keperluan operasional teknis yang dicatat).
            Jangan menulis informasi pribadi yang sensitif dalam catatan.
          </p>
        </div>
      </section>
    </main>
  )
}
