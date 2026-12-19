import { useEffect, useRef, type ReactNode } from 'react'
import { ApiClientError } from './api'

export function Spinner({ label = 'Memuat…' }: { label?: string }) {
  return (
    <div className="row" role="status" aria-live="polite" style={{ padding: 24 }}>
      <span className="skeleton" style={{ width: 18, height: 18, borderRadius: '50%' }} aria-hidden="true" />
      <span className="muted small">{label}</span>
    </div>
  )
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'warn' | 'danger' | 'success'; children: ReactNode }) {
  const cls = tone === 'warn' ? 'notice notice-warn' : tone === 'danger' ? 'notice notice-danger' : tone === 'success' ? 'notice notice-success' : 'notice notice-info'
  return (
    <div className={cls} role={tone === 'danger' ? 'alert' : undefined}>
      {children}
    </div>
  )
}

export function ErrorMessage({ error }: { error: unknown }) {
  if (!error) return null
  let message = 'Terjadi kesalahan. Coba lagi.'
  const details: { path: string; message: string }[] = []
  if (error instanceof ApiClientError) {
    message = error.message
    if (error.details?.length) details.push(...error.details)
  } else if (error instanceof Error) {
    message = error.message
  }
  return (
    <div className="notice notice-danger" role="alert">
      <div>
        <strong>{message}</strong>
        {details.length > 0 && (
          <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
            {details.map((d, i) => (
              <li key={i}>{d.message}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onClose, 3600)
    return () => clearTimeout(t)
  }, [message, onClose])
  if (!message) return null
  return (
    <div className="toast" role="status" aria-live="polite">
      {message}
    </div>
  )
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [onClose])
  return (
    <div
      className="modal-scrim"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={ref}>
        <div className="spread" style={{ marginBottom: 10 }}>
          <h2 id="modal-title" style={{ fontSize: '1.35rem', margin: 0 }}>
            {title}
          </h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Tutup dialog">
            Tutup
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {children && <p className="small" style={{ maxWidth: 460, margin: '0 auto 12px' }}>{children}</p>}
      {action}
    </div>
  )
}

export function Badge({ tone, children }: { tone?: 'forest' | 'brass' | 'danger' | 'success'; children: ReactNode }) {
  const cls = tone ? `badge badge-${tone}` : 'badge'
  return <span className={cls}>{children}</span>
}

export function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
}: {
  label: string
  hint?: string
  error?: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div className="field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && (
        <span className="hint" id={`${htmlFor}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
