# PROJECT_TASKS.md — Rencana kerja

Diurutkan berdasarkan tenggat lomba, bukan berdasarkan kenyamanan. Hari ini
**26 Juli 2026**; tenggat administrasi **14 Agustus 2026** — **19 hari**.

Tidak ada kode yang diubah sampai rencana ini disetujui.

---

## 0. Realitas jadwal

Ada dua kesalahan perencanaan yang harus dihindari:

**Kesalahan 1: mulai dari redesign visual.** 19 hari ke depan dinilai lewat
*pitch deck (50%) + relevansi masalah (30%) + kelengkapan administrasi (20%)* —
**bukan lewat website**. Website dinilai di bootcamp dan final, September–Oktober.
Menghabiskan Juli untuk memoles CSS berarti mempertaruhkan babak yang justru
menentukan kelulusan.

**Kesalahan 2: mengabaikan waktu tunggu sekolah.** Sepuluh dari sebelas blocker
konten (`CONTENT_STRATEGY.md` §4) membutuhkan data dari pihak sekolah. Institusi
tidak menjawab dalam sehari. **Permintaan data harus keluar minggu ini**, atau
seluruh jadwal September mundur.

Konsekuensi: **F0 dan F1 berjalan paralel dan dimulai hari yang sama.**

---

## 1. F0 — Permintaan data & izin · mulai hari ini, jalan terus

Blocker terbesar dan paling tidak terkendali. Tidak ada yang boleh menunggu ini
untuk *dimulai*, tetapi banyak yang tidak bisa *selesai* tanpanya.

| # | Tugas | Blocker untuk |
| --- | --- | --- |
| 0.1 | Kirim satu dokumen permintaan data ke sekolah (daftar lengkap: `CONTENT_STRATEGY.md` §4) | Hampir semua |
| 0.2 | Dapatkan **izin tertulis** menerbitkan website di domain resmi sekolah — wajib menurut brief hlm. 33 | Seluruh lomba |
| 0.3 | Tunjuk **satu** narahubung sekolah (bukan beberapa) | Kecepatan verifikasi |
| 0.4 | Konfirmasi daftar resmi kompetensi keahlian tahun ajaran berjalan | F3 halaman jurusan |
| 0.5 | Konfirmasi jadwal, syarat, dan biaya PPDB | F3 PPDB |
| 0.6 | Kumpulkan daftar mitra DUDI + izin menampilkan nama/logo | F3 industri |
| 0.7 | Dapatkan izin tertulis untuk foto & profil alumni/siswa | F2 pemotretan |
| 0.8 | Konfirmasi tanggal tenggat sebenarnya ke Min Rey — dokumen sumber saling bertentangan (`COMPETITION_GUIDE.md` §3) | Seluruh jadwal |

**Risiko:** jika 0.2 gagal, tim tidak bisa memenuhi syarat implementasi ke website
resmi. Ini risiko terbesar proyek dan seluruhnya di luar kendali teknis.
Selesaikan atau eskalasi dalam 5 hari.

---

## 2. F1 — Memenangkan seleksi · 26 Juli – 14 Agustus

Deliverable: pitch deck 6 halaman + prototype + esai + administrasi.
Bobot: `COMPETITION_GUIDE.md` §1.

| # | Tugas | Untuk halaman deck |
| --- | --- | --- |
| 1.1 | Tulis "Latar Belakang Masalah" — pakai audit sebagai data pendukung | 02 |
| 1.2 | Tulis "Kondisi Website Saat Ini" — audit jujur situs sekolah **yang sekarang online**, bukan repo ini | 03 |
| 1.3 | Buat prototype Figma: beranda + indeks jurusan + halaman jurusan + PPDB + BKK | 04 |
| 1.4 | Tulis "Business Impact" — dampak BKK & BLUD terhadap penyerapan lulusan dan pendapatan unit produksi | 05 |
| 1.5 | Tulis timeline pengembangan | 06 |
| 1.6 | Bagi 5 peran resmi ke anggota tim, pastikan tiap peran punya bukti kerja | — |
| 1.7 | Kumpulkan administrasi: CV, twibbon, foto HD berseragam, data guru pembimbing | — |
| 1.8 | Tulis esai sesuai kategori | — |
| 1.9 | Bayar biaya komitmen — email **harus identik** dengan email tim | — |

**Catatan penting untuk 1.2:** juri akan membandingkan dengan situs sekolah yang
benar-benar online sekarang (`smkmutumalang.sch.id`, berbasis WordPress). Audit
*situs itu* — bukan repo Next.js ini — karena itulah "kondisi saat ini" yang
dimaksud brief. Repo ini adalah *prototype*, dan harus dipresentasikan sebagai
prototype.

**Prototype (1.3) bukan website.** Cukup Figma. Membangun kode produksi sebelum
data sekolah masuk berarti membangun ulang.

### Perbaikan kode yang boleh dikerjakan di F1

Hanya yang murah dan tidak bergantung data sekolah, agar demo prototype tidak
memalukan:

