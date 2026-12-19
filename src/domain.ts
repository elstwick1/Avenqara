export type LearnerStage = 'baru' | 'mulai-kembali' | 'sudah-berjalan';
export type AssetStatus = 'draft' | 'review' | 'ditinjau';

export interface Preferences {
  stage: LearnerStage;
  minutesPerSession: number;
  daysPerWeek: number[];
  goal: string;
  consentLocal: boolean;
}
export interface Plan { active: boolean; createdAt: string; weeklyTarget: number; weekOf: string }
export interface Session {
  id: string; completedAt: string; kind: 'baru' | 'murajaah'; minutes: number;
  note: string; title: string;
}
export interface ReviewItem {
  id: string; title: string; dueAt: string; createdAt: string;
  status: 'due' | 'done' | 'rescheduled'; sourceSessionId: string;
}
export interface LearningAsset {
  id: string; title: string; stage: string; description: string; status: AssetStatus;
  version: number; source: string; license: string; reviewer: string; updatedAt: string;
  body: string[];
}
export interface LocalState {
  schema: 1;
  preferences: Preferences | null;
  plan: Plan | null;
  sessions: Session[];
  reviews: ReviewItem[];
  assets: LearningAsset[];
  audit: { id: string; at: string; message: string }[];
}

export const STORAGE_KEY = 'avenqara.local.v1';
export const DEMO_NOTICE = 'Mode demo lokal · data hanya tersimpan di browser ini';

export const defaultAssets: LearningAsset[] = [
  {
    id: 'ritme-mulai-kembali', title: 'Menemukan ritme awal', stage: 'Orientasi',
    description: 'Kerangka refleksi fiktif untuk memilih langkah yang terasa mungkin dilakukan.',
    status: 'draft', version: 1, source: 'Belum ada sumber eksternal; salinan contoh produk',
    license: 'Belum ditinjau', reviewer: 'Belum ditugaskan', updatedAt: '2026-12-19',
    body: ['Mulai dari waktu yang memang tersedia, bukan waktu yang ingin tersedia.', 'Catat satu tujuan sesi dengan kata-katamu sendiri. Tujuan ini adalah alat perencanaan, bukan ukuran hasil hafalan.', 'Tinjau jadwal setelah beberapa sesi dan sesuaikan bila terasa berat. Materi ini belum ditinjau edukator.'],
  },
  {
    id: 'rencana-minggu-ringan', title: 'Menyusun pekan yang realistis', stage: 'Perencanaan',
    description: 'Template produk untuk merancang beberapa waktu latihan dan ruang istirahat.',
    status: 'draft', version: 1, source: 'Contoh internal AVENQARA; isi fiktif untuk prototipe',
    license: 'Belum ditinjau', reviewer: 'Belum ditugaskan', updatedAt: '2026-12-19',
    body: ['Pilih hari yang mendukung rutinitasmu.', 'Sisakan ruang kosong untuk hidup yang tidak selalu sesuai rencana.', 'Rencana ini bersifat usulan produk, bukan kurikulum teruji atau janji hasil.'],
  },
  {
    id: 'putaran-tinjau', title: 'Membuat putaran tinjau', stage: 'Murajaah',
    description: 'Contoh lembar bantu untuk melihat kembali apa yang sudah dijadwalkan.',
    status: 'draft', version: 1, source: 'Contoh internal AVENQARA; bukan panduan agama',
    license: 'Belum ditinjau', reviewer: 'Belum ditugaskan', updatedAt: '2026-12-19',
    body: ['Lihat kembali daftar item yang kamu buat sendiri.', 'Atur ulang tanggal bila beban hari ini terasa terlalu penuh.', 'Penjadwalan di dalam produk tidak menilai ketepatan bacaan atau retensi.'],
  },
  {
    id: 'kembali-setelah-jeda', title: 'Kembali setelah jeda', stage: 'Pemulihan',
    description: 'Alur tanpa penilaian untuk menata ulang rencana setelah masa istirahat.',
    status: 'draft', version: 1, source: 'Contoh internal AVENQARA; isi fiktif untuk prototipe',
    license: 'Belum ditinjau', reviewer: 'Belum ditugaskan', updatedAt: '2026-12-19',
    body: ['Jeda tidak menghapus niat atau catatan yang sudah kamu simpan.', 'Mulai dengan memeriksa kebutuhanmu hari ini.', 'Pilih satu langkah kecil atau susun ulang jadwal. Tidak ada penalti untuk memulai lagi.'],
  },
];

export function emptyState(): LocalState {
  return { schema: 1, preferences: null, plan: null, sessions: [], reviews: [], assets: structuredClone(defaultAssets), audit: [] };
}

export function startOfLocalDay(date = new Date()): Date {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
}

export function makePlan(preferences: Preferences, date = new Date()): Plan {
  return {
    active: true,
    createdAt: date.toISOString(),
    weeklyTarget: Math.max(1, preferences.daysPerWeek.length),
    weekOf: startOfLocalDay(date).toISOString(),
  };
}

export function makeDailyTasks(preferences: Preferences, date = new Date()) {
  const selected = preferences.daysPerWeek;
  if (!selected.length) return [];
  const weekday = date.getDay();
  const firstToday = selected.includes(weekday);
  const futureDay = selected.find(day => day > weekday) ?? selected[0];
  return selected.map((day, index) => {
    const delta = (day - weekday + 7) % 7;
    return {
      day,
      date: new Date(startOfLocalDay(date).getTime() + delta * 86_400_000),
      today: firstToday ? day === weekday : day === futureDay,
      index,
    };
  });
}

export function dueDateFrom(start: Date, days: number): string {
  const due = startOfLocalDay(start);
  due.setDate(due.getDate() + days);
  return due.toISOString();
}

export function getDueReviews(reviews: ReviewItem[], date = new Date()): ReviewItem[] {
  const today = startOfLocalDay(date).getTime();
  return reviews.filter(review => review.status !== 'done' && new Date(review.dueAt).getTime() <= today);
}

export function createReviewItems(session: Session): ReviewItem[] {
  // Default experimental spacing only; not an evidence-validated or universal learning prescription.
  return [1, 3, 7].map(days => ({
    id: `${session.id}-r${days}`,
    title: session.title,
    createdAt: session.completedAt,
    dueAt: dueDateFrom(new Date(session.completedAt), days),
    status: 'due' as const,
    sourceSessionId: session.id,
  }));
}

export function weekSessionCount(sessions: Session[], date = new Date()): number {
  const start = startOfLocalDay(date);
  const weekStart = new Date(start);
  weekStart.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);
  return sessions.filter(s => {
    const when = new Date(s.completedAt);
    return when >= weekStart && when < weekEnd;
  }).length;
}

export function formatDay(day: number, short = true) {
  return new Intl.DateTimeFormat('id-ID', { weekday: short ? 'short' : 'long' }).format(new Date(2024, 0, 7 + day));
}
