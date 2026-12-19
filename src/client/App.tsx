import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { api, type MeResponse } from './lib/api'
import { Spinner, Toast } from './lib/ui'
import {
  AssetPage,
  FaqPage,
  HelpPage,
  HomePage,
  LibraryPage,
  MethodPage,
  PolicyPage,
  PricingPage,
} from './pages/public'
import { LoginPage, RegisterPage } from './pages/auth'
import { OnboardingPage } from './pages/onboarding'
import { DashboardPage } from './pages/dashboard'
import { PlanPage } from './pages/plan'
import { PracticePage } from './pages/practice'
import { ReviewPage } from './pages/review'
import { ProgressPage } from './pages/progress'
import { SettingsPage } from './pages/settings'
import { AdminOverviewPage, AdminContentPage, AdminContentEditPage, AdminReportsPage, AdminUsersPage, AdminAuditPage } from './pages/admin'

export interface Router {
  path: string
  navigate: (to: string) => void
}

export interface SessionState {
  me: MeResponse | null
  loading: boolean
  refresh: () => Promise<void>
  setMe: (me: MeResponse | null) => void
}

export const RouterContext = createContext<Router>({ path: '/', navigate: () => {} })
export const SessionContext = createContext<SessionState>({ me: null, loading: true, refresh: async () => {}, setMe: () => {} })
export const ToastContext = createContext<(msg: string) => void>(() => {})

export function useRouter() {
  return useContext(RouterContext)
}
export function useSession() {
  return useContext(SessionContext)
}
export function useToast() {
  return useContext(ToastContext)
}

function usePath(): Router {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const navigate = useCallback((to: string) => {
    const target = to.split('#')[0]
    if (target === window.location.pathname + window.location.search) return
    window.history.pushState({}, '', to)
    setPath(window.location.pathname)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])
  return { path, navigate }
}

export function Link({ to, children, className, onClick, ...rest }: { to: string; children: ReactNode; className?: string; onClick?: () => void } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) {
  const { navigate } = useRouter()
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        onClick?.()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--brass)', position: 'absolute', top: 3 }} />
    </span>
  )
}

