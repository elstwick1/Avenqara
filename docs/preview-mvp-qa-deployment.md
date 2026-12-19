# AVENQARA — QA, keamanan dan kesiapan deployment

**Status:** prototype development/preview; bukan production sign-off. Baseline repository diperiksa dari branch `main`, meliputi README dan semua 31 berkas Markdown pada `docs/`. Spesifikasi lengkap di `requirements.md`; keputusan/deviasi di `architecture.md`.

## Test otomatis

- `pnpm test`: deterministic rencana mingguan, due-date spacing, filtering review due, browser state validation, export serialization, local persistence, dan delete lifecycle.
- `pnpm build`: type checking + Vite static production build.
- `GET /manus-routes.json`: harus respons sebagai JSON manifest eksplisit; tidak boleh jatuh ke SPA HTML.
- Uji preview yang sedang berjalan: GET semua rute utama (SPA fallback memberi `index.html` untuk direct deep-link); tidak mengklaim jaminan client behavior hanya berdasarkan HTTP.

## Checklist eksplorasi manual

- [ ] Beranda: tautan CTA, metode, pustaka, penawaran, FAQ; disclaimer konten/sumber.
- [ ] `/mulai`: tahap, durasi, tujuan, hari, consent; empty day/goal menolak; selesai menyimpan rencana lokal.
- [ ] Reload browser: preferensi rencana tetap muncul dari localStorage.
- [ ] Dashboard: empty state tanpa rencana; langkah hari ini atau hari tanpa rencana; tak ada guilt, streak loss, atau proof-of-mastery claim.
- [ ] Rencana: ubah jadwal/waktu, simpan, jeda, resume; jadwal tetap dapat dibuka.
- [ ] Sesi: semua langkah checklist, notes optional, complete, review items tercipta, progress count bertambah; notice eksplisit bahwa aktivitas tidak memvalidasi bacaan.
- [ ] Murajaah: tampilkan due list, catat complete, reschedule +1/+2/+7; tidak ada automatic correctness.
- [ ] Progres: jumlah aktivitas dan riwayat tersaji sebagai kebiasaan, bukan mastery; privacy note konsisten.
- [ ] Pustaka: empat aset contoh tanpa Quran tekstual/referensi; detail melabeli draft/provenance/reviewer/license.
- [ ] Editor: pilih, edit, simpan metadata, audit log lokal, status review simulated alert, buat placeholder draft, reset data demo; jangan mengklaim secure RBAC/publish.
- [ ] Pengaturan: export JSON mengunduh; checkbox consent; delete all data memerlukan confirmation, hasil kosong; file ekspor tidak ikut terhapus.
- [ ] Harga: tanpa nominal, checkout, subscription, atau klaim harga tersedia.
- [ ] FAQ, bantuan, privasi, ketentuan, keamanan-belajar; contact validates and creates mailto draft only, no fake sent state.
- [ ] Mobile (320/375 px), tablet, desktop: tidak horizontal-scroll; focus indicators, keyboard, reduced-motion, form labels, heading structure.

## Data protection & threat boundaries

- Hanya browser `localStorage`; bukan terenkripsi, server-side authorized, sync, backup, atau user-isolated. Risiko utama: browser profile pada shared device dapat dibaca/diganti dan data hilang jika storage/browser dibersihkan.
- Notes optional, max 280 chars; minta pengguna menghindari detail sensitif. Aplikasi tidak mengumpulkan audio, data anak, tanggal lahir, email, lokasi, biometrik, kredensial pembayaran, profil agama sensitif, atau analytics. Analytics situs platform dinonaktifkan, tetapi skrip badge platform dapat tetap aktif; jangan klaim zero third-party processing.
- Form help tidak menyimpan pesan dan tidak melakukan fetch; `mailto:` hanya dibuka setelah aksi eksplisit.
- Admin/editor bukan role-protected dan audit bukan bukti tamper-resistant; hanya demo UI/local state.
- Nilai harga dan pembayaran, user identity, source rights, educator review, retention/deletion, D1, auth, institutional access, and production infrastructure tidak dikonfigurasi.

## Deviasi baseline yang disengaja

Docs merekomendasikan React/TS/Vite + kandidat Worker/Hono/Zod + D1 bila disetujui. Implementasi menggunakan Vite static browser-only localStorage karena proyek diminta berfungsi dalam preview tanpa menambah akun, credentials, biaya, shared database, atau personal-data service. Tiada external source/API/AI. Tidak ada go-live, DNS, pembelian, checkout, pembayaran, atau production publish.

## Asumsi dan blockers

1. Pengguna dewasa pemula/mulai kembali/busy adult tetap hipotesis; tiada riset pelanggan.
2. Repo dokumentasi tidak menyediakan Quran source/licence atau kurikulum yang disetujui; pelajaran hanya fictional non-scriptural examples.
3. `ditinjau` pada editor adalah simulasi metadata—bukan approval human educator.
4. Pengingat 1, 3, 7 hari adalah product default eksperimental—bukan metode belajar yang terbukti universal.
5. AVENQARA belum mendapat clearance merek hukum.
6. Tidak ada legal, privacy-impact, security review atau educator reviewer yang diselesaikan di proyek ini.
7. Admin login, multi-learner separation, cross-device persistence, email delivery, app-owned analytics, payments, child/family/educator/institutional workflows deferred. Analytics situs telah dimatikan, tetapi badge/platform scripts may remain under current plan.
8. Deployment production menunggu explicit approval, source/rights review, accessibility/usability validation, secure backend if multiuser, security/legal/privacy review, incident owner, support/refund model, backups/rollback, and release checklist.

## Go-live gating

Production hanya setelah sign-off yang sesuai terhadap setiap item checklist README: validasi masalah/segmen/offer; educator review + source rights/versioning; privacy/retention/consent/incident ownership; secure auth/RBAC/database isolation/backups if personal sync; WCAG-oriented accessibility/usability QA; Indonesian legal/commercial review; name clearance; costing and budget; support/refund; monitoring/rollback. Publishing/payment/provider connection require separate explicit approval. In the meantime maintain preview/dev mode.
