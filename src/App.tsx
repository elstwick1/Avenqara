import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Clock3, Compass, FileText,
  Heart, Leaf, LockKeyhole, Mail, Pause, Play, Plus, RotateCcw,
  Settings, ShieldCheck, Sparkles, Sprout, Trash2, Undo2, X,
} from 'lucide-react';
import {
  createReviewItems, defaultAssets, emptyState, formatDay,
  getDueReviews, makeDailyTasks, makePlan, startOfLocalDay, weekSessionCount,
  type AssetStatus, type LearnerStage, type LocalState, type Preferences, type ReviewItem, type Session,
} from './domain';
import { eraseState, exportState, readState, writeState } from './storage';
import {
  AppFrame, BottomTrust, Brand, ButtonLink, DemoPill, Notice, PageHeading,
  PublicHeader, SectionLabel, Toast, type Navigate, type PageProps,
} from './components';

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navigate: Navigate = target => {
    if (target === path) return;
    window.history.pushState({}, '', target);
    setPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return { path, navigate };
}

function LocalLink({ to, navigate, children, className = '', ...props }: { to: string; navigate: Navigate; children: ReactNode; className?: string; 'aria-label'?: string }) {
  return <a href={to} className={className} onClick={e => { e.preventDefault(); navigate(to); }} {...props}>{children}</a>;
}

function PublicFooter({ navigate }: { navigate: Navigate }) {
  return <footer className="public-footer"><div className="footer-inner">
    <div className="footer-brand"><Brand onClick={() => navigate('/')} /><p>Ruang belajar yang memberi tempat bagi proses<br />untuk tumbuh setahap demi setahap.</p><DemoPill /></div>
    <div className="footer-columns"><div><b>Jelajahi</b><LocalLink to="/metode" navigate={navigate}>Cara belajar</LocalLink><LocalLink to="/perpustakaan" navigate={navigate}>Pustaka</LocalLink><LocalLink to="/harga" navigate={navigate}>Penawaran</LocalLink></div><div><b>Ruang belajar</b><LocalLink to="/app" navigate={navigate}>Ringkasan</LocalLink><LocalLink to="/app/rencana" navigate={navigate}>Rencana saya</LocalLink><LocalLink to="/editor" navigate={navigate}>Ruang editor</LocalLink></div><div><b>Kepercayaan</b><LocalLink to="/privasi" navigate={navigate}>Privasi</LocalLink><LocalLink to="/keamanan-belajar" navigate={navigate}>Batas & keamanan</LocalLink><LocalLink to="/ketentuan" navigate={navigate}>Ketentuan demo</LocalLink></div></div>
  </div><div className="footer-bottom"><span>© AVENQARA · nama kerja, belum mendapat clearance hukum.</span><span>Belajar dengan sadar, tanpa janji yang berlebihan.</span></div></footer>;
}

function App() {
  const { path, navigate } = usePath();
  const [state, setState] = useState<LocalState>(() => readState());
  const [toast, setToast] = useState('');
  const [showReset, setShowReset] = useState(false);
  useEffect(() => { writeState(state); }, [state]);
  const update: PageProps['update'] = updater => setState(current => updater(current));
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 3200); };
  useEffect(() => { document.title = `${routeTitle(path)} · AVENQARA`; }, [path]);
  const page: PageProps = { state, update, navigate, notify };
  const appRoute = path === '/app' || path.startsWith('/app/');
  const onboardingRoute = path === '/mulai';
  const current = path.startsWith('/perpustakaan/') ? '/perpustakaan' : path;
  let view: ReactNode;
  if (path === '/') view = <HomePage {...page} />;
  else if (path === '/metode') view = <MethodPage {...page} />;
  else if (path === '/perpustakaan') view = <LibraryPage {...page} />;
  else if (path.startsWith('/perpustakaan/')) view = <LessonPage {...page} />;
  else if (onboardingRoute) view = <OnboardingPage {...page} />;
  else if (path === '/app' || path === '/app/') view = <DashboardPage {...page} />;
  else if (path === '/app/rencana') view = <PlanPage {...page} />;
  else if (path === '/app/latihan') view = <PracticePage {...page} />;
  else if (path === '/app/murajaah') view = <ReviewPage {...page} />;
  else if (path === '/app/progres') view = <ProgressPage {...page} />;
  else if (path === '/app/pengaturan') view = <SettingsPage {...page} onReset={() => setShowReset(true)} />;
  else if (path === '/editor') view = <EditorPage {...page} />;
  else if (path === '/harga') view = <OfferPage {...page} />;
  else if (path === '/faq') view = <FaqPage {...page} />;
  else if (path === '/bantuan') view = <HelpPage {...page} />;
  else if (path === '/privasi') view = <PolicyPage {...page} kind="privacy" />;
  else if (path === '/ketentuan') view = <PolicyPage {...page} kind="terms" />;
  else if (path === '/keamanan-belajar') view = <PolicyPage {...page} kind="safety" />;
  else view = <NotFound {...page} />;
  return <>
    {appRoute ? <AppFrame current={current} navigate={navigate}>{view}</AppFrame> : <div className="site-shell"><PublicHeader navigate={navigate} current={current} />{view}<PublicFooter navigate={navigate} /></div>}
    <Toast message={toast} onClose={() => setToast('')} />
    {showReset && <Modal title="Hapus progres perangkat ini?" onClose={() => setShowReset(false)}>
      <p>Rencana, catatan sesi, dan kartu murajaah lokal akan dihapus dari browser ini. Tindakan tidak dapat dibatalkan.</p>
      <div className="modal-actions"><button className="button button-secondary" onClick={() => setShowReset(false)}>Batal</button><button className="button button-danger" onClick={() => { eraseState(); setState(emptyState()); setShowReset(false); navigate('/'); notify('Data lokal di perangkat ini telah dihapus.'); }}>Hapus data</button></div>
    </Modal>}
  </>;
}

function routeTitle(path: string) {
  if (path.includes('murajaah')) return 'Murajaah';
  if (path.includes('latihan')) return 'Sesi latihan';
  if (path.includes('rencana')) return 'Rencana';
  if (path.includes('progres')) return 'Progres';
  if (path.includes('pengaturan')) return 'Pengaturan';
  if (path.includes('editor')) return 'Ruang editor';
  if (path.includes('perpustakaan')) return 'Pustaka belajar';
  return 'Ruang belajar';
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return <div className="modal-scrim" role="presentation" onClick={event => { if (event.target === event.currentTarget) onClose(); }}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" aria-label="Tutup" onClick={onClose}><X size={18} /></button><p className="eyebrow">KONFIRMASI DATA</p><h2 id="modal-title">{title}</h2><div className="modal-body">{children}</div></section></div>;
}

