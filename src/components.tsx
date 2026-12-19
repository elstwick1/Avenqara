import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Compass, FileText, Home, Leaf, LockKeyhole, MoreHorizontal, PanelLeft, Settings, Sprout, X } from 'lucide-react';
import type { LocalState } from './domain';

export type Navigate = (path: string) => void;
export interface PageProps {
  state: LocalState;
  update: (updater: (state: LocalState) => LocalState) => void;
  navigate: Navigate;
  notify: (message: string) => void;
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return <button className="brand-lockup" type="button" onClick={onClick} aria-label="AVENQARA — ke beranda">
    <span className="brand-mark" aria-hidden="true"><span /></span>
    <span className="brand-name">AVENQARA</span>
  </button>;
}

export function DemoPill({ compact = false }: { compact?: boolean }) {
  return <span className={`demo-pill ${compact ? 'compact' : ''}`}><span className="demo-dot" /> Demo lokal</span>;
}

export function PublicHeader({ navigate, current }: { navigate: Navigate; current: string }) {
  const items = [
    ['/metode', 'Metode'], ['/perpustakaan', 'Pustaka'], ['/harga', 'Penawaran'], ['/faq', 'Bantuan'],
  ];
  return <header className="public-header">
    <Brand onClick={() => navigate('/')} />
    <nav className="public-nav" aria-label="Navigasi utama">
      {items.map(([href, label]) => <a key={href} className={current === href || (href === '/perpustakaan' && current.startsWith(href)) ? 'active' : ''} href={href} onClick={e => { e.preventDefault(); navigate(href); }}>{label}</a>)}
    </nav>
    <div className="header-actions">
      <DemoPill compact />
      <button className="button button-small button-dark" onClick={() => navigate('/app')}>Ruang belajar <ArrowRight size={15} /></button>
    </div>
  </header>;
}

const learnerNav = [
  { href: '/app', label: 'Ringkasan', icon: Home },
  { href: '/app/rencana', label: 'Rencana saya', icon: Compass },
  { href: '/app/latihan', label: 'Sesi latihan', icon: BookOpen },
  { href: '/app/murajaah', label: 'Murajaah', icon: Leaf },
  { href: '/app/progres', label: 'Progres', icon: Sprout },
];

export function AppSidebar({ current, navigate, expanded = true }: { current: string; navigate: Navigate; expanded?: boolean }) {
  return <aside className={`app-sidebar ${expanded ? '' : 'sidebar-compact'}`}>
    <div className="sidebar-heading">RUANG SAYA</div>
    {learnerNav.map(({ href, label, icon: Icon }) => {
      const active = current === href || (href === '/app' && current === '/app/');
      return <a className={`sidebar-link ${active ? 'is-active' : ''}`} key={href} href={href} aria-current={active ? 'page' : undefined} onClick={e => { e.preventDefault(); navigate(href); }}>
        <Icon size={17} strokeWidth={1.8} /><span>{label}</span>{href === '/app/murajaah' && <span className="nav-count">•</span>}
      </a>;
    })}
    <div className="sidebar-separator" />
    <a className={`sidebar-link ${current === '/perpustakaan' ? 'is-active' : ''}`} href="/perpustakaan" onClick={e => { e.preventDefault(); navigate('/perpustakaan'); }}><FileText size={17} /><span>Pustaka belajar</span></a>
    <a className={`sidebar-link ${current === '/app/pengaturan' ? 'is-active' : ''}`} href="/app/pengaturan" onClick={e => { e.preventDefault(); navigate('/app/pengaturan'); }}><Settings size={17} /><span>Pengaturan</span></a>
    <div className="sidebar-bottom">
      <div className="sidebar-note"><LockKeyhole size={15} /><p>Data latihan tersimpan hanya di browser ini.</p></div>
      <a className="sidebar-link editor-link" href="/editor" onClick={e => { e.preventDefault(); navigate('/editor'); }}><PanelLeft size={17} /><span>Ruang editor <em>demo</em></span></a>
      <button className="sidebar-profile" onClick={() => navigate('/app/pengaturan')}>
        <span className="profile-initial">A</span><span className="profile-label"><strong>Pembelajar</strong><small>Mode perangkat</small></span><MoreHorizontal size={17} />
      </button>
    </div>
  </aside>;
}

export function AppFrame({ children, current, navigate }: { children: ReactNode; current: string; navigate: Navigate }) {
  return <div className="app-frame">
    <div className="mobile-app-bar"><Brand onClick={() => navigate('/app')} /><div className="mobile-app-actions"><DemoPill compact /><button aria-label="Pengaturan" className="icon-button" onClick={() => navigate('/app/pengaturan')}><Settings size={19} /></button></div></div>
    <AppSidebar current={current} navigate={navigate} />
    <main className="app-main"><div className="app-topline"><div><span className="eyebrow">LANGKAH KECIL, RUTINITAS YANG TUMBUH</span></div><DemoPill /></div>{children}</main>
  </div>;
}

export function Notice({ tone = 'neutral', children, className = '' }: { tone?: 'neutral' | 'warm' | 'success' | 'warning'; children: ReactNode; className?: string }) {
  return <div className={`notice notice-${tone} ${className}`} role={tone === 'warning' ? 'alert' : undefined}>{children}</div>;
}

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="heading-description">{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>;
}

export function SectionLabel({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return <div className="section-label"><h2>{children}</h2>{action}</div>;
}

export function ButtonLink({ children, href, navigate, kind = 'primary', icon = false }: { children: ReactNode; href: string; navigate: Navigate; kind?: 'primary' | 'secondary' | 'text' | 'light'; icon?: boolean }) {
  return <button type="button" className={`button button-${kind}`} onClick={() => navigate(href)}>{children}{icon && <ArrowRight size={16} />}</button>;
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  if (!message) return null;
  return <div className="toast" role="status" aria-live="polite"><Check size={16} /><span>{message}</span><button aria-label="Tutup pemberitahuan" onClick={onClose}><X size={15} /></button></div>;
}

export function IconArrow({ left = false }: { left?: boolean }) { return left ? <ArrowLeft size={16} /> : <ChevronRight size={16} />; }

export function BottomTrust({ navigate }: { navigate: Navigate }) {
  return <div className="bottom-trust"><span><LockKeyhole size={14} /> Data tetap di perangkatmu</span><button onClick={() => navigate('/privasi')}>Baca privasi <ArrowRight size={13} /></button><button onClick={() => navigate('/keamanan-belajar')}>Batas & keamanan <CircleHelp size={13} /></button></div>;
}
