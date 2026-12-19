// Seed content: general study-skills guides authored for AVENQARA + clearly labelled
// placeholder curriculum slots. NO Quran text, translations, ayah references, tajwid
// rulings or religious guidance are contained here.
//
// Review honesty: the published guides are marked `editorial_reviewed` (internal
// editorial baseline) — NOT `educator_reviewed`. Curriculum slots remain drafts pending
// verified sources and qualified educator review; they are never public.

export interface SeedAsset {
  id: string
  slug: string
  kind: 'lesson' | 'guide' | 'placeholder'
  stage: string
  orderIndex: number
  title: string
  summary: string
  body: string[]
  status: 'draft' | 'in_review' | 'approved' | 'published' | 'archived'
  reviewStatus: 'pending_review' | 'pending_source_verification' | 'editorial_reviewed' | 'educator_reviewed'
  requiresEducatorReview: boolean
  sourceNote: string
  license: string
  reviewer: string
  reviewedAt: string | null
}

const EDITORIAL_REVIEWER = 'Editorial internal AVENQARA (bukan edukator)'
const GENERAL_SOURCE = 'Materi orisinal AVENQARA tentang keterampilan belajar umum (bukan materi keagamaan).'

export const SEED_ASSETS: SeedAsset[] = [
  {
    id: 'asset_guide_ritme',
    slug: 'ritme-mingguan-yang-wajar',
    kind: 'guide',
    stage: 'Fondasi',
    orderIndex: 1,
    title: 'Menyusun ritme mingguan yang wajar',
    summary: 'Cara memilih jumlah hari dan durasi sesi yang benar-benar bisa kamu penuhi.',
    body: [
      'Mulai dari waktu yang nyata-nyata tersedia dalam sepekanmu, bukan dari waktu yang kamu harap tersedia. Tuliskan hari dan jam yang realistis, lalu pilih paling banyak tiga di antaranya untuk pekan pertama.',
      'Durasi pendek yang rutin lebih mudah dipertahankan daripada durasi panjang yang jarang terjadi. Jika ragu, pilih 10–15 menit per sesi dan tambahkan setelah beberapa pekan berjalan stabil.',
      'Rencana adalah alat bantu, bukan ujian. Kamu dapat mengubah hari, durasi, menjedakan rencana, atau memulai ulang kapan pun tanpa kehilangan riwayat yang sudah tercatat.',
      'Panduan ini membahas kebiasaan dan perencanaan belajar secara umum. Panduan ini bukan nasihat keagamaan dan tidak memuat teks atau bacaan apa pun.',
    ],
    status: 'published',
    reviewStatus: 'editorial_reviewed',
    requiresEducatorReview: false,
    sourceNote: GENERAL_SOURCE,
    license: 'Proprietary — AVENQARA (draf editorial internal)',
    reviewer: EDITORIAL_REVIEWER,
    reviewedAt: '2026-12-19',
  },
  {
    id: 'asset_guide_sesi',
    slug: 'sesi-singkat-yang-terarah',
    kind: 'guide',
    stage: 'Fondasi',
    orderIndex: 2,
    title: 'Sesi singkat yang terarah',
    summary: 'Kerangka sederhana untuk memulai, melatih, dan menutup satu sesi belajar.',
    body: [
      'Buka sesi dengan menetapkan satu tujuan kecil untuk hari itu, misalnya "mengulang bagian yang ditandai kemarin". Tujuan yang sempit lebih mudah dinilai daripada tujuan yang luas.',
      'Bagi sesi menjadi tiga bagian: pemanasan singkat untuk mengingat, bagian inti untuk menambah atau menguatkan, lalu penutup untuk melafalkan atau menuliskan kembali dari ingatan sesuai cara yang kamu pelajari dengan pendampingmu.',
      'Tutup dengan satu catatan refleksi singkat: apa yang terasa mudah, apa yang perlu diulang. Catatan ini bersifat pribadi dan tidak boleh memuat data sensitif.',
      'Menyelesaikan sesi adalah catatan aktivitas, bukan bukti atau penilaian bahwa bacaanmu benar. Penilaian bacaan tetap memerlukan pendamping atau guru yang kompeten.',
    ],
    status: 'published',
    reviewStatus: 'editorial_reviewed',
    requiresEducatorReview: false,
    sourceNote: GENERAL_SOURCE,
    license: 'Proprietary — AVENQARA (draf editorial internal)',
    reviewer: EDITORIAL_REVIEWER,
    reviewedAt: '2026-12-19',
  },
  {
    id: 'asset_guide_tinjau',
    slug: 'meninjau-ulang-secara-terjadwal',
    kind: 'guide',
    stage: 'Murajaah (keterampilan belajar)',
    orderIndex: 3,
    title: 'Meninjau ulang secara terjadwal',
    summary: 'Mengapa jeda pengulangan membantu, dan bagaimana aplikasi ini menjadwalkannya secara transparan.',
    body: [
      'Mengambil kembali materi dari ingatan di waktu yang berjeda umumnya membantu ingatan bertahan lebih lama dibanding membaca ulang terus-menerus. Ini prinsip belajar umum, bukan jaminan hasil.',
      'Aplikasi ini menjadwalkan tinjauan dengan jeda bawaan 1, 3, 7, lalu 14 hari setelah sesi belajar baru. Setiap kali kamu menyelesaikan tinjauan, kartu berikutnya dijadwalkan ke jeda selanjutnya. Kamu dapat mengubah daftar jeda di pengaturan rencana.',
      'Jeda ini adalah pilihan produk yang terbuka untuk dievaluasi — bukan aturan belajar yang terbukti universal. Sesuaikan bila terasa terlalu cepat atau terlalu jarang, dan ikuti arahan pendamping belajarmu.',
      'Kartu tinjauan memuat label yang kamu tulis sendiri. Aplikasi tidak menyimpan teks ayat atau bacaan keagamaan dan tidak menilai ketepatan bacaan.',
    ],
    status: 'published',
    reviewStatus: 'editorial_reviewed',
    requiresEducatorReview: false,
    sourceNote: GENERAL_SOURCE,
    license: 'Proprietary — AVENQARA (draf editorial internal)',
    reviewer: EDITORIAL_REVIEWER,
    reviewedAt: '2026-12-19',
  },
  {
    id: 'asset_guide_jeda',
    slug: 'kembali-setelah-jeda',
    kind: 'guide',
    stage: 'Pemulihan',
    orderIndex: 4,
    title: 'Kembali setelah jeda',
    summary: 'Langkah tenang untuk memulai lagi setelah berhenti beberapa waktu, tanpa rasa bersalah.',
    body: [
      'Jeda adalah bagian biasa dari belajar. Riwayat sesi dan kartu tinjauanmu tetap tersimpan; tidak ada penalti, tidak ada runtutan yang hangus.',
      'Mulailah dengan satu sesi kecil: tinjau satu kartu, atau catat satu sesi singkat. Setelah itu, pertimbangkan apakah ritme lama masih cocok atau perlu dikurangi.',
      'Jika kamu menambah tumpukan tinjauan setelah jeda, selesaikan sebagian saja hari ini dan jadwalkan ulang sisanya. Lebih baik konsisten daripada menuntaskan semuanya sekaligus.',
      'Jika jedamu berkaitan dengan kesulitan yang lebih berat, pertimbangkan berbicara dengan pendamping atau guru yang kamu percayai. Aplikasi ini bukan layanan konseling.',
    ],
    status: 'published',
    reviewStatus: 'editorial_reviewed',
    requiresEducatorReview: false,
    sourceNote: GENERAL_SOURCE,
    license: 'Proprietary — AVENQARA (draf editorial internal)',
    reviewer: EDITORIAL_REVIEWER,
    reviewedAt: '2026-12-19',
  },
  {
    id: 'asset_guide_refleksi',
    slug: 'refleksi-singkat-setelah-sesi',
    kind: 'guide',
    stage: 'Refleksi',
    orderIndex: 5,
    title: 'Refleksi singkat setelah sesi',
    summary: 'Tiga pertanyaan penutup yang membantu merencanakan sesi berikutnya.',
    body: [
      'Apa satu hal yang terasa lebih mudah hari ini? Catat singkat, tanpa perlu kalimat panjang.',
      'Apa satu hal yang ingin kamu ulang besok? Tulis sebagai bagian yang akan kamu tinjau kembali.',
      'Apakah ritme hari ini terasa pas? Jika tidak, ubah durasi atau hari pada rencanamu — perubahan itu adalah bagian dari rencana, bukan kegagalan.',
      'Hindari menulis informasi pribadi yang sensitif dalam catatan. Catatanmu tersimpan di akunmu dan dapat diekspor atau dihapus kapan saja melalui pengaturan.',
    ],
    status: 'published',
    reviewStatus: 'editorial_reviewed',
    requiresEducatorReview: false,
    sourceNote: GENERAL_SOURCE,
    license: 'Proprietary — AVENQARA (draf editorial internal)',
    reviewer: EDITORIAL_REVIEWER,
    reviewedAt: '2026-12-19',
  },
  {
    id: 'asset_ph_kurikulum_a',
    slug: 'kurikulum-inti-penempatan-awal',
    kind: 'placeholder',
    stage: 'Kurikulum inti (menunggu verifikasi)',
    orderIndex: 10,
    title: '[Placeholder] Tahap awal kurikulum — menunggu sumber terverifikasi',
    summary: 'Slot kurikulum inti yang akan diisi setelah sumber terverifikasi, lisensi, dan tinjauan edukator kompeten tersedia.',
    body: [
      'Halaman ini adalah penanda (placeholder). Tidak ada materi keagamaan yang ditampilkan di sini.',
      'Kurikulum inti AVENQARA memerlukan: sumber teks dan bacaan yang terverifikasi hak dan lisensinya, riwayat edisi/riwayah, peninjau edukator kompeten, tanggal persetujuan, dan versi.',
      'Sampai seluruh syarat itu terpenuhi dan tercatat, slot ini tidak dipublikasikan.',
    ],
    status: 'in_review',
    reviewStatus: 'pending_source_verification',
    requiresEducatorReview: true,
    sourceNote: 'Belum ada sumber. Menunggu verifikasi sumber dan hak.',
    license: 'Belum ditentukan',
    reviewer: '',
    reviewedAt: null,
  },
  {
    id: 'asset_ph_kurikulum_b',
    slug: 'kurikulum-inti-tahapan-penguatan',
    kind: 'placeholder',
    stage: 'Kurikulum inti (menunggu verifikasi)',
    orderIndex: 11,
    title: '[Placeholder] Tahap penguatan — menunggu sumber terverifikasi',
    summary: 'Slot kurikulum inti berikutnya. Tidak dipublikasikan sebelum ada sumber, lisensi, dan tinjauan edukator.',
    body: [
      'Slot kurikulum kosong. Tidak ada teks, terjemahan, atau panduan tajwid yang dihasilkan aplikasi.',
      'Bila materi nanti ditambahkan, setiap versi wajib mencatat sumber, lisensi, peninjau, tanggal persetujuan, dan riwayat revisi.',
    ],
    status: 'draft',
    reviewStatus: 'pending_source_verification',
    requiresEducatorReview: true,
    sourceNote: 'Belum ada sumber. Menunggu verifikasi sumber dan hak.',
    license: 'Belum ditentukan',
    reviewer: '',
    reviewedAt: null,
  },
]