function HomePage({ navigate }: PageProps) {
  return <main>
    <section className="hero"><div className="hero-copy"><div className="hero-kicker"><span className="kicker-line" />RUANG UNTUK BERTUMBUH<span className="kicker-line" /></div>
      <h1>Mulai kembali.<br /><em>Dalam ritmemu.</em></h1>
      <p className="hero-lead">Sebuah ruang belajar untuk menyusun langkah kecil, melatih kebiasaan, dan memberi tempat bagi perjalanan hifz yang berkelanjutan.</p>
      <div className="hero-actions"><ButtonLink href="/mulai" navigate={navigate} kind="primary" icon>Susun rencana pertamamu</ButtonLink><ButtonLink href="/metode" navigate={navigate} kind="text">Kenali pendekatannya</ButtonLink></div>
      <div className="hero-footnote"><LockKeyhole size={14} /><span>Mulai tanpa akun · progres hanya di perangkat ini</span></div>
    </div>
    <div className="hero-art" aria-label="Ilustrasi geometris abstrak tentang langkah bertahap" role="img">
      <div className="art-overline">SEBUAH PETA KECIL</div><div className="art-arch"><div className="art-arch-inner"><div className="art-center"><span className="art-rule" /><span className="art-label">HARI INI</span><strong>Satu langkah<br />yang mungkin.</strong><span className="art-rule" /><span className="art-sub">rencana · latihan · tinjau</span></div></div></div>
      <div className="art-marker marker-one"><span>01</span><i /></div><div className="art-marker marker-two"><span>02</span><i /></div><div className="art-caption">tidak perlu terburu-buru</div><div className="art-sun" /></div>
    </section>
    <section className="trust-strip"><div><span className="trust-number">01</span><p><b>Jelas, tidak berlebihan</b><small>Langkah yang bisa kamu atur ulang.</small></p></div><div><span className="trust-number">02</span><p><b>Dirancang untuk kembali</b><small>Istirahat bukan kehilangan progres.</small></p></div><div><span className="trust-number">03</span><p><b>Privasi lebih dulu</b><small>Data latihan tetap pada perangkat ini.</small></p></div></section>
    <section className="home-method content-width"><div className="home-method-intro"><p className="eyebrow">SISTEM PERJALANAN HIFZ · KONSEP AWAL</p><h2>Belajar adalah sebuah perjalanan,<br /><em>bukan hitungan hari.</em></h2><p>Rangkaian orientasi, rencana, sesi, tinjau, dan refleksi yang bisa mengikuti hidupmu. Kurikulum ini masih konsep awal—bukan metode tervalidasi.</p><ButtonLink href="/metode" navigate={navigate} kind="text" icon>Lihat alur belajar</ButtonLink></div>
      <div className="journey-list">{[['01','Orientasi','Menamai titik awal dan waktu yang tersedia.'],['02','Persiapan','Memilih target latihan dengan batas yang wajar.'],['03','Latihan','Mencatat proses, bukan menilai ketepatan bacaan.'],['04','Tinjau & kembali','Menjadwalkan ulang atau mulai lagi tanpa rasa bersalah.']].map(([n,t,d])=><div key={n} className="journey-item"><span className="journey-number">{n}</span><div><h3>{t}</h3><p>{d}</p></div><span className="journey-tail" /></div>)}</div>
    </section>
    <section className="home-resource"><div className="content-width resource-inner"><div><p className="eyebrow">PUSTAKA BELAJAR</p><h2>Catatan yang memberi<br />ruang untuk berpikir.</h2><p>Materi perencanaan umum, disimpan sebagai contoh produk yang belum ditinjau pendidik.</p><ButtonLink href="/perpustakaan" navigate={navigate} kind="secondary" icon>Jelajahi pustaka</ButtonLink></div><div className="resource-preview"><div className="resource-preview-top"><span className="doc-chip">CATATAN 01</span><span>01 / 04</span></div><div className="preview-rule"/><p className="preview-small">PERENCANAAN · CONTOH DRAF</p><h3>Waktu yang tersedia,<br />bukan yang kita bayangkan.</h3><div className="preview-lines"><i/><i/><i/></div><span className="preview-seal">AV / DEMO</span></div></div></section>
    <section className="closing-cta content-width"><div className="closing-ornament"><span /><span /></div><div><p className="eyebrow">LANGKAH PERTAMA</p><h2>Sisakan ruang<br /><em>untuk memulai.</em></h2><p>Susun jadwal sederhana dan ubah kapan pun kamu membutuhkannya.</p></div><ButtonLink href="/mulai" navigate={navigate} kind="primary" icon>Mulai menyusun</ButtonLink></section>
    <div className="home-disclaimer content-width"><Notice tone="warning"><ShieldCheck size={17}/><span>Ini adalah produk pembelajaran yang masih berupa demo. Tidak ada ayat, terjemahan, audio, atau panduan tajwid yang ditampilkan. Konten agama memerlukan sumber terverifikasi dan tinjauan pendidik yang kompeten.</span></Notice></div>
  </main>;
}

function MethodPage({ navigate }: PageProps) {
  const steps = [
    ['01','Orientasi','Kenali titik awal, pengalaman dan waktu yang benar-benar tersedia. Refleksi ini bersifat mandiri, bukan penilaian kemampuan.'],
    ['02','Persiapkan','Pilih target latihan dan sumber belajar yang telah kamu verifikasi secara terpisah. Aplikasi ini tidak menyediakan teks Quran atau menentukan mushaf.'],
    ['03','Latih','Gunakan sesi terstruktur dan catat waktu serta refleksi secara lokal. Selesai mencatat tidak berarti pelafalan atau hafalan telah diperiksa.'],
    ['04','Hubungkan & tinjau','Susun item tinjau yang kamu kelola. Jeda pengingat dapat diubah dan belum divalidasi sebagai metode universal.'],
    ['05','Pulih & refleksikan','Jika ritmemu berubah, sesuaikan target. Riwayat tidak hilang ketika kamu beristirahat.'],
  ];
  return <main className="plain-page"><div className="page-hero narrow"><p className="eyebrow">METODE BELAJAR · KERANGKA AWAL</p><h1>Langkah terarah,<br /><em>ruang untuk bertumbuh.</em></h1><p>Hifz Journey System adalah nama kerja bagi konsep perjalanan belajar di Avenqara. Ia belum menjadi kurikulum tervalidasi atau nasihat agama.</p><div className="page-hero-links"><ButtonLink href="/mulai" navigate={navigate} kind="primary" icon>Susun rencana</ButtonLink><DemoPill /></div></div>
    <div className="method-flow content-width">{steps.map(([n,title,body])=><article className="method-step" key={n}><span className="step-orbit">{n}</span><div><h2>{title}</h2><p>{body}</p></div><span className="method-check"><Check size={17}/></span></article>)}</div>
    <div className="content-width method-footer"><Notice tone="warm"><Sparkles size={17}/><div><b>Yang sudah dan belum dapat dilakukan</b><p>Prototype dapat menyimpan jadwal, catatan sesi, dan kartu review pada browser ini. Belum ada sumber Quran terverifikasi, kurikulum yang direview, pengajar, akun, sinkronisasi, atau bukti efektivitas. Tinjau keamanan belajar sebelum menggunakan produk.</p></div></Notice><div className="method-cta"><ButtonLink href="/keamanan-belajar" navigate={navigate} kind="text" icon>Batas & keamanan belajar</ButtonLink><ButtonLink href="/perpustakaan" navigate={navigate} kind="secondary">Lihat materi contoh</ButtonLink></div></div>
  </main>;
}

function LibraryPage({ state, navigate }: PageProps) {
  return <main className="plain-page"><div className="page-hero narrow"><p className="eyebrow">PUSTAKA · {state.assets.length} CONTOH MATERI</p><h1>Belajar dari hal-hal<br /><em>yang terasa mungkin.</em></h1><p>Materi berikut adalah konten produk fiktif untuk menunjukkan alur pustaka. Belum ada satu pun yang ditinjau edukator, bersumber dari Quran, atau dimaksudkan sebagai nasihat keagamaan.</p><Notice tone="warning"><FileText size={17}/><span>Seluruh kartu berstatus draf dan belum ditinjau. Bukan bahan belajar agama siap pakai.</span></Notice></div>
    <div className="library-grid content-width">{state.assets.map((asset, i)=><article className="library-card" key={asset.id}><div className={`library-art art-${i % 4}`}><span>{String(i+1).padStart(2,'0')}</span><div className="library-lines"><i/><i/><i/></div><span className="library-stamp">DRAF</span></div><div className="library-card-body"><div className="meta-row"><span>{asset.stage}</span><span className="status-label status-draft">Belum ditinjau</span></div><h2>{asset.title}</h2><p>{asset.description}</p><LocalLink to={`/perpustakaan/${asset.id}`} navigate={navigate} className="inline-arrow">Lihat detail <ArrowRight size={15}/></LocalLink></div></article>)}</div>
    <div className="content-width method-footer"><div className="rights-note"><LockKeyhole size={16}/><span>Provenance, izin penggunaan dan reviewer ditampilkan sebagai metadata contoh. Selalu periksa detail sebelum memakai materi.</span></div></div>
  </main>;
}

function LessonPage({ state, navigate }: PageProps) {
  const id = window.location.pathname.split('/').pop() ?? '';
  const asset = state.assets.find(item => item.id === id);
  if (!asset) return <NotFound navigate={navigate} />;
  return <main className="plain-page lesson-page"><div className="lesson-top content-width"><button className="back-link" onClick={() => navigate('/perpustakaan')}><ArrowLeft size={15}/> Kembali ke pustaka</button><DemoPill/></div><article className="lesson-article"><p className="eyebrow">{asset.stage.toUpperCase()} · MATERI {asset.version.toString().padStart(2,'0')}</p><div className="lesson-title-line"><h1>{asset.title}</h1><span className="status-label status-draft">Draf · belum ditinjau</span></div><p className="lesson-deck">{asset.description}</p><div className="lesson-source"><div><small>SUMBER</small><b>{asset.source}</b></div><div><small>HAK PENGGUNAAN</small><b>{asset.license}</b></div><div><small>EDUKATOR PENINJAU</small><b>{asset.reviewer}</b></div></div><Notice tone="warning"><ShieldCheck size={18}/><span>Isi fiktif untuk demonstrasi. Bukan teks atau terjemahan Quran, panduan tajwid, fatwa, atau materi yang sudah memperoleh penilaian ahli.</span></Notice><div className="lesson-body">{asset.body.map((paragraph,i)=><div className="lesson-paragraph" key={i}><span>{String(i+1).padStart(2,'0')}</span><p>{paragraph}</p></div>)}</div><section className="lesson-correction"><h2>Menemukan masalah pada materi?</h2><p>Sampaikan jenis koreksi melalui formulir bantuan. Belum ada pengiriman otomatis dalam mode demo.</p><ButtonLink href="/bantuan" navigate={navigate} kind="secondary">Buka bantuan</ButtonLink></section></article></main>;
}

