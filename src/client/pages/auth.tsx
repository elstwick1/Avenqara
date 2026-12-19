import { useState, type FormEvent } from 'react'
import { Link, useRouter, useSession, useToast } from '../App'
import { api } from '../lib/api'
import { ErrorMessage, Notice } from '../lib/ui'

function nextFromQuery(): string {
  const p = new URLSearchParams(window.location.search).get('next')
  if (p && p.startsWith('/') && !p.startsWith('//')) return p
  return '/app'
}

export function LoginPage() {
  const { setMe, refresh } = useSession()
  const { navigate } = useRouter()
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<unknown>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await api.login(email.trim(), password)
      await refresh()
      toast('Berhasil masuk. Selamat datang kembali.')
      navigate(nextFromQuery())
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  const demo = async () => {
    setBusy(true)
    setError(null)
    try {
      const r = await api.demo()
      setMe({ user: r.user, ai: { available: false, provider: 'none', model: null }, policyVersion: 'unknown' })
      await refresh()
      navigate('/mulai')
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="wrap-narrow" style={{ paddingTop: 56, paddingBottom: 48 }}>
      <p className="eyebrow">MASUK</p>
      <h1>Selamat datang kembali.</h1>
      <p className="lead">Masuk untuk melanjutkan rencana dan riwayat belajarmu.</p>
      <form onSubmit={submit} className="card" style={{ marginTop: 20 }} noValidate>
        <ErrorMessage error={error} />
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input id="login-email" type="email" className="input" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="login-password">Kata sandi</label>
          <input id="login-password" type="password" className="input" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary" disabled={busy || !email || !password}>
          {busy ? 'Memproses…' : 'Masuk'}
        </button>
        <p className="small muted" style={{ marginTop: 14 }}>
          Belum punya akun? <Link to="/daftar">Buat akun gratis</Link>.
        </p>
      </form>
      <div className="card-soft" style={{ marginTop: 18 }}>
        <h3 style={{ marginBottom: 6 }}>Coba tanpa mendaftar</h3>
        <p className="small muted">Mode tamu membuat sesi sementara berisi data latihanmu. Akun tamu dihapus otomatis setelah 7 hari.</p>
        <button className="btn btn-secondary btn-sm" onClick={demo} disabled={busy}>
          Masuk sebagai tamu
        </button>
      </div>
    </main>
  )
}

export function RegisterPage() {
  const { refresh } = useSession()
  const { navigate } = useRouter()
  const toast = useToast()
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [localError, setLocalError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setLocalError('')
    if (password.length < 10) {
      setLocalError('Kata sandi minimal 10 karakter.')
      return
    }
    if (password !== confirm) {
      setLocalError('Konfirmasi kata sandi tidak cocok.')
      return
    }
    if (!agree) {
      setLocalError('Kamu perlu menyetujui pemrosesan data sesuai kebijakan privasi.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await api.register(email.trim(), password, displayName.trim() || undefined)
      await refresh()
      toast('Akun dibuat. Mari susun rencana pertamamu.')
      navigate('/mulai')
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="wrap-narrow" style={{ paddingTop: 56, paddingBottom: 48 }}>
      <p className="eyebrow">BUAT AKUN</p>
      <h1>Mulai dengan akun gratis.</h1>
      <p className="lead">Kami hanya meminta yang diperlukan: email, kata sandi, dan nama tampilan opsional.</p>
      <form onSubmit={submit} className="card" style={{ marginTop: 20 }} noValidate>
        <ErrorMessage error={error} />
        {localError && <Notice tone="danger">{localError}</Notice>}
        <div className="field">
          <label htmlFor="reg-name">Nama tampilan (opsional)</label>
          <input id="reg-name" className="input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={60} autoComplete="nickname" />
        </div>
        <div className="field">
          <label htmlFor="reg-email">Email</label>
          <input id="reg-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="reg-password">Kata sandi</label>
          <input id="reg-password" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={10} autoComplete="new-password" />
          <span className="hint">Minimal 10 karakter. Gunakan kata sandi yang unik untuk layanan ini.</span>
        </div>
        <div className="field">
          <label htmlFor="reg-confirm">Ulangi kata sandi</label>
          <input id="reg-confirm" type="password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} required autoComplete="new-password" />
        </div>
        <div className="checkbox-row" style={{ marginBottom: 14 }}>
          <input id="reg-agree" type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <label htmlFor="reg-agree">
            Saya telah membaca <Link to="/privasi">kebijakan privasi</Link> dan <Link to="/ketentuan">ketentuan penggunaan</Link>, serta setuju data
            belajar saya diproses untuk menjalankan rencana dan progres.
          </label>
        </div>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Membuat akun…' : 'Buat akun'}
        </button>
        <p className="small muted" style={{ marginTop: 14 }}>
          Sudah punya akun? <Link to="/masuk">Masuk</Link>.
        </p>
      </form>
    </main>
  )
}
