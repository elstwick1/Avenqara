# AVENQARA — aplikasi web belajar dan perencanaan hifz

Prototipe produk navigable berdasarkan seluruh README dan dokumen venture pada branch `main` repositori AVENQARA. Sistem menampilkan perjalanan orientasi → rencana → latihan → murajaah → refleksi → pemulihan; bukan landing page saja. Hipotesis pengguna dewasa pemula/memulai ulang tetap belum tervalidasi.

## Jalankan secara lokal

Persyaratan: Node.js 20+ dan npm.

```sh
npm install
npm run dev
npm test
npm run build
```

Aplikasi menggunakan React + TypeScript + Vite. Tidak membutuhkan berkas `.env`, akun, API key, atau database. `.env.example` mencatat integrasi masa depan yang belum dinyalakan. Preview berjalan pada port 3000 dalam sesi proyek terkelola.

## Cara memakai

1. Pilih “Susun rencana” dan isi onboarding sederhana; informasi disimpan pada localStorage browser ini.
2. Buka dashboard untuk satu langkah selanjutnya, lalu mulai sesi latihan dan centang langkah-langkahnya.
3. Tandai sesi selesai secara eksplisit; status itu adalah catatan aktivitas diri, bukan verifikasi pelafalan.
4. Buka Murajaah untuk meninjau atau menjadwalkan ulang kartu yang jatuh tempo.
5. Lihat progres, jeda/ubah ritme, atau gunakan alur mulai kembali tanpa penalti.
6. Buka “Ruang editor (demo)” untuk mengubah metadata contoh, status editorial dan catatan audit lokal. Ini bukan sistem CMS terlindungi.
7. Pengaturan → Unduh data mengekspor JSON lokal; “Hapus data perangkat ini” menghapus progres di browser dan dapat diurungkan hanya dengan membuat ulang data.

## Konten suci dan review

Repositori sumber hanya berisi dokumentasi, tanpa Quran teks/audio/sumber kanonik terverifikasi atau konten yang telah ditinjau guru. Karena itu UI tidak menyajikan ayat Arab, terjemahan, referensi surah/ayat, recitation, tajwid rulings, ataupun klaim agama. Kartu pustaka adalah **contoh pembelajaran umum fiktif berstatus draf**, dengan provenance, lisensi, reviewer dan status yang harus dilengkapi. Alur editor hanyalah simulasi lokal—tidak membuktikan review nyata. Materi agama tidak boleh dipublikasikan sebelum verifikasi hak/sumber dan tinjauan edukator kompeten.

## Model data dan integrasi

Entitas prototipe dalam browser: profil minimum (tahap belajar, durasi, pilihan hari; tanpa identitas), rencana, task sesi, event latihan/notes, review due item, aset pustaka, dan catatan audit demo. Review dimasukkan melalui jeda lokal deterministik dan transparan (hari 1, 3, 7 setelah sesi latihan baru); interval adalah default produk eksperimental, bukan aturan belajar universal atau bukti retensi.

Tidak ada API, login, server authorization, sinkronisasi, email service, analytics buatan aplikasi, layanan AI, upload suara, payment/checkout, database ataupun aktivitas jaringan yang diprakarsai logika aplikasi. Analytics tingkat situs Umami/Plausible dinonaktifkan. Badge platform dan skrip terkait tidak dapat disembunyikan pada konfigurasi akun/plan ini; skrip pihak ketiga yang diinjeksi dapat memproses informasi halaman. Karena itu, jangan masukkan catatan sensitif di preview dan jangan menganggap seluruh pemrosesan pihak ketiga telah berhenti. LocalStorage bukan media aman: pengguna perangkat atau browser profile yang sama dapat melihat data; hindari data sensitif dan jangan pakai bersama untuk beberapa orang.

## Integrasi/production belum dikonfigurasi

- Tidak ada implementasi backend/cloud sync; akun autentikasi dan otorisasi server-side wajib dirancang sebelum data pribadi lintas perangkat.
- Arsitektur Docs menyebut Cloudflare Workers + Hono/Zod + D1 sebagai kandidat; lingkungan preview memakai build statis browser-only sebagai deviasi sadar agar tanpa biaya/pengumpulan/pembuatan kredensial.
- Tambahkan API tervalidasi, sumber/edition/riwayah serta lisensi tepercaya, alur tinjauan guru, audit trail, RBAC, rate limit, backup, retention, export/delete, dan pemisahan dev/staging/prod hanya setelah persetujuan tersendiri dan review keamanan.
- Brand AVENQARA belum mendapat legal clearance; pricing dan product ladder adalah hipotesis, payment tidak ada.
- Tidak ada target anak, orang tua/family, lembaga, multi-tenant atau teacher collaboration.
- Penggunaan demo belum membuktikan audience-market fit, efektivitas belajar, retensi, monetisasi, aksesibilitas formal WCAG AA, atau kesiapan production.

## Privasi dan safeguarding

Mode demo tidak meminta nama, tanggal lahir, lokasi, suara, biometrik, atau data anak; informasi goal/pace dan catatan sesi disimpan lokal oleh aplikasi. Form hubungi hanya memvalidasi input dan menawarkan membuka aplikasi email (`mailto:`); aplikasi tidak mengirim/mengumpulkan pesan. Aplikasi tidak membuat analytics sendiri; analytics utama situs dimatikan, tetapi skrip badge platform dapat tetap aktif. Jangan masukkan informasi sensitif atau data anak dalam preview. Kebijakan privasi/terms pada aplikasi adalah penjelasan batas demo, bukan nasihat hukum atau kebijakan untuk layanan produksi.

## QA yang dijalankan

```sh
npm test
npm run build
```

Tes mencakup pembangkitan rencana, jadwal review, serialisasi/validasi state dan penghapusan data. Pengecekan UI melalui jalur pengguna dapat dilengkapi di browser preview. Checklist manual: [docs/qa-deployment-checklist.md](docs/qa-deployment-checklist.md).

## Readiness checklist sebelum launch

- [ ] Riset learner dan educator, definisi segmen dan masalah dengan bukti.
- [ ] Content source, edition/riwayah, rights/license, qualified reviewer, correction/versioning diterapkan.
- [ ] Privacy impact, dasar pemrosesan/consent, retention/export/delete, security/threat model, incident ownership.
- [ ] Authentication, server authorization dan isolasi data jika multi-user.
- [ ] Usability dan accessibility tests (mobile, keyboard, screen readers, zoom, RTL) telah dilaksanakan.
- [ ] Legal review Indonesia: PDP, konsumen, PSE, copyright, tax, ecommerce, child protection, payments.
- [ ] Brand/name clearance PDKI/WIPO/digital.
- [ ] Harga, support/refund, unit economics dan approval produk jelas sebelum transaksi.
- [ ] Budget, hosting dan free-tier/cost recheck disetujui sebelum penggunaan resource berbayar.
- [ ] Backup/rollback, monitoring, support process dan release scorecard.
- [ ] Persetujuan pengguna terpisah untuk data production, payment dan publikasi.

Tidak ada pembayaran, pembelian layanan, migrasi data, domain/DNS, atau publikasi produksi yang dilakukan dalam implementasi ini.