function OnboardingPage({ update, navigate, notify }: PageProps) {
  const [stage, setStage] = useState<LearnerStage>('baru');
  const [minutes, setMinutes] = useState(15);
  const [days, setDays] = useState<number[]>([1, 3, 5]);
  const [goal, setGoal] = useState('Membangun ritme latihan yang terasa mungkin');
  const [consent, setConsent] = useState(true);
  const toggleDay = (day: number) => setDays(existing => existing.includes(day) ? existing.filter(d => d !== day) : [...existing, day].sort());
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!days.length) { notify('Pilih setidaknya satu hari, atau pilih langkah berikutnya yang kamu sukai.'); return; }
    const preferences: Preferences = { stage, minutesPerSession: minutes, daysPerWeek: days, goal: goal.trim(), consentLocal: consent };
    if (!consent) { notify('Untuk menyimpan rencana dan progres di perangkat ini, persetujuan lokal diperlukan.'); return; }
    update(prev => ({ ...prev, preferences, plan: makePlan(preferences), audit: [...prev.audit, { id: crypto.randomUUID(), at: new Date().toISOString(), message: 'Rencana awal dibuat di perangkat lokal.' }] }));
    navigate('/app'); notify('Rencana lokalmu sudah disusun. Kamu bisa mengubahnya kapan saja.');
  }
  return <main className="onboarding-main"><div className="onboarding-sidebar"><div><span className="onboarding-count">MULAI · 01 / 01</span><h1>Rencana yang<br /><em>cukup ringan.</em></h1><p>Kami akan menyusun kerangka mingguan sederhana—bukan target hasil atau tenggat hafalan.</p><div className="onboard-safety"><LockKeyhole size={15}/><span>Tanpa akun. Data tersimpan di browser ini saja.</span></div></div><button className="back-link onboarding-back" onClick={() => navigate('/') }><ArrowLeft size={15}/> Kembali ke beranda</button></div>
    <form className="onboarding-form" onSubmit={submit}><DemoPill/><p className="eyebrow">RITMEMU SENDIRI</p><h2>Mulai dari yang<br />memang tersedia.</h2><p className="form-intro">Preferensi dapat diubah kapan pun. Aplikasi ini tidak mengukur kualitas bacaan maupun menentukan capaian hafalan.</p>
      <fieldset><legend>Di tahap mana kamu berada?</legend><div className="choice-cards">{[['baru','Baru memulai','Ingin mengenal rutinitas kecil'],['mulai-kembali','Memulai kembali','Melanjutkan setelah jeda'],['sudah-berjalan','Sudah berjalan','Ingin menata sesi yang ada']].map(([value,label,desc])=><label className={`choice-card ${stage===value?'chosen':''}`} key={value}><input type="radio" name="stage" value={value} checked={stage===value} onChange={() => setStage(value as LearnerStage)}/><span className="choice-dot"/><span><b>{label}</b><small>{desc}</small></span></label>)}</div></fieldset>
      <div className="form-columns"><label className="field-label">Waktu nyaman per sesi <select value={minutes} onChange={e => setMinutes(Number(e.target.value))}><option value={10}>10 menit</option><option value={15}>15 menit</option><option value={20}>20 menit</option><option value={30}>30 menit</option></select><small>Pilihan ini hanya membagi waktu, bukan rekomendasi untuk semua orang.</small></label><label className="field-label">Fokus awal <input maxLength={72} value={goal} onChange={e => setGoal(e.target.value)} required/><small>Deskripsi pribadi tersimpan lokal. Hindari informasi sensitif.</small></label></div>
      <fieldset><legend>Hari yang mungkin cocok</legend><div className="weekday-picker">{[0,1,2,3,4,5,6].map(day=><label className={days.includes(day)?'picked':''} key={day}><input type="checkbox" checked={days.includes(day)} onChange={() => toggleDay(day)}/><span>{formatDay(day)}</span></label>)}</div><small className="field-hint">Rencana fleksibel. Tidak ada penalti jika hari pilihan berubah.</small></fieldset>
      <label className="consent-row"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}/><span>Saya setuju menyimpan preferensi rencana dan catatan latihan secara lokal di browser ini. Saya dapat mengunduh atau menghapus data kapan saja.</span></label>
      <button className="button button-dark onboarding-submit" type="submit">Buat rencana di perangkat ini <ArrowRight size={16}/></button><small className="hypothesis-note">Pengguna dewasa pemula, mulai kembali, atau sibuk adalah hipotesis awal, belum hasil validasi.</small>
    </form></main>;
}

function DashboardPage({ state, navigate }: PageProps) {
  const due = getDueReviews(state.reviews);
  const weekCount = weekSessionCount(state.sessions);
  const today = startOfLocalDay();
  const displayDate = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }).format(today);
  const tasks = state.preferences ? makeDailyTasks(state.preferences) : [];
  const hasTodayPlan = !!state.plan?.active && tasks.some(t => t.today);
  const completedToday = state.sessions.some(s => startOfLocalDay(new Date(s.completedAt)).getTime() === today.getTime());
  const greeting = state.preferences?.stage === 'mulai-kembali' ? 'Selamat datang kembali.' : 'Ruangmu sudah menunggu.';
  return <div className="dashboard-page"><PageHeading eyebrow={displayDate.toUpperCase()} title={greeting} description="Tidak ada target yang harus dikejar. Lihat satu langkah yang terasa pas untuk hari ini." action={<button className="button button-secondary" onClick={() => navigate('/app/rencana')}><Settings size={15}/> Atur ritme</button>}/>
    {!state.plan ? <section className="onboarding-prompt"><div className="prompt-icon"><Compass size={22}/></div><div className="prompt-copy"><span className="eyebrow">BELUM ADA RENCANA AKTIF</span><h2>Ritmemu dimulai dari dirimu.</h2><p>Pilih tahap belajar, waktu yang tersedia, dan hari yang terasa mungkin. Semua pilihan bisa disesuaikan kembali.</p><ButtonLink href="/mulai" navigate={navigate} kind="primary" icon>Susun rencana pertama</ButtonLink></div><div className="prompt-decoration">01<span>LANGKAH</span></div></section> : <>
      {!state.plan.active && <Notice tone="warm"><Pause size={16}/><span>Rencana sedang dijeda. Tidak ada tanggal yang perlu dikejar. {<button className="notice-action" onClick={() => navigate('/app/rencana')}>Atur kembali</button>}</span></Notice>}
      <div className="dashboard-grid"><section className="next-action-card"><div className="next-action-top"><span className="eyebrow"><span className="pulse"/> LANGKAH BERIKUTNYA</span><span className="date-tag">{displayDate}</span></div>{!state.plan.active ? <div className="next-action-main"><h2>Kamu boleh mulai lagi<br /><em>saat siap.</em></h2><p>Ritme dapat diperbarui tanpa menghapus catatanmu.</p><ButtonLink href="/app/rencana" navigate={navigate} kind="primary" icon>Tinjau rencana</ButtonLink></div> : completedToday ? <div className="next-action-main"><span className="completion-check"><Check size={20}/></span><h2>Langkah hari ini<br /><em>sudah tercatat.</em></h2><p>Sesi yang selesai tetap berupa catatan kegiatan pribadi, bukan penilaian hafalan.</p><button className="inline-arrow" onClick={() => navigate('/app/progres')}>Lihat refleksi <ArrowRight size={15}/></button></div> : hasTodayPlan ? <div className="next-action-main"><p className="step-number">BAGIAN {Math.max(1, weekCount+1).toString().padStart(2,'0')} · {state.preferences?.minutesPerSession} MENIT</p><h2>Satu sesi latihan,<br /><em>tanpa terburu-buru.</em></h2><p>{state.preferences?.goal}</p><ButtonLink href="/app/latihan" navigate={navigate} kind="primary" icon>Mulai sesi hari ini</ButtonLink></div> : <div className="next-action-main"><p className="step-number">RUANG TANPA JADWAL</p><h2>Hari ini bisa menjadi<br /><em>hari istirahat.</em></h2><p>Langkah terjadwalmu berikutnya akan muncul di rencana. Kamu tetap bisa memilih sesi secara mandiri.</p><ButtonLink href="/app/latihan" navigate={navigate} kind="secondary" icon>Mulai sesi kapan saja</ButtonLink></div>}<div className="next-action-footer"><span><LockKeyhole size={13}/> Kemajuan hanya dicatat di browser lokal</span><span>01 — 04</span></div></section>
        <section className="weekly-card"><div className="card-topline"><span className="eyebrow">RITME MINGGU INI</span><button aria-label="Buka rencana mingguan" className="circle-link" onClick={() => navigate('/app/rencana')}><ArrowUpRight size={16}/></button></div><div className="week-figure">{weekCount}<small> sesi tercatat</small></div><div className="mini-week">{Array.from({length:7},(_,offset)=>{const day=(offset+1)%7; const selected=state.preferences?.daysPerWeek.includes(day); return <div key={day} className={`mini-day ${selected?'scheduled':''}`}><span>{formatDay(day).slice(0,1)}</span><i className={state.sessions.some(s=>new Date(s.completedAt).getDay()===day)?'done':''}/></div>;})}</div><p className="card-caption">Aktivitas yang kamu catat. Bukan ukuran capaian atau kualitas bacaan.</p><button className="text-button" onClick={() => navigate('/app/rencana')}>Buka rencana <ArrowRight size={14}/></button></section></div>
      <section className="dashboard-lower"><div><SectionLabel action={<button className="text-button" onClick={() => navigate('/app/murajaah')}>Lihat semua <ArrowRight size={13}/></button>}>Yang dijadwalkan untuk ditinjau</SectionLabel>{due.length ? <div className="due-peek">{due.slice(0,2).map(item=><DueRow key={item.id} item={item} onClick={() => navigate('/app/murajaah')}/>)}</div> : <div className="empty-mini"><span className="empty-icon"><Leaf size={17}/></span><p>Belum ada tinjauan yang jatuh tempo.<br/><small>Setelah sesi, kartu tinjau muncul sebagai pengingat yang bisa kamu ubah.</small></p></div>}</div>
        <div className="restart-card"><span className="restart-icon"><Heart size={17}/></span><p className="eyebrow">JIKA RITME BERUBAH</p><h3>Istirahat adalah<br />bagian dari proses.</h3><p>Ubah jadwal dan mulai kembali ketika kamu siap.</p><button className="inline-arrow" onClick={() => navigate('/app/rencana')}>Sesuaikan ritme <ArrowRight size={15}/></button></div></section>
      </>}
    <BottomTrust navigate={navigate}/></div>;
}

