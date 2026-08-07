# COMPETITION_GUIDE.md — JHIC 2.0, Web Development

Sumber: *Web Development Guideline — Jagoan Hosting Infra Competition 2.0* (51 hlm,
PDF di root workspace). Dokumen ini menerjemahkan brief lomba menjadi keputusan
teknis. Kalau ada konflik antara selera desain dan dokumen ini, **dokumen ini menang**.

---

## 1. Temuan yang mengubah segalanya

Brief lomba tidak menilai keindahan sebagai kategori tersendiri.

**Bobot penilaian Final Day (hlm. 43):**

| Bobot | Kategori | Apa yang sebenarnya diukur |
| --- | --- | --- |
| **40%** | Performa Website | Kestabilan akses, kecepatan loading, tahan trafik tinggi |
| **25%** | Kreativitas & Inovasi | Keunikan pendekatan desain **dan** pengembangan |
| **20%** | Copywriting & Business Digital | Struktur penyampaian ide + strategi promosi |
| **15%** | Presentasi & QnA | Ketenangan dan kesiapan tim |

Konsekuensi yang harus diterima tim:

- **Performa adalah kategori terbesar, dan 100% ada di tangan engineering.**
  Satu hero video 8 MB bisa merusak 40% nilai. Anggaran performa mengikat semua
  keputusan desain — lihat `PERFORMANCE_RULES.md`.
- **Desain hanya masuk lewat "Kreativitas & Inovasi" (25%), berbagi tempat
  dengan inovasi teknis.** Redesign visual murni memperebutkan sebagian kecil
  dari seperempat nilai. Redesign yang membawa *fitur* baru (chatbot, career
  center, PPDB tracking) memperebutkan seluruhnya.
- **Copywriting punya bobot 20% — sama besar dengan setengah nilai performa.**
  Ini kategori yang paling sering diabaikan peserta dan paling murah untuk
  dimenangkan. Lihat `CONTENT_STRATEGY.md`.
- Tidak ada poin untuk aksesibilitas. Kami tetap mengerjakannya — lihat §7.

**Bobot penilaian tahap sebelumnya**, karena tahap ini yang menentukan lolos atau tidak:

| Tahap | Bobot |
| --- | --- |
| Technical & Administration Selection (hlm. 22) | Pitch Deck & Prototype **50%** · Relevansi Masalah **30%** · Kelengkapan Administrasi **20%** |
| Preliminary (hlm. 31) | Relevansi Masalah **40%** · Relevansi Prototipe **25%** · Kreativitas & Inovasi **20%** · Presentasi & QnA **15%** |
| Short Bootcamp (hlm. 35) | Hasil Akhir Web & Pitch Deck **40%** · Partisipasi Aktif **40%** · Absensi **20%** |

Perhatikan: pada dua tahap awal, **"Relevansi Masalah" adalah kategori tunggal
terbesar (30% lalu 40%)**. Juri ingin bukti bahwa tim memahami masalah nyata SMK
Mutu — bukan bahwa tim bisa membuat halaman cantik. Ini justru menguntungkan kita:
audit di `UI_AUDIT.md` adalah bahan mentah untuk slide "Latar Belakang Masalah".

---

## 2. Lima deliverable wajib (hlm. 7)

Website yang dihasilkan **mencakup**:

| # | Deliverable | Status di repo saat ini |
| --- | --- | --- |
| 1 | Landing Page Utama — **Lulusan Terbaik, Kerja Sama Industri, Jurusan, Prestasi** | ⚠️ Sebagian. Ada "Prestasi" (fiktif) & "Jenjang" (salah konsep). **Tidak ada** Lulusan Terbaik. **Tidak ada** Kerja Sama Industri. "Jurusan" tidak ada — diganti "Boarding/SMK". |
| 2 | **Website PPDB** | ⚠️ Ada `/admissions` + form, tetapi submit disimulasikan (`admission-form.tsx:24-28`). Tidak ada penyimpanan, notifikasi, atau pelacakan status. |
| 3 | **Promosi Produk Unggulan Sekolah (BLUD)** | ❌ Tidak ada. |
| 4 | **PKL & Career Center (BKK)** | ❌ Tidak ada. |
| 5 | **AI Integrated Website (ChatBot)** | ❌ Tidak ada. |

**Penilaian jujur: repo saat ini memenuhi ~15% dari scope lomba.** Situs sekarang
adalah brosur *boarding school* premium; yang diminta adalah *platform SMK* dengan
lima fungsi bisnis. Ini bukan pekerjaan redesign, ini pekerjaan re-scope.