| # | Tugas | Ref |
| --- | --- | --- |
| 1.10 | Hapus seluruh string `[CONTOH …]` dari `lib/data/misc.ts` | `UI_AUDIT.md` §2.3 |
| 1.11 | Perbaiki NPSN di `footer.tsx:150` → `site.npsn` | §2.2 |
| 1.12 | Perbaiki `lib/seo.ts:49` `/icon.svg` → aset yang ada | §2.2 |
| 1.13 | `gold-600` → `gold-700`; ring fokus → `gold-700` | `COLOR_SYSTEM.md` §4 |
| 1.14 | Hapus language switcher palsu | `UX_GUIDELINES.md` §1 |
| 1.15 | Hapus `animate-ping` + "Kuota terbatas" | `BRAND_GUIDE.md` §3 |

---

## 3. F2 — Fondasi · 15 Agustus – 11 September

Berjalan selama menunggu pengumuman (29 Agu) dan menyiapkan preliminary (12 Sep).

| # | Tugas | Ref |
| --- | --- | --- |
| 2.1 | **Hapus seluruh konten fiktif** dari `lib/data/` — orang, prestasi, statistik, program yang tidak terverifikasi | `UI_AUDIT.md` §2.1 |
| 2.2 | Implementasi tipe `Sourced<T>` + `Verification`; build gagal jika `pending` masuk JSON-LD | `CONTENT_STRATEGY.md` §2 |
| 2.3 | Pecah `lib/data/misc.ts` menjadi file per domain | `FRONTEND_RULES.md` §3 |
| 2.4 | Model data baru: `Major`, `IndustryPartner`, `Alumnus`, `JobPosting`, `Product`, `AdmissionWave` | `CONTENT_STRATEGY.md` §6 |
| 2.5 | **Sesi pemotretan** — 12 foto Prioritas 1 | `PHOTOGRAPHY_GUIDE.md` §4 |
| 2.6 | Pipeline optimasi gambar build-time → AVIF/WebP | `PERFORMANCE_RULES.md` §5 |
| 2.7 | Hapus `PlaceholderImage`, `parallax`, `smooth-scroll`, `counter`; hapus `lenis` | `COMPONENT_SYSTEM.md` §5 |
| 2.8 | Terapkan token tipografi & warna baru | `TYPOGRAPHY_GUIDE.md` §3, `COLOR_SYSTEM.md` §3 |
| 2.9 | Kurangi 8 kartu → 3 tingkat; kurangi 5 tombol → 3 | `COMPONENT_SYSTEM.md` §4 |
| 2.10 | Pecah `navbar.tsx` (478 baris) menjadi 4 file; klik-untuk-buka; paritas mobile | `UX_GUIDELINES.md` §2 |
| 2.11 | Logo SVG; hapus PNG 102 KB duplikat | `BRAND_GUIDE.md` §6 |
| 2.12 | `next.config.ts`: `output: "standalone"`, images, compress | `PERFORMANCE_RULES.md` §5 |
| 2.13 | Struktur rute baru + redirect rute lama + `sitemap.ts` diperbarui | `FRONTEND_RULES.md` §4 |
| 2.14 | Tambah `error.tsx` dan `loading.tsx` di rute utama | `UX_GUIDELINES.md` §5 |
| 2.15 | `.gitignore`: `tsconfig.tsbuildinfo`, `.vercel/` | `FRONTEND_RULES.md` §8 |
| 2.16 | CI: GitHub Action `lint` + `build` | `FRONTEND_RULES.md` §8 |
| 2.17 | Revisi pitch deck untuk preliminary (tenggat 4 Sep) | `COMPETITION_GUIDE.md` §6 |

**Gerbang:** F3 tidak dimulai sebelum 2.1, 2.2, dan 2.4 selesai. Membangun fitur
di atas model data yang salah berarti membangun dua kali.

---

## 4. F3 — Deliverable lomba · 12 – 27 September

Empat dari lima deliverable dibangun di sini. Ini fase terpadat, dan bertumpang
dengan bootcamp (21–24 Sep).

| # | Tugas | Deliverable |
| --- | --- | --- |
| 3.1 | `/jurusan` + 10 halaman jurusan (kompetensi, sertifikasi, alat, profil pekerjaan) | 1 |
| 3.2 | Beranda dirakit ulang: 16 section → 9 | 1 |
| 3.3 | Section **Lulusan Terbaik** + halaman `/industri/lulusan` | 1 |
| 3.4 | Section **Kerja Sama Industri** + halaman `/industri` + form kemitraan | 1 |
| 3.5 | PPDB nyata: penyimpanan, tanda terima, validasi server, rate limit, idempotensi | 2 |
| 3.6 | `/ppdb/status` — cek status pendaftaran | 2 |
| 3.7 | Kebijakan privasi + persetujuan data | 2 |
| 3.8 | `/produk` — katalog BLUD per unit produksi + CTA WhatsApp | 3 |
| 3.9 | `/industri/bkk` — bursa kerja, filter per jurusan, alur lamaran | 4 |
| 3.10 | `/industri/pkl` — informasi PKL untuk siswa dan perusahaan | 4 |
| 3.11 | Chatbot: route handler, ruang lingkup dibatasi konten situs, rate limit, lazy load, aksesibel | 5 |
| 3.12 | `SponsorStrip` — 5 logo wajib | admin |
| 3.13 | Deploy ke VPS Jagoan Hosting: standalone + systemd + Nginx + TLS + cache header | admin |
| 3.14 | Publikasikan ke domain resmi sekolah | admin |