function DueRow({ item, onClick }: { item: ReviewItem; onClick: () => void }) {
  const dueText = new Intl.DateTimeFormat('id-ID', { day:'numeric', month:'short' }).format(new Date(item.dueAt));
  return <button className="due-row" onClick={onClick}><span className="due-item-icon"><RotateCcw size={16}/></span><span className="due-text"><b>{item.title}</b><small>{item.status === 'rescheduled' ? 'Dijadwalkan ulang' : 'Pengingat tinjau'} · bukan penilaian hafalan</small></span><span className="due-date">{dueText}</span><ChevronRight size={15}/></button>;
}

function PlanPage({ state, update, navigate, notify }: PageProps) {
  const pref = state.preferences;
  const [editDays, setEditDays] = useState(pref?.daysPerWeek ?? [1,3,5]);
  const [editMinutes, setEditMinutes] = useState(pref?.minutesPerSession ?? 15);
  const tasks = pref ? makeDailyTasks(pref) : [];
  function toggle(day:number) { setEditDays(prev=>prev.includes(day)?prev.filter(x=>x!==day):[...prev,day].sort()); }
  function save() {
    if (!pref) { navigate('/mulai'); return; }
    if (!editDays.length) { notify('Pilih setidaknya satu hari untuk ritmemu.'); return; }
    const next = { ...pref, daysPerWeek: editDays, minutesPerSession: editMinutes };
    update(prev=>({...prev, preferences:next, plan:prev.plan?{...prev.plan,weeklyTarget:editDays.length}:makePlan(next)}));
    notify('Rencana disesuaikan dan tersimpan di browser ini.');
  }
  return <div className="inner-page"><PageHeading eyebrow="PERJALANANMU" title="Rencana yang bisa berubah." description="Usulan jadwal ini mengikuti preferensimu. Tidak ada tenggat atau target hasil yang mengikat." action={state.plan ? <span className={`state-chip ${state.plan.active?'state-live':'state-paused'}`}>{state.plan.active?'● Aktif':'Ⅱ Dijeda'}</span> : undefined}/>
    {!pref ? <EmptyState icon={<Compass size={21}/>} title="Rencana belum disusun" text="Mulai dengan memilih hari dan waktu yang terasa mungkin." action={<ButtonLink href="/mulai" navigate={navigate} kind="primary" icon>Susun rencana</ButtonLink>}/> : <>
      <Notice tone="warm"><Sparkles size={16}/><span>Jadwal mingguan berikut adalah pola yang kamu pilih sendiri. Interval murajaah merupakan setelan eksperimen, bukan rekomendasi universal atau bukti retensi.</span></Notice>
      <div className="plan-overview"><div><span className="eyebrow">LANGKAH MINGGUAN</span><strong>{editDays.length} <small>hari yang kamu pilih</small></strong></div><div><span className="eyebrow">WAKTU PER SESI</span><strong>{editMinutes} <small>menit sebagai pengingat</small></strong></div><div><span className="eyebrow">TAHAP SAAT INI</span><strong className="stage-readable">{stageLabel(pref.stage)}</strong></div></div>
      <section className="schedule-card"><SectionLabel action={<span className="small-muted">Bisa diubah kapan pun</span>}>Ritme mingguan</SectionLabel><div className="week-select">{[0,1,2,3,4,5,6].map(day=><label key={day} className={`week-select-day ${editDays.includes(day)?'selected':''}`}><input type="checkbox" checked={editDays.includes(day)} onChange={()=>toggle(day)}/><span>{formatDay(day,false)}</span><i>{editDays.includes(day)?<Check size={15}/>:<span/>}</i></label>)}</div><div className="schedule-options"><label className="field-label">Pengingat waktu sesi<select value={editMinutes} onChange={e=>setEditMinutes(Number(e.target.value))}><option value={10}>10 menit</option><option value={15}>15 menit</option><option value={20}>20 menit</option><option value={30}>30 menit</option></select></label><button className="button button-secondary" onClick={save}>Simpan perubahan</button></div></section>
      <section className="week-table"><SectionLabel>Rencana tujuh hari ke depan</SectionLabel>{tasks.length ? tasks.map(task=><div className={`week-table-row ${task.today?'row-today':''}`} key={task.day}><span className="week-date">{new Intl.DateTimeFormat('id-ID',{weekday:'short',day:'numeric',month:'short'}).format(task.date)}</span><span className={`week-status ${task.today?'is-next':''}`}>{task.today?'Sesuai ritmemu': 'Hari latihan yang kamu pilih'}</span><span className="row-duration"><Clock3 size={13}/>{pref.minutesPerSession} mnt</span></div>) : <p className="muted-pad">Belum ada hari rencana.</p>}</section>
      <div className="plan-ctas"><button className="text-button" onClick={()=>navigate('/app/latihan')}>Mulai sesi kapan saja <ArrowRight size={14}/></button><button className="text-button" onClick={()=>{update(prev=>({...prev,plan:prev.plan?{...prev.plan,active:!prev.plan.active}:null}));notify(state.plan?.active?'Rencanamu dijeda tanpa kehilangan riwayat.':'Rencanamu dilanjutkan.');}}>{state.plan?.active?<><Pause size={14}/> Jeda rencana</>:<><Play size={14}/> Lanjutkan rencana</>}</button></div>
    </>}
    <BottomTrust navigate={navigate}/></div>;
}
function stageLabel(stage: LearnerStage){return stage==='baru'?'Baru memulai':stage==='mulai-kembali'?'Mulai kembali':'Sudah berjalan';}