Catatan istilah, karena akan ditanya juri:
- **BLUD** (Badan Layanan Umum Daerah) — dalam konteks SMK, unit produksi/*teaching
  factory* yang menjual barang & jasa hasil karya siswa. SMK Mutu punya bahan nyata:
  otomotif, kuliner, DKV, farmasi, perhotelan.
- **BKK** (Bursa Kerja Khusus) — lembaga resmi di SMK yang menyalurkan lulusan ke
  dunia kerja. Ini adalah *fitur pembeda paling kuat* SMK dibanding SMA, dan situs
  saat ini sama sekali tidak memanfaatkannya.

---

## 3. Timeline & posisi kita

Hari ini **26 Juli 2026**.

| Tanggal | Milestone | Sisa waktu |
| --- | --- | --- |
| 19 Jun – 14 Agu 2026 | Registrasi + upload administrasi + pitch deck + esai | **19 hari** |
| 14 Agu 2026, 16.59 WIB | **Deadline pengumpulan administrasi & pitch deck** | 19 hari |
| 29 Agu 2026 | Pengumuman lolos | |
| 31 Agu 2026 | Technical meeting | |
| 31 Agu – 4 Sep 2026 | Revisi pitch deck + submission final deck | |
| 12 Sep 2026 | Kick-off & Preliminary (hybrid; luar Jawa boleh online) | |
| 18 Sep 2026 | Pengumuman lolos bootcamp | |
| 21–24 Sep 2026 | Short bootcamp online, 4 sesi × 2 jam | |
| 17 Okt 2026 | **Final Day + Awarding, offline di Yogyakarta** | |

> **Inkonsistensi di dokumen sumber — konfirmasi ke panitia.** Hlm. 38 menyebut
> finalisasi website & PPT "Minggu, 27 September 2026", hlm. 42 menyebut
> "12 Oktober 2025", hlm. 5 menyebut Final Day "17 Oktober 2026". Beberapa halaman
> masih bertahun 2025. **Asumsi kerja kami: kunci semua deliverable pada 27
> September 2026** — tanggal paling awal, jadi paling aman. Tanyakan ke Min Rey
> (+62 851 4116 2580) untuk kepastian.

Implikasi perencanaan: 19 hari ke depan bukan untuk membangun website, melainkan
untuk **memenangkan babak seleksi** — yang dinilai dari pitch deck, prototype, dan
ketepatan identifikasi masalah (80% bobot gabungan). Urutan kerja ada di
`PROJECT_TASKS.md`.

---

## 4. Syarat administratif yang mengikat produk

- **Tim 3–5 orang** dengan peran eksplisit (hlm. 21): System Administrator, DevOps,
  UI/UX, Copywriter, Digital Business. Struktur peran ini adalah petunjuk kuat
  tentang apa yang akan ditanya juri. Setiap peran harus punya bukti kerja di
  produk akhir — DevOps tanpa CI/CD atau monitoring akan terlihat kosong saat QnA.
- **Guru pembimbing wajib terdaftar** (tidak wajib hadir tiap sesi).
- **Peserta bukan juara 1–3 JHIC 1.0.**
- **Wajib mencantumkan 5 logo** di website sekolah dan setiap halaman PPT (hlm. 37):
  JHIC, Jagoan Hosting, Komdigi, Garuda Spark, Ngalup.
  → Rencanakan slot ini sejak awal di footer sebagai baris "Didukung oleh", bukan
  ditempel di akhir. Lihat `COMPONENT_SYSTEM.md` §6 (`SponsorStrip`).
- **Website wajib diimplementasikan ke website resmi sekolah** (hlm. 33).
  → Artinya perlu izin dan koordinasi dengan pihak sekolah **sekarang**, bukan
  bulan Oktober. Ini risiko jadwal terbesar yang tidak ada di tangan tim.
- **Foto tim & personal wajib HD, berseragam, pencahayaan jelas** (hlm. 20).

---

## 5. Kendala deployment — ini mengubah arsitektur

**Hlm. 49, Q11: "hasil karya yang dibuat peserta wajib di-deploy di server Jagoan
Hosting."** Bootcamp menyediakan **VPS**, bukan platform serverless (hlm. 33).

Konsekuensi:

1. **`vercel.json` dan `.vercel/` di repo adalah jejak arsitektur yang salah.**
   Boleh dipakai untuk *preview* internal, tidak boleh jadi target akhir.
2. Next.js harus dijalankan sebagai **Node long-running process** di VPS:
   `output: "standalone"` di `next.config.ts`, dijalankan lewat systemd atau PM2,
   di belakang reverse proxy (Nginx/Caddy) yang menangani TLS, gzip/brotli, dan
   cache header aset statis.
3. **`next/image` default butuh optimizer runtime.** Di VPS tanpa CDN, ini adalah
   titik lemah CPU saat stress test. Dua opsi, pilih satu dan catat alasannya di
   deck: (a) pra-optimasi semua foto ke AVIF/WebP saat build dan pakai
   `unoptimized`, atau (b) biarkan optimizer jalan dengan cache disk persisten
   yang di-warm sebelum penjurian. **Rekomendasi: (a)** — deterministik, nol CPU
   saat trafik puncak. Detail: `PERFORMANCE_RULES.md` §5.
4. Fitur yang menuntut server (form PPDB, chatbot) sekarang **mungkin** karena kita
   punya VPS — tapi juga menjadi **beban stress test**. Rancang keduanya dengan
   rate limit dan degradasi anggun sejak awal.

---

## 6. Isi deck (jangan dikarang ulang)

**Deck seleksi & preliminary** (hlm. 24–25), 6 halaman:
Cover → Latar Belakang Masalah (masalah, data/fakta pendukung, dampak) → Kondisi
Website Saat Ini (detailkan fitur yang sudah ada) → Hasil Prototype → Business
Impact (manfaat + potensi implementasi) → Timeline & Pengembangan Selanjutnya.

**Deck bootcamp & final** (hlm. 39–40), maks. 10 halaman, **wajib template panitia**
(`to.jagoanhosting.com/deckjhic2026`):
Cover → Fitur & Teknologi → Optimasi & Strategi Skalabilitas → Uji Performa & Hasil
Analisis (metode, tools, skema pengujian, rencana peningkatan) → Hasil Deploy
Website → Kesimpulan.

Perhatikan bahwa **dua dari enam halaman deck final adalah tentang performa dan
pengujian**. Itu konsisten dengan bobot 40%. Data untuk halaman-halaman itu harus
dikumpulkan selama pengembangan, bukan dikarang malam sebelumnya — protokol
pengukurannya ada di `PERFORMANCE_RULES.md` §7.

Aturan keras: PPT dikunci saat dikumpulkan. Mengubah isi setelah submit → panitia
menampilkan versi awal (hlm. 38).

---

## 7. Di mana kami sengaja melampaui brief

Tiga hal tidak dinilai secara eksplisit tetapi tetap kami kerjakan, dengan alasan:

- **Aksesibilitas (WCAG 2.2 AA).** Bukan demi poin, tapi karena (a) situs sekolah
  negeri/swasta melayani publik termasuk penyandang disabilitas, (b) perbaikan
  a11y — heading benar, kontras, fokus, label — hampir seluruhnya juga perbaikan
  SEO dan kejelasan, yang **memang** dinilai lewat Copywriting.
- **Kejujuran konten.** Mengarang prestasi sekolah nyata adalah risiko diskualifikasi
  reputasional yang tidak sebanding dengan manfaat apa pun. Juri kemungkinan besar
  orang Malang/Jawa Timur; klaim "kampus hijau 12 hektar" akan langsung terbaca palsu.
- **Ketahanan operasional pasca-lomba.** Website ini akan hidup di domain sekolah
  setelah 17 Oktober. Membangun sesuatu yang hanya bisa dirawat oleh tim lomba
  adalah kegagalan yang tertunda.

---

## 8. Checklist penyerahan

**Sebelum 14 Agustus 2026, 16.59 WIB**
- [ ] Nama tim; data diri + CV 3–5 anggota; data guru pembimbing
- [ ] Twibbon tiap anggota (`jagoanhosting.com/jhic-twibbon/`)
- [ ] Foto tim bersama guru + foto personal, HD, berseragam
- [ ] Pitch deck 6 halaman sesuai struktur §6
- [ ] Esai sesuai kategori lomba
- [ ] Pembayaran biaya komitmen — **email harus identik** dengan email pendaftaran tim
- [ ] Bergabung grup WhatsApp resmi JHIC 2.0

**Sebelum finalisasi (asumsi 27 Sep 2026)**
- [ ] Website live di VPS Jagoan Hosting, domain sekolah, HTTPS aktif
- [ ] 5 logo sponsor tampil di website dan setiap halaman PPT
- [ ] Lima deliverable §2 berfungsi, bukan mockup
- [ ] Hasil stress test terdokumentasi dengan tools & skema (`PERFORMANCE_RULES.md` §7)
- [ ] Deck final ≤10 halaman memakai template panitia
- [ ] Minimal 1 laptop + charger disiapkan untuk hari-H offline