**Urutan dalam F3:** 3.1 → 3.2 → 3.5 lebih dulu (nilai tertinggi per usaha), lalu
3.4/3.3, lalu 3.9/3.8, lalu 3.11 terakhir. Chatbot adalah yang paling berisiko dan
paling mudah dipotong jika waktu habis — tetapi ia wajib, jadi sediakan versi
minimum yang jujur (FAQ berbasis retrieval dari konten situs) daripada versi ambisius
yang tidak selesai.

---

## 5. F4 — Performa & pengujian · 28 September – 12 Oktober

Fase ini menghasilkan **dua dari enam halaman deck final**. Jangan dikerjakan
belakangan.

| # | Tugas | Ref |
| --- | --- | --- |
| 4.1 | Verifikasi seluruh anggaran §3 pada perangkat referensi | `PERFORMANCE_RULES.md` §3 |
| 4.2 | Lighthouse mobile ≥90 pada 5 halaman kunci | §7 |
| 4.3 | Stress test 3 skenario (statis, form, spike); catat rps, p50/p95/p99, error, CPU, waktu pulih | §7 |
| 4.4 | Perbaiki temuan; **dokumentasikan apa yang gagal dan bagaimana diperbaiki** | §7 |
| 4.5 | Pemantauan: uptime check, log akses, health endpoint | §5 |
| 4.6 | Rencana cadangan: export statis sebagai jaring pengaman jika VPS gagal saat penjurian | §5 |
| 4.7 | Audit aksesibilitas penuh (Tab, zoom, NVDA, tanpa JS) | `ACCESSIBILITY.md` §4 |
| 4.8 | Deck final ≤10 halaman, template panitia | `COMPETITION_GUIDE.md` §6 |
| 4.9 | Latihan presentasi 7 menit + antisipasi QnA | — |

**Antisipasi QnA yang paling mungkin ditanyakan:**
- "Kenapa Next.js, bukan WordPress?" — jawabannya harus tentang performa terukur
  dan halaman statis, bukan tentang preferensi.
- "Bagaimana kalau trafik naik 10×?" — tunjukkan data stress test dan rencana.
- "Apa yang terjadi kalau chatbot mati?" — tunjukkan degradasi anggun.
- "Datanya dari mana?" — inilah gunanya `verification`. Bisa dijawab per-angka.
- "Siapa yang merawat ini setelah lomba?" — `DESIGN_BIBLE.md` P8.

---

## 6. Yang sengaja tidak dikerjakan

Ditulis eksplisit agar tidak muncul sebagai "ide bagus" di tengah jalan:

| Tidak dikerjakan | Alasan |
| --- | --- |
| Mode gelap | Tidak dinilai; menggandakan matriks uji kontras | 
| Internasionalisasi (EN) | Audiens berbahasa Indonesia; setengah-i18n lebih buruk daripada tidak ada |
| Portal siswa / e-learning | Di luar scope brief; sekolah sudah punya sistem sendiri |
| Blog dengan CMS penuh | Berita statis cukup untuk lomba; CMS adalah pekerjaan pasca-lomba |
| Animasi scroll lanjutan | Melanggar `MOTION_SYSTEM.md`; merugikan 40% nilai |
| Aplikasi mobile | Tidak diminta |
| PWA / offline | Nilai marginal untuk situs informasi |

---

## 7. Ringkasan risiko

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Sekolah tidak memberi data tepat waktu | Halaman jurusan & PPDB tidak bisa jujur | F0 dimulai hari ini; eskalasi dalam 5 hari; siapkan render `pending` yang jujur |
| Izin publikasi ke domain sekolah tidak keluar | **Gagal syarat lomba** | 0.2 prioritas tertinggi |
| Tenggat sebenarnya berbeda dari dokumen | Terlambat submit | 0.8 — konfirmasi ke panitia sekarang; asumsi kerja pakai tanggal terawal |
| VPS gagal saat penjurian | Kehilangan 40% nilai | 4.6 export statis cadangan |
| Chatbot tidak selesai | Kehilangan 1 dari 5 deliverable | Versi minimum berbasis retrieval, bukan ambisius |
| Foto tidak tersedia | Situs kembali terlihat generik | 2.5 dijadwalkan awal; F1 (tangan bekerja) menghindari masalah izin |
| Tim terpecah antara lomba dan sekolah | Semua mundur | Peran eksplisit (1.6); F1 tidak butuh coding berat |