function PracticePage({ state, update, navigate, notify }: PageProps) {
  const [checks,setChecks]=useState<boolean[]>([false,false,false]);
  const [note,setNote]=useState('');
  const [finished,setFinished]=useState(false);
  const [kind,setKind]=useState<'baru'|'murajaah'>('baru');
  const doneCount=checks.filter(Boolean).length;
  function complete() {
    if(doneCount!==checks.length){notify('Tandai langkah sesi atau pilih “catat sebagai selesai” setelah kamu siap.');return;}
    if(finished)return;
    const session:Session={id:crypto.randomUUID(),completedAt:new Date().toISOString(),kind,minutes:state.preferences?.minutesPerSession??15,note:note.trim(),title:`Sesi mandiri · ${new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short'}).format(new Date())}`};
    update(prev=>({...prev,sessions:[session,...prev.sessions],reviews:[...prev.reviews,...createReviewItems(session)]}));
    setFinished(true);notify('Sesi tercatat di browser ini. Catatan kegiatan tidak memverifikasi kualitas hafalan.');
  }
  const steps=['Siapkan bahan belajar dari sumber yang kamu verifikasi sendiri.','Tentukan bagian sesi yang terasa terjangkau hari ini.','Tutup sesi dengan mencatat satu hal yang ingin kamu tinjau kembali.'];
  return <div className="inner-page"><button className="back-link" onClick={()=>navigate('/app')}><ArrowLeft size={14}/> Kembali ke ringkasan</button><PageHeading eyebrow="SESI PRAKTIK" title={finished?'Sesi selesai dicatat.':'Berada di sesi, sepenuhnya.'} description="Gunakan bahan belajar pilihanmu sendiri. Produk ini tidak memuat teks Quran, merekam suara, ataupun menilai ketepatan bacaan."/>
    {finished?<section className="session-finished"><div className="finish-symbol"><Check size={25}/></div><p className="eyebrow">AKTIVITAS TERSIMPAN LOKAL</p><h2>Terima kasih telah<br /><em>memberi ruang.</em></h2><p>Pengingat tinjau dibuat dari pilihan jadwal produk. Ia bukan metode tervalidasi atau bukti bahwa hafalan telah tersimpan.</p><div className="finish-actions"><ButtonLink href="/app/murajaah" navigate={navigate} kind="primary" icon>Lihat murajaah</ButtonLink><ButtonLink href="/app/progres" navigate={navigate} kind="secondary">Lihat progres</ButtonLink></div></section>:<>
      <div className="session-panel"><div className="session-panel-top"><div><span className="eyebrow">SESI {new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long'}).format(new Date()).toUpperCase()}</span><h2>Latihan mandiri</h2></div><span className="duration-badge"><Clock3 size={15}/>{state.preferences?.minutesPerSession??15} menit</span></div>
        <div className="session-category"><span className="eyebrow">JENIS SESI</span><div className="segmented-control"><button className={kind==='baru'?'selected':''} onClick={()=>setKind('baru')} type="button">Latihan baru</button><button className={kind==='murajaah'?'selected':''} onClick={()=>setKind('murajaah')} type="button">Murajaah</button></div></div>
        <div className="session-steps">{steps.map((step,index)=><label className={`session-step ${checks[index]?'step-done':''}`} key={step}><input type="checkbox" checked={checks[index]} onChange={e=>setChecks(prev=>prev.map((value,i)=>i===index?e.target.checked:value))}/><span className="session-checkbox">{checks[index]?<Check size={15}/>:<span>{index+1}</span>}</span><span className="step-copy"><b>{['Persiapkan dengan sadar','Pilih target yang cukup','Tutup dengan refleksi'][index]}</b><small>{step}</small></span></label>)}</div>
        <label className="field-label session-note">Catatan pribadi <textarea maxLength={280} value={note} onChange={e=>setNote(e.target.value)} placeholder="Opsional. Hindari menuliskan informasi pribadi sensitif." rows={3}/><small>{note.length}/280 · Disimpan di perangkat ini saja, tidak dikirim.</small></label>
        <div className="session-bottom"><span>{doneCount} dari {checks.length} langkah dicentang</span><button className="button button-dark" onClick={complete}>Catat sesi selesai <CheckCircle2 size={16}/></button></div>
      </div><Notice tone="warning"><ShieldCheck size={17}/><span>Menandai sesi selesai hanya mencatat proses. Ini bukan verifikasi hafalan, makhraj, tajwid, atau mutu bacaan. Bimbingan pendidik tetap penting.</span></Notice>
    </>}<BottomTrust navigate={navigate}/></div>;
}

function ReviewPage({ state, update, notify, navigate }: PageProps) {
  const due=getDueReviews(state.reviews);
  const upcoming=state.reviews.filter(r=>r.status!=='done'&&new Date(r.dueAt)>startOfLocalDay());
  function markDone(id:string){update(prev=>({...prev,reviews:prev.reviews.map(r=>r.id===id?{...r,status:'done'}:r)}));notify('Aktivitas tinjau dicatat. Tidak ada penilaian akurasi.');}
  function reschedule(item:ReviewItem, days:number){const when=new Date(item.dueAt);when.setDate(when.getDate()+days);update(prev=>({...prev,reviews:prev.reviews.map(r=>r.id===item.id?{...r,status:'rescheduled',dueAt:when.toISOString()}:r)}));notify(`Pengingat dijadwalkan ulang ${days} hari.`);}
  return <div className="inner-page"><PageHeading eyebrow="TINJAU & ULANGI" title="Berikan ruang untuk kembali." description="Kartu berikut membantu mengingatkan item sesi yang kamu catat. Tak satu pun kartu menilai isi bacaan atau retensi." action={<div className="review-count"><strong>{due.length}</strong><span>jatuh tempo</span></div>}/>
    {!state.reviews.length ? <EmptyState icon={<RotateCcw size={21}/>} title="Ruang tinjau akan terisi nanti" text="Setelah sesi latihan, pengingat ulangan dengan jadwal produk akan muncul di sini. Kamu tidak perlu membuat sesi baru untuk menjelajahi produk." action={<ButtonLink href="/app/latihan" navigate={navigate} kind="primary" icon>Mulai sesi latihan</ButtonLink>}/> : <>
    <Notice tone="warm"><Clock3 size={16}/><span>Jadwal demo: pengingat pada hari ke-1, 3, dan 7 setelah sesi latihan. Ini pengaturan eksperimen untuk prototipe, bukan rentang belajar yang disarankan bagi semua orang.</span></Notice>
    <section className="review-section"><SectionLabel action={<span className="small-muted">{due.length} pengingat</span>}>Saatnya ditinjau</SectionLabel>{due.length?<div className="review-card-list">{due.map((item,i)=><ReviewCard item={item} key={item.id} index={i+1} onComplete={()=>markDone(item.id)} onReschedule={days=>reschedule(item,days)}/>)}</div>:<div className="empty-mini review-empty"><span className="empty-icon"><Check size={17}/></span><p>Tidak ada kartu yang jatuh tempo sekarang.<br/><small>Pengingat berikutnya tampil sesuai jadwal lokal.</small></p></div>}</section>
    <section className="review-section upcoming-section"><SectionLabel action={<span className="small-muted">{upcoming.length} akan datang</span>}>Pengingat berikutnya</SectionLabel>{upcoming.length ? upcoming.sort((a,b)=>a.dueAt.localeCompare(b.dueAt)).slice(0,8).map(item=><DueRow key={item.id} item={item} onClick={()=>notify('Kartu ini belum jatuh tempo; kamu dapat meninjau jadwal di atas.')}/>) : <p className="muted-pad">Belum ada pengingat berikutnya.</p>}</section></>}
    <BottomTrust navigate={navigate}/></div>;
}
function ReviewCard({item,index,onComplete,onReschedule}:{item:ReviewItem;index:number;onComplete:()=>void;onReschedule:(days:number)=>void}){
  const [open,setOpen]=useState(false);
  return <article className="review-card"><div className="review-index">{String(index).padStart(2,'0')}</div><div className="review-body"><span className="eyebrow">ITEM CATATAN DIRI</span><h3>{item.title}</h3><p>Pengingat aktivitas · tidak menilai hafalan</p></div><div className="review-actions"><button className="button button-small button-dark" onClick={onComplete}>Catat tinjau <Check size={14}/></button><div className="reschedule-control"><button className="reschedule-toggle" aria-expanded={open} onClick={()=>setOpen(!open)}>Jadwal ulang <ChevronDown size={14}/></button>{open&&<div className="reschedule-menu">{[1,2,7].map(day=><button key={day} onClick={()=>{onReschedule(day);setOpen(false)}}>Dalam {day} {day===1?'hari':'hari'}</button>)}</div>}</div></div></article>;
}

function ProgressPage({state,navigate}:PageProps){
  const weeks=Array.from({length:4},(_,i)=>{
    const end=new Date();end.setDate(end.getDate()-i*7);
    const start=new Date(end);start.setDate(end.getDate()-6);start.setHours(0,0,0,0);
    return {label:i===0?'Minggu ini':`Pekan ${4-i}`,count:state.sessions.filter(s=>{const d=new Date(s.completedAt);return d>=start&&d<=end}).length};
  }).reverse();
  const max=Math.max(1,...weeks.map(w=>w.count));
  const reviewCount=state.reviews.filter(r=>r.status==='done').length;
  const minutes=state.sessions.reduce((sum,s)=>sum+s.minutes,0);
  return <div className="inner-page"><PageHeading eyebrow="REFLEKSI, BUKAN PENILAIAN" title="Perjalananmu, dalam catatan." description="Data berikut merekam aktivitas yang kamu masukkan sendiri. Jumlah sesi bukan bukti penguasaan, kualitas bacaan, atau retensi." action={<button className="button button-secondary" onClick={()=>navigate('/app/pengaturan')}><Settings size={15}/> Data & privasi</button>}/>
    {!state.sessions.length?<EmptyState icon={<Sprout size={21}/>} title="Catatanmu akan muncul di sini" text="Setelah sesi dicatat, kamu dapat melihat riwayat lokal sederhana. Tidak ada skor atau peringkat." action={<ButtonLink href="/app/latihan" navigate={navigate} kind="primary" icon>Mulai sesi mandiri</ButtonLink>}/>:<>
      <div className="progress-stat-grid"><StatCard icon={<BookOpen size={18}/>} label="Sesi tercatat" value={`${state.sessions.length}`} sub="aktivitas yang kamu catat"/><StatCard icon={<RotateCcw size={18}/>} label="Sesi tinjau" value={`${reviewCount}`} sub="tanpa penilaian isi bacaan"/><StatCard icon={<Clock3 size={18}/>} label="Waktu yang dicatat" value={`${minutes}`} sub="menit · catatan pribadi"/></div>
      <section className="progress-chart-card"><SectionLabel action={<span className="small-muted">empat pekan terakhir</span>}>Kebiasaan yang terlihat</SectionLabel><div className="bar-chart">{weeks.map(w=><div className="bar-col" key={w.label}><span className="bar-value">{w.count||''}</span><div className="bar-track"><span style={{height:`${Math.max(w.count?16:0,(w.count/max)*100)}%`}} className={w.label==='Minggu ini'?'bar-current':''}/></div><small>{w.label}</small></div>)}</div><p className="chart-caption">Skala menunjukkan jumlah catatan sesi, bukan mutu, jumlah hafalan, atau hasil belajar.</p></section>
      <section className="history-section"><SectionLabel action={<span className="small-muted">terbaru lebih dulu</span>}>Riwayat lokal</SectionLabel>{state.sessions.slice(0,12).map(session=><div className="history-row" key={session.id}><span className="history-mark"><Check size={14}/></span><div><b>{session.title}</b><small>{new Intl.DateTimeFormat('id-ID',{weekday:'short',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(session.completedAt))} · {session.kind==='baru'?'latihan baru':'murajaah'}</small>{session.note&&<p>{session.note}</p>}</div><span className="history-duration">{session.minutes} menit</span></div>)}</section>
    </>}
    <BottomTrust navigate={navigate}/></div>;
}
function StatCard({icon,label,value,sub}:{icon:ReactNode;label:string;value:string;sub:string}){return <article className="stat-card"><span className="stat-icon">{icon}</span><small>{label}</small><strong>{value}</strong><span>{sub}</span></article>}

function SettingsPage({state,notify,navigate,onReset}:{state:LocalState;notify:PageProps['notify'];navigate:Navigate;onReset:()=>void}){
 function download(){const blob=new Blob([exportState(state)],{type:'application/json'});const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download=`avenqara-data-lokal-${new Date().toISOString().slice(0,10)}.json`;anchor.click();URL.revokeObjectURL(url);notify('Salinan JSON dibuat dan diunduh dari perangkat ini.');}
 return <div className="inner-page"><PageHeading eyebrow="KONTROL ADA PADAMU" title="Pengaturan & data." description="Mode demo ini menyimpan preferensi dan aktivitas hanya di penyimpanan lokal browser. Tidak ada akun atau sinkronisasi."/>
  <Notice tone="warning"><LockKeyhole size={17}/><span>Perangkat dan browser profile ini dapat diakses oleh pengguna perangkat yang sama. Hindari data sensitif dan jangan gunakan bersama beberapa orang.</span></Notice>
  <section className="settings-card"><div className="settings-card-title"><div className="settings-icon"><Compass size={19}/></div><div><h2>Ritme belajar</h2><p>Sesuaikan preferensi tanpa kehilangan riwayat.</p></div><button className="text-button" onClick={()=>navigate('/app/rencana')}>Kelola <ArrowRight size={14}/></button></div><div className="settings-detail"><span>Tahap</span><b>{state.preferences?stageLabel(state.preferences.stage):'Belum ditetapkan'}</b></div><div className="settings-detail"><span>Hari latihan</span><b>{state.preferences?`${state.preferences.daysPerWeek.length} hari per minggu`:'Belum ditetapkan'}</b></div><div className="settings-detail"><span>Waktu pengingat</span><b>{state.preferences?`${state.preferences.minutesPerSession} menit`:'Belum ditetapkan'}</b></div></section>
  <section className="settings-card"><div className="settings-card-title"><div className="settings-icon"><ArrowDownToLine size={19}/></div><div><h2>Unduh data perangkat</h2><p>JSON berisi rencana, progres, kartu tinjau dan aset lokal. Simpan di tempat pribadi.</p></div><button className="button button-secondary button-small" onClick={download}>Ekspor JSON</button></div><Notice tone="neutral"><FileText size={16}/><span>Ekspor hanya dibuat di browser ini. Tidak ada server yang menerima salinan tersebut.</span></Notice></section>
  <section className="settings-card"><div className="settings-card-title"><div className="settings-icon"><ShieldCheck size={19}/></div><div><h2>Privasi & pilihan persetujuan</h2><p>Kontrol penyimpanan lokal. Analytics situs dinonaktifkan; skrip badge platform masih dapat berjalan.</p></div><button className="text-button" onClick={()=>navigate('/privasi')}>Baca kebijakan <ArrowRight size={14}/></button></div><div className="consent-row settings-consent"><span className="consent-state">{state.preferences?.consentLocal?'Persetujuan penyimpanan lokal aktif':'Belum memberi persetujuan untuk rencana'}</span><span>Persetujuan ini hanya mencakup penyimpanan lokal aplikasi. Badge platform mungkin menjalankan skrip analitik; hindari catatan sensitif di preview. Hapus progres untuk mencabut persetujuan lokal.</span></div></section>
  <section className="danger-zone"><div><span className="eyebrow">TINDAKAN DATA</span><h2>Mulai dari awal</h2><p>Hapus semua progres dari penyimpanan lokal pada browser ini. Salinan ekspor yang sudah diunduh tidak ikut terhapus.</p></div><button className="button button-danger-outline" onClick={onReset}><Trash2 size={15}/> Hapus progres</button></section>
  <BottomTrust navigate={navigate}/></div>;
}

function EditorPage({state,update,notify}:PageProps){
 const [selected,setSelected]=useState(state.assets[0]?.id??'');
 const [showDraft,setShowDraft]=useState(false);
 const active=state.assets.find(a=>a.id===selected);
 const [form,setForm]=useState({title:active?.title??'',description:active?.description??'',source:active?.source??'',reviewer:active?.reviewer??'',license:active?.license??''});
 function select(id:string){const asset=state.assets.find(a=>a.id===id);if(!asset)return;setSelected(id);setForm({title:asset.title,description:asset.description,source:asset.source,reviewer:asset.reviewer,license:asset.license});}
 function save(event:FormEvent){event.preventDefault();if(!active)return;const message=`Metadata “${form.title}” disunting lokal; status review tidak berubah.`;update(prev=>({...prev,assets:prev.assets.map(a=>a.id===selected?{...a,...form,version:a.version+1,updatedAt:new Date().toISOString().slice(0,10)}:a),audit:[{id:crypto.randomUUID(),at:new Date().toISOString(),message},...prev.audit]}));notify('Perubahan metadata disimpan lokal.');}
 function setStatus(status:AssetStatus){if(!active)return;const ok=window.confirm(status==='ditinjau'?'Status “ditinjau” di sini hanya demo. Jangan menafsirkan ini sebagai review guru yang nyata. Lanjutkan simulasi status?':'Ubah status materi lokal ke “perlu ditinjau”?');if(!ok)return;const message=`Status demo “${active.title}” diubah ke ${status}.`;update(prev=>({...prev,assets:prev.assets.map(a=>a.id===selected?{...a,status,version:a.version+1,updatedAt:new Date().toISOString().slice(0,10)}:a),audit:[{id:crypto.randomUUID(),at:new Date().toISOString(),message},...prev.audit]}));notify('Status demo lokal diperbarui; belum ada review nyata.');}
 function reset(){if(!window.confirm('Pulihkan kembali data contoh ke empat kartu draf?'))return;update(prev=>({...prev,assets:structuredClone(defaultAssets),audit:[{id:crypto.randomUUID(),at:new Date().toISOString(),message:'Data metadata pustaka contoh dipulihkan.'},...prev.audit]}));select(defaultAssets[0].id);notify('Contoh draf dipulihkan.');}
 return <div className="inner-page editor-page"><div className="editor-topline"><div><span className="eyebrow">RUANG KERJA EDUKATOR</span><h1>Meja editorial.</h1><p>Kelola metadata konten dalam demo lokal, dengan provenance dan status review yang tampak.</p></div><span className="state-chip state-paused"><LockKeyhole size={13}/> Tidak terlindungi</span></div>
 <Notice tone="warning"><ShieldCheck size={17}/><span><b>Workspace ini simulasi frontend saja.</b> Tidak ada otorisasi, audit server, penyimpanan bersama, atau reviewer sebenarnya. Status “ditinjau” demo bukan bukti persetujuan edukator. Jangan gunakan untuk memublikasikan konten Quran/agama.</span></Notice>
 <div className="editor-layout"><aside className="editor-list"><div className="editor-list-top"><span className="eyebrow">PUSTAKA {state.assets.length}</span><button aria-label="Tambah contoh materi" onClick={()=>setShowDraft(true)} className="icon-button"><Plus size={17}/></button></div>{state.assets.map(asset=><button className={`editor-list-item ${selected===asset.id?'selected':''}`} key={asset.id} onClick={()=>select(asset.id)}><span className="editor-item-top"><span className={`asset-status-dot ${asset.status}`}/><span>{asset.stage}</span></span><b>{asset.title}</b><small>v{asset.version} · {asset.status==='draft'?'draf':asset.status==='review'?'perlu review':'demo ditinjau'}</small></button>)}</aside>
 <div className="editor-workspace">{active?<><div className="editor-workspace-head"><div><span className="eyebrow">{active.stage.toUpperCase()} · V{active.version}</span><h2>{active.title}</h2></div><span className={`status-label ${active.status==='ditinjau'?'status-reviewed':active.status==='review'?'status-review':'status-draft'}`}>{active.status==='ditinjau'?'Ditinjau · demo':active.status==='review'?'Perlu ditinjau':'Draf'}</span></div>
 <div className="editor-gates"><div><span>SUMBER & PROVENANCE</span><b>{active.source}</b><i>{active.license}</i></div><div><span>PENINJAU EDUKATOR</span><b>{active.reviewer}</b><i>Belum ada persetujuan review nyata</i></div></div>
 <form onSubmit={save} className="editor-form"><label className="field-label">Judul materi<input maxLength={100} required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label className="field-label">Ringkasan<input maxLength={250} required value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><div className="form-columns"><label className="field-label">Sumber<input maxLength={160} required value={form.source} onChange={e=>setForm({...form,source:e.target.value})}/></label><label className="field-label">Status lisensi<input maxLength={100} required value={form.license} onChange={e=>setForm({...form,license:e.target.value})}/></label></div><label className="field-label">Reviewer yang diusulkan<input maxLength={100} required value={form.reviewer} onChange={e=>setForm({...form,reviewer:e.target.value})}/><small>Nama yang ditulis bukan verifikasi kompetensi atau review.</small></label><button className="button button-dark" type="submit">Simpan metadata di browser <Check size={15}/></button></form>
 <div className="editor-actions"><button className="text-button" onClick={()=>setStatus('review')}>Tandai perlu ditinjau</button><button className="text-button" onClick={()=>setStatus('ditinjau')}>Simulasikan status tinjau <ShieldCheck size={14}/></button></div><section className="editor-preview"><span className="eyebrow">PRATINJAU · KONTEN CONTOH</span><p>{active.body[0]}</p><small>Pengaturan metadata tidak mengubah teks isi contoh.</small></section></>:<p className="muted-pad">Pilih materi dari daftar.</p>}</div></div>
 <section className="audit-card"><SectionLabel action={<button className="text-button" onClick={reset}><Undo2 size={14}/> Pulihkan contoh</button>}>Jejak perubahan lokal</SectionLabel>{state.audit.length?state.audit.slice(0,7).map(item=><div className="audit-row" key={item.id}><span>{new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(item.at))}</span><p>{item.message}</p></div>):<p className="small-muted">Belum ada perubahan demo.</p>}<small>Catatan ini hanya berada di localStorage browser dan bukan audit keamanan.</small></section>
 {showDraft&&<Modal title="Tambah kartu draf contoh" onClose={()=>setShowDraft(false)}><p>Di demo ini, konten baru tetap placeholder dan perlu tinjauan sebelum produksi.</p><button className="button button-dark" onClick={()=>{const id=`materi-${crypto.randomUUID().slice(0,8)}`;const asset={id,title:'Materi baru · draf',stage:'Konsep',description:'Placeholder; perlu ditulis, disumberkan dan ditinjau.',status:'draft' as const,version:1,source:'Belum ada sumber',license:'Belum ditinjau',reviewer:'Belum ditugaskan',updatedAt:new Date().toISOString().slice(0,10),body:['Placeholder konten — bukan Quran atau materi agama siap pakai.']};update(prev=>({...prev,assets:[asset,...prev.assets],audit:[{id:crypto.randomUUID(),at:new Date().toISOString(),message:'Kartu draf contoh baru ditambahkan.'},...prev.audit]}));setSelected(id);setForm({title:asset.title,description:asset.description,source:asset.source,reviewer:asset.reviewer,license:asset.license});setShowDraft(false);notify('Kartu draf contoh dibuat lokal.');}}>Buat kartu draf</button></Modal>}
 <BottomTrust navigate={()=>window.history.back()}/></div>;
}

function OfferPage({navigate}:PageProps){
 return <main className="plain-page"><div className="offer-hero"><p className="eyebrow">PENAWARAN · RENCANA, BUKAN CHECKOUT</p><h1>Nilai yang baik<br /><em>dimulai dari manfaat.</em></h1><p>Jelajahi arah produk awal kami. Pilihan komersial dan harga belum divalidasi, dan tidak ada pembelian yang tersedia.</p><span className="offer-status"><LockKeyhole size={15}/> Checkout & pembayaran tidak aktif</span></div>
 <section className="offer-list content-width"><article className="offer-card offer-free"><div className="offer-number">01</div><div><span className="eyebrow">TERSEDIA DALAM DEMO</span><h2>Ruang latihan dasar</h2><p>Rencana lokal, catatan sesi, pengingat tinjau yang dapat diubah, serta refleksi aktivitas pribadi.</p><ul><li><Check size={15}/> Susun ritme latihan sendiri</li><li><Check size={15}/> Catat sesi & jadwalkan ulang</li><li><Check size={15}/> Ekspor atau hapus data lokal</li></ul></div><button className="button button-dark" onClick={()=>navigate('/app')}>Jelajahi demo <ArrowRight size={15}/></button></article>
 <article className="offer-card offer-concept"><div className="offer-number">02</div><div><span className="eyebrow">HIPOTESIS · BELUM DIJUAL</span><h2>Hifz Starter & Murajaah Kit</h2><p>Calon produk digital berupa workbook, template jadwal, tracker tinjau, dan alur mulai kembali.</p><ul><li><Clock3 size={15}/> Format, isi & ketersediaan belum ditetapkan</li><li><ShieldCheck size={15}/> Perlu tinjauan educator & riset learner</li><li><LockKeyhole size={15}/> Tidak ada pembayaran atau pre-order</li></ul></div><span className="concept-badge">MASIH DIKAJI</span></article></section>
 <section className="content-width offer-note"><h2>Janji yang tidak kami buat.</h2><p>Tidak ada jaminan waktu menghafal, hasil spiritual, atau klaim bahwa perangkat dapat menggantikan guru. Produk berbayar baru dapat dipertimbangkan setelah validasi manfaat, tinjauan isi, kebijakan pengembalian, dan persetujuan komersial.</p><ButtonLink href="/faq" navigate={navigate} kind="text" icon>Baca jawaban umum</ButtonLink></section></main>;
}

function FaqPage({navigate}:PageProps){
 const [open,setOpen]=useState<number|null>(0);
 const questions=[
 ['Apakah ini produk siap produksi?','Belum. Ini adalah demo aplikasi yang dapat dijelajahi dalam preview. Akun, backend, review materi, legal review, keamanan produksi, dan persetujuan peluncuran belum tersedia.'],
 ['Apakah aplikasi menampilkan ayat Quran?','Tidak. Repository sumber hanya berisi dokumen perencanaan, tanpa Quran source yang sudah diverifikasi dan disetujui untuk ditampilkan. Karena itu demo ini tidak membuat, menyalin, atau menyajikan teks ayat, terjemahan, ataupun referensi.'],
 ['Apakah guru telah meninjau pustaka belajar?','Belum. Semua materi adalah placeholder fiktif berstatus draf. Status editor demo tidak membuktikan bahwa reviewer nyata telah memeriksanya.'],
 ['Apakah progresku disimpan di cloud?','Tidak. Rencana, sesi, refleksi, dan kartu review tersimpan dalam localStorage browser ini. Pengguna perangkat yang sama mungkin dapat mengaksesnya. Anda dapat mengekspor atau menghapus data. Tidak ada akun atau sinkronisasi.'],
 ['Apakah centang sesi membuktikan hafalanku benar?','Tidak. Checklist hanya mencatat aktivitas yang kamu tandai. Ia tidak mendengar, memeriksa, atau mengukur bacaan maupun retensi. Untuk bimbingan tajwid atau penilaian agama, mintalah bantuan pendidik yang kompeten.'],
 ['Apakah saya dapat membeli starter kit atau membership?','Tidak. Produk dan harga masih berupa hipotesis. Pembayaran, subscription, billing institusi dan checkout tidak aktif.'],
 ['Apakah produk ini untuk anak atau kelas?','Belum. Demo diarahkan pada hipotesis awal pengguna dewasa. Akun anak, fitur keluarga, serta dashboard pendidikan memerlukan riset, consent wali, safeguarding, serta review hukum yang terpisah.'],
 ];
 return <main className="plain-page"><div className="faq-hero content-width"><p className="eyebrow">JAWABAN YANG APA ADANYA</p><h1>Pertanyaan<br /><em>dan batas kami.</em></h1><p>Keterbukaan tentang status produk adalah bagian dari pengalaman belajar yang tenang.</p></div><section className="faq-list content-width" aria-label="Pertanyaan yang sering diajukan">{questions.map(([q,a],i)=><div className={`faq-item ${open===i?'faq-open':''}`} key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}><span><i>{String(i+1).padStart(2,'0')}</i>{q}</span>{open===i?<X size={17}/>:<Plus size={17}/>}</button>{open===i&&<p>{a}</p>}</div>)}</section><div className="content-width faq-help"><CircleHelp size={19}/><div><b>Masih ada yang ingin disampaikan?</b><p>Gunakan formulir bantuan—pesan tidak dikirim otomatis dalam demo ini.</p></div><ButtonLink href="/bantuan" navigate={navigate} kind="secondary">Hubungi</ButtonLink></div></main>;
}