function SiteHeader() {
  const { path } = useRouter()
  const { me, setMe } = useSession()
  const [open, setOpen] = useState(false)
  const nav = [
    { to: '/metode', label: 'Cara belajar' },
    { to: '/perpustakaan', label: 'Pustaka' },
    { to: '/harga', label: 'Penawaran' },
    { to: '/faq', label: 'FAQ' },
    { to: '/bantuan', label: 'Bantuan' },
  ]
  const logout = async () => {
    try {
      await api.logout()
    } finally {
      setMe(null)
      window.location.href = '/'
    }
  }
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link to="/" className="brand" aria-label="AVENQARA — beranda">
          <BrandMark />
          <span className="brand-name">AVENQARA</span>
        </Link>
        <button className="nav-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
          Menu
        </button>
        <nav id="site-nav" className={`site-nav ${open ? 'open' : ''}`} aria-label="Navigasi utama">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} aria-current={path === item.to || path.startsWith(item.to + '/') ? 'page' : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={`site-actions ${open ? 'open' : ''}`}>
          {me?.user ? (
            <>
              <Link to="/app" className="btn btn-secondary btn-sm">
                Ruang belajar
              </Link>
              {me.user.role === 'admin' && (
                <Link to="/admin" className="btn btn-ghost btn-sm">
                  Admin
                </Link>
              )}
              <button className="btn btn-ghost btn-sm" onClick={logout}>
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/masuk" className="btn btn-ghost btn-sm">
                Masuk
              </Link>
              <Link to="/daftar" className="btn btn-primary btn-sm">
                Mulai
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand" style={{ marginBottom: 10 }}>
              <BrandMark />
              <span className="brand-name">AVENQARA</span>
            </Link>
            <p className="small muted" style={{ maxWidth: 320 }}>
              Ruang belajar untuk merencanakan, melatih, dan meninjau hafalan dengan ritme yang wajar dan tanpa rasa bersalah.
            </p>
          </div>
          <div>
            <h4>Jelajahi</h4>
            <Link to="/metode">Cara belajar</Link>
            <Link to="/perpustakaan">Pustaka</Link>
            <Link to="/harga">Penawaran</Link>
            <Link to="/faq">FAQ</Link>
          </div>
          <div>
            <h4>Ruang belajar</h4>
            <Link to="/app">Ringkasan</Link>
            <Link to="/app/rencana">Rencana saya</Link>
            <Link to="/app/murajaah">Murajaah</Link>
            <Link to="/app/progres">Progres</Link>
          </div>
          <div>
            <h4>Kepercayaan</h4>
            <Link to="/privasi">Privasi</Link>
            <Link to="/ketentuan">Ketentuan</Link>
            <Link to="/keamanan-belajar">Keamanan belajar</Link>
            <Link to="/bantuan">Kontak & koreksi</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© AVENQARA · nama kerja; clearance merek belum dilakukan.</span>
          <span>Bukan otoritas keagamaan. Tanpa teks ayat atau panduan tajwid buatan AI.</span>
        </div>
      </div>
    </footer>
  )
}

export function AppShell({ current, children }: { current: string; children: ReactNode }) {
  const { me } = useSession()
  const items = [
    { to: '/app', label: 'Ringkasan' },
    { to: '/app/rencana', label: 'Rencana saya' },
    { to: '/app/latihan', label: 'Sesi latihan' },
    { to: '/app/murajaah', label: 'Murajaah' },
    { to: '/app/progres', label: 'Progres' },
    { to: '/app/pengaturan', label: 'Pengaturan' },
  ]
  return (
    <div className="app-shell">
      <aside className="app-side">
        <div className="app-side-label">Ruang belajar</div>
        <nav aria-label="Navigasi ruang belajar">
          {items.map((i) => (
            <Link key={i.to} to={i.to} aria-current={current === i.to ? 'page' : undefined}>
              {i.label}
            </Link>
          ))}
          {me?.user?.role === 'admin' && (
            <>
              <div className="app-side-label">Admin</div>
              <Link to="/admin" aria-current={current.startsWith('/admin') ? 'page' : undefined}>
                Panel admin
              </Link>
            </>
          )}
        </nav>
      </aside>
      <main className="app-main" id="main">
        {children}
      </main>
    </div>
  )
}

function AdminShell({ current, children }: { current: string; children: ReactNode }) {
  const items = [
    { to: '/admin', label: 'Ringkasan' },
    { to: '/admin/konten', label: 'Kurikulum & materi' },
    { to: '/admin/laporan', label: 'Laporan koreksi' },
    { to: '/admin/pengguna', label: 'Pengguna & peran' },
    { to: '/admin/audit', label: 'Jejak audit' },
  ]
  return (
    <div className="app-shell">
      <aside className="app-side">
        <div className="app-side-label">Panel admin</div>
        <nav aria-label="Navigasi admin">
          {items.map((i) => (
            <Link key={i.to} to={i.to} aria-current={current === i.to ? 'page' : undefined}>
              {i.label}
            </Link>
          ))}
          <div className="app-side-label">Peserta</div>
          <Link to="/app">Ruang belajar saya</Link>
        </nav>
      </aside>
      <main className="app-main" id="main">
        {children}
      </main>
    </div>
  )
}

export default function App() {
  const router = usePath()
  const [me, setMe] = useState<MeResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')

  const refresh = useCallback(async () => {
    try {
      const data = await api.me()
      setMe(data)
    } catch {
      setMe(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const { path } = router
  const isApp = path === '/app' || path.startsWith('/app/')
  const isAdmin = path === '/admin' || path.startsWith('/admin/')
  const isAuthPage = path === '/masuk' || path === '/daftar'
  const isOnboarding = path === '/mulai'

  useEffect(() => {
    document.title = `${titleFor(path)} · AVENQARA`
  }, [path])

  useEffect(() => {
    if (loading) return
    if ((isApp || isAdmin) && !me?.user) {
      router.navigate(`/masuk?next=${encodeURIComponent(path)}`)
    } else if (isAdmin && me?.user && me.user.role !== 'admin') {
      router.navigate('/app')
    } else if (isAuthPage && me?.user) {
      router.navigate('/app')
    }
  }, [loading, isApp, isAdmin, isAuthPage, me, path, router.navigate])

  let view: ReactNode = null
  if (path === '/') view = <HomePage />
  else if (path === '/metode') view = <MethodPage />
  else if (path === '/perpustakaan') view = <LibraryPage />
  else if (path.startsWith('/perpustakaan/')) view = <AssetPage slug={decodeURIComponent(path.slice('/perpustakaan/'.length))} />
  else if (path === '/harga') view = <PricingPage />
  else if (path === '/faq') view = <FaqPage />
  else if (path === '/bantuan') view = <HelpPage />
  else if (path === '/privasi') view = <PolicyPage kind="privacy" />
  else if (path === '/ketentuan') view = <PolicyPage kind="terms" />
  else if (path === '/keamanan-belajar') view = <PolicyPage kind="safety" />
  else if (path === '/masuk') view = <LoginPage />
  else if (path === '/daftar') view = <RegisterPage />
  else if (isOnboarding) view = <OnboardingPage />
  else if (path === '/app' || path === '/app/') view = <DashboardPage />
  else if (path === '/app/rencana') view = <PlanPage />
  else if (path === '/app/latihan') view = <PracticePage />
  else if (path === '/app/murajaah') view = <ReviewPage />
  else if (path === '/app/progres') view = <ProgressPage />
  else if (path === '/app/pengaturan') view = <SettingsPage />
  else if (path === '/admin' || path === '/admin/') view = <AdminOverviewPage />
  else if (path === '/admin/konten') view = <AdminContentPage />
  else if (path.startsWith('/admin/konten/')) view = <AdminContentEditPage id={decodeURIComponent(path.slice('/admin/konten/'.length))} />
  else if (path === '/admin/laporan') view = <AdminReportsPage />
  else if (path === '/admin/pengguna') view = <AdminUsersPage />
  else if (path === '/admin/audit') view = <AdminAuditPage />
  else view = <NotFoundPage />

  const sessionState: SessionState = { me, loading, refresh, setMe }

  let body: ReactNode
  if (loading && (isApp || isAdmin)) {
    body = <Spinner label="Memeriksa sesi…" />
  } else if (isApp) {
    if (!me?.user) {
      body = <Spinner label="Mengarahkan ke halaman masuk…" />
    } else {
      const current = path === '/app/' ? '/app' : path
      body = <AppShell current={current}>{view}</AppShell>
    }
  } else if (isAdmin) {
    if (!me?.user || me.user.role !== 'admin') {
      body = <Spinner label="Memeriksa akses…" />
    } else {
      body = <AdminShell current={path}>{view}</AdminShell>
    }
  } else {
    body = (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <SiteHeader />
        <div id="main" className="grow">
          {view}
        </div>
        <SiteFooter />
      </div>
    )
  }

  return (
    <RouterContext.Provider value={router}>
      <SessionContext.Provider value={sessionState}>
        <ToastContext.Provider value={setToast}>
          <a className="skip-link" href="#main">
            Lewati ke konten utama
          </a>
          {body}
          <Toast message={toast} onClose={() => setToast('')} />
        </ToastContext.Provider>
      </SessionContext.Provider>
    </RouterContext.Provider>
  )
}

function titleFor(path: string): string {
  if (path.startsWith('/admin')) return 'Panel admin'
  if (path === '/app') return 'Ringkasan'
  if (path.startsWith('/app/rencana')) return 'Rencana saya'
  if (path.startsWith('/app/latihan')) return 'Sesi latihan'
  if (path.startsWith('/app/murajaah')) return 'Murajaah'
  if (path.startsWith('/app/progres')) return 'Progres'
  if (path.startsWith('/app/pengaturan')) return 'Pengaturan'
  if (path === '/mulai') return 'Mulai'
  if (path === '/masuk') return 'Masuk'
  if (path === '/daftar') return 'Buat akun'
  if (path.startsWith('/perpustakaan')) return 'Pustaka belajar'
  if (path === '/metode') return 'Cara belajar'
  if (path === '/harga') return 'Penawaran'
  if (path === '/faq') return 'FAQ'
  if (path === '/bantuan') return 'Bantuan'
  if (path === '/privasi') return 'Privasi'
  if (path === '/ketentuan') return 'Ketentuan'
  if (path === '/keamanan-belajar') return 'Keamanan belajar'
  return 'Ruang belajar hafalan'
}

function NotFoundPage() {
  return (
    <main className="wrap-narrow" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <p className="eyebrow">HALAMAN TIDAK DITEMUKAN</p>
      <h1>Halaman ini tidak ada.</h1>
      <p className="lead">Mungkin tautannya sudah berubah. Kamu dapat kembali ke beranda atau membuka ruang belajarmu.</p>
      <div className="row">
        <Link to="/" className="btn btn-primary">
          Kembali ke beranda
        </Link>
        <Link to="/app" className="btn btn-secondary">
          Ruang belajar
        </Link>
      </div>
    </main>
  )
}