function HelpPage({navigate,notify}:PageProps){
 const [topic,setTopic]=useState('Koreksi atau sumber materi');
 const [email,setEmail]=useState('');const [message,setMessage]=useState('');const [submitted,setSubmitted]=useState(false);
 function submit(event:FormEvent){event.preventDefault();if(!email.includes('@')){notify('Masukkan alamat email dengan format yang benar.');return;}setSubmitted(true);}
 return <main className="plain-page"><div className="help-layout content-width"><div className="help-intro"><p className="eyebrow">BANTUAN & KOREKSI</p><h1>Umpan balik,<br /><em>dengan batas jelas.</em></h1><p>Pilih kategori agar pemilik produk memahami jenis masukan. Jangan sertakan sandi, detail pembayaran, data anak, atau informasi sensitif.</p><Notice tone="warm"><Mail size={16}/><span>Mode demo tidak memiliki inbox layanan. Form ini memeriksa input secara lokal, lalu kamu dapat membuka aplikasi email perangkat.</span></Notice><button className="text-button help-back" onClick={()=>navigate('/faq')}>Lihat FAQ <ArrowRight size={14}/></button></div><div className="help-form-wrap">{submitted?<div className="contact-confirm"><div className="finish-symbol"><Check size={20}/></div><h2>Formulir siap.</h2><p>Aplikasi tidak mengirim pesan. Pilih tombol email untuk membuka aplikasi mail lokal, atau salin isi pesan dari bawah.</p><pre>Topik: {topic}{'\n'}Balasan: {email}{'\n'}Pesan: {message}</pre><a className="button button-dark" href={`mailto:?subject=${encodeURIComponent(`[AVENQARA demo] ${topic}`)}&body=${encodeURIComponent(`Topik: ${topic}\nBalasan: ${email}\n\n${message}`)}`}>Buka aplikasi email <ArrowUpRight size={15}/></a></div>:<form className="help-form" onSubmit={submit}><p className="eyebrow">FORMULIR LOKAL</p><label className="field-label">Topik<select value={topic} onChange={e=>setTopic(e.target.value)}><option>Koreksi atau sumber materi</option><option>Privasi atau penghapusan</option><option>Masalah aksesibilitas</option><option>Pertanyaan umum</option><option>Isu keamanan</option></select></label><label className="field-label">Email untuk balasan<input type="email" required value={email} maxLength={150} onChange={e=>setEmail(e.target.value)} placeholder="nama@contoh.com"/><small>Hanya digunakan untuk menyiapkan draf mailto, tidak tersimpan.</small></label><label className="field-label">Pesan<textarea required value={message} maxLength={1500} onChange={e=>setMessage(e.target.value)} placeholder="Jelaskan seperlunya tanpa detail sensitif." rows={7}/><small>{message.length}/1500 karakter · teks tidak disimpan ke progres</small></label><button className="button button-dark" type="submit">Periksa formulir <ArrowRight size={15}/></button><p className="small-muted">Tidak ada klaim pesan telah terkirim. Aplikasi email hanya dibuka setelah kamu memilih tombol.</p></form>}</div></div></main>;
}

function PolicyPage({kind,navigate}:PageProps & {kind:'privacy'|'terms'|'safety'}){
 const configs={
  privacy:{eyebrow:'DATA MILIKMU',title:'Privasi,\napa adanya.',lead:'Aplikasi demo ini menyimpan sedikit data pembelajaran lokal agar rencana dan progres dapat digunakan kembali pada browser yang sama.',sections:[['Apa yang tersimpan','Tahap belajar, preferensi hari, durasi, tujuan yang kamu tulis, sesi latihan, catatan pribadi opsional, review, serta edit metadata demo disimpan dalam localStorage browser. Catatan dapat sensitif—hindari menulis informasi pribadi.'],['Apa yang tidak dilakukan','Aplikasi tidak memiliki akun, server, cloud sync, analytics buatan aplikasi, email capture, lokasi, biometrik, mikrofon, audio, data anak, pembayaran, iklan, font pihak ketiga, atau layanan AI. Analytics situs Umami/Plausible dinonaktifkan. Namun badge platform tidak dapat disembunyikan pada plan ini dan skrip pihak ketiga terkait dapat tetap memproses informasi halaman; aplikasi tidak menjamin zero tracking pihak ketiga. Form kontak hanya menawarkan membuka aplikasi email perangkat; pesan tidak disimpan atau dikirim oleh aplikasi.'],['Akses, ekspor & hapus','Siapa pun yang punya akses ke perangkat/browser profile yang sama mungkin bisa melihat data lokal. Unduh JSON dari Pengaturan untuk membuat salinan lokal. Hapus progres membersihkan localStorage aplikasi pada browser ini, tetapi tidak menghapus file ekspor yang pernah diunduh atau salinan browser/device lain.'],['Batas keamanan dan status kebijakan','localStorage tidak dienkripsi oleh aplikasi dan bukan akun pribadi/penyimpanan aman. Skrip platform pada halaman preview dapat berjalan dalam konteks halaman; karena itu hindari data sensitif. Kebijakan ini menjelaskan demo, bukan kebijakan layanan production atau nasihat hukum. Sebelum pengumpulan data nyata, perlu pemetaan data, retention/deletion, keamanan, consent, penanggung jawab insiden serta review hukum Indonesia.']]},
  terms:{eyebrow:'BATAS PENGGUNAAN',title:'Ketentuan\ndemo.',lead:'AVENQARA pada tahap ini adalah prototype yang dipakai untuk memahami alur produk, bukan jaminan layanan komersial.',sections:[['Informasi & hipotesis','Pengguna dewasa pemula, mulai kembali, dan sibuk merupakan hipotesis untuk riset. Nama AVENQARA dan Hifz Journey System adalah kandidat/istilah kerja, belum dinyatakan sebagai merek yang telah clear. Tidak ada klaim pasar, kemitraan, validasi, pendapatan, atau efektivitas.'],['Informasi pembelajaran','Demo hanya mencatat rutinitas dan aktivitas yang dimasukkan pengguna. Produk tidak menyajikan teks suci, terjemahan, fatwa, hukum tajwid atau penilaian bacaan. Checklist bukan bukti hafalan. Gunakan pendidik manusia yang kompeten untuk bimbingan dan koreksi.'],['Materi contoh','Seluruh materi pustaka berstatus fiktif/draf. Simulasi editor dapat mengubah metadata di browser, bukan memublikasikan materi atau memberi persetujuan editorial sesungguhnya. Jangan menafsirkan status lokal sebagai izin atau tinjauan edukator.'],['Pembayaran & kesediaan','Tidak ada checkout, penjualan, membership, atau tagihan. Tidak ada perjanjian harga, jaminan hasil, atau layanan dukungan aktif melalui form. Tidak ada tindakan kirim eksternal selain pilihan eksplisit membuka aplikasi email dari perangkat.']]},
  safety:{eyebrow:'BELAJAR DENGAN SADAR',title:'Batas &\nkeamanan belajar.',lead:'Kepercayaan lebih penting daripada fitur. Prototype ini tidak berperan sebagai guru, sumber Quran, atau otoritas keagamaan.',sections:[['Teks & sumber','Tidak ada teks Arab Quran, terjemahan, referensi ayat, audio recitation, tafsir, atau panduan tajwid karena repository baseline tidak menyediakan materi bersumber dan berlisensi yang telah disetujui. Tidak ada konten semacam itu yang boleh direka oleh AI atau produk.'],['Tinjauan manusia','Sebelum publikasi, setiap materi yang bersinggungan dengan agama/recitation memerlukan pemeriksaan provenance dan rights/license, educator review yang kompeten, versioning, tanggal dan riwayat koreksi. Editor dalam demo ini tidak memenuhi syarat tersebut.'],['Bukan penilaian hafalan','Progress merujuk pada catatan aktivitas. Review reminders menggunakan jeda produk yang belum divalidasi; produktivitas, streak atau checkmark bukan mastery. Hubungi guru yang qualified untuk penilaian mutu hafalan dan bantuan tajwid.'],['Anak, suara, dan kesejahteraan','Belum ada mode anak, family account, audio capture/recording, atau analisis suara. Pengguna dipersilakan berhenti, menjeda dan menata ulang. Tidak ada penalti streak, papan peringkat, bahasa mempermalukan, atau janji hafalan. Fitur bagi anak memerlukan consent guardian, safeguards, educator oversight dan legal review terpisah.']]},
 };
 const config=configs[kind];
 return <main className="plain-page policy-page"><article className="policy-document"><p className="eyebrow">{config.eyebrow}</p><h1>{config.title.split('\n').map((line,i)=><span key={i}>{line}{i===0?<br/>:' '}</span>)}</h1><p className="policy-lead">{config.lead}</p><div className="policy-stamp"><DemoPill/><span>Diperbarui 19 Desember 2026 · versi demo 0.1</span></div>{config.sections.map(([title,body],i)=><section className="policy-section" key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h2>{title}</h2><p>{body}</p></div></section>)}<div className="policy-contact"><span>PERTANYAAN TENTANG BATAS INI?</span><ButtonLink href="/bantuan" navigate={navigate} kind="text" icon>Buka formulir bantuan</ButtonLink></div></article></main>;
}

function EmptyState({icon,title,text,action}:{icon:ReactNode;title:string;text:string;action:ReactNode}){return <section className="empty-state"><div className="empty-state-icon">{icon}</div><h2>{title}</h2><p>{text}</p>{action}</section>}
function NotFound({navigate}:{navigate:Navigate}){return <main className="plain-page not-found"><span className="eyebrow">HALAMAN TAK DITEMUKAN</span><h1>Sepertinya<br /><em>kita tersesat.</em></h1><button className="button button-dark" onClick={()=>navigate('/')}>Kembali ke awal <ArrowRight size={15}/></button></main>}
export default App;
