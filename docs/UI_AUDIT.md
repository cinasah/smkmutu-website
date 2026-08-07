# UI_AUDIT.md — Audit build saat ini

Diaudit 26 Juli 2026 terhadap commit kerja di `website/`. Build lulus
(`npm run build` → 29 route). Audit ini membaca seluruh source; tidak ada perubahan
kode yang dilakukan.

Skala severity:
**S1** = merusak kredibilitas atau menggugurkan syarat lomba ·
**S2** = merugikan nilai atau pengalaman secara nyata ·
**S3** = perbaikan kualitas.

---

## 0. Ringkasan eksekutif

Build ini adalah **template website *boarding school* premium yang di-rebrand
sebagian menjadi SMK Mutu**. Kerangka teknisnya rapi dan di atas rata-rata website
sekolah Indonesia. Isinya sebagian besar tidak benar, dan scope-nya tidak sesuai
lomba.

Setelah membaca seluruh source, pola yang muncul jelas: **pekerjaan struktur
dilakukan dengan baik, pekerjaan kebenaran tidak dilakukan sama sekali.** Ada 8 tipe
kartu, mega menu 478 baris dengan penanganan Escape dan klik-luar, JSON-LD untuk empat tipe
schema, dan `prefers-reduced-motion` dihormati di semua pembungkus animasi. Di
saat yang sama footer menampilkan NPSN yang salah, FAQ merender literal
`[CONTOH — mohon konfirmasi]`, dan enam guru fiktif lengkap dengan gelar akademik
ditampilkan sebagai staf sekolah nyata.

**Rekomendasi tingkat tinggi: pertahankan arsitektur, buang lapisan konten dan
setengah dari komponen visual, lalu bangun ulang scope sesuai lima deliverable
lomba.** Ini bukan proyek "poles UI".

---

## 1. Kekuatan yang harus dipertahankan

Jangan buang hal-hal ini saat redesign:

1. **Pemisahan konten dari presentasi.** Seluruh teks hidup di `lib/data/*.ts`
   dengan tipe di `types/index.ts`. Ini membuat perbaikan konten bisa dilakukan
   tanpa menyentuh JSX — aset paling berharga di repo ini.
2. **Registry ikon berbasis string** (`lib/icon-map.ts`) menjaga data tetap
   serializable lintas batas Server/Client. Keputusan yang matang.
3. **`lib/site.ts` sebagai sumber identitas tunggal**, lengkap dengan komentar
   `TODO: konfirmasi nomor WhatsApp & email resmi`. Penulisnya tahu apa yang belum
   terverifikasi — masalahnya kejujuran itu tidak konsisten diterapkan.
4. **SEO sudah matang**: `createMetadata()` menghasilkan canonical + OG + Twitter;
   `sitemap.ts` dan `robots.ts` otomatis; empat generator JSON-LD.
5. **Reduced-motion dihormati di semua tempat.** `Reveal`, `Stagger`, `Counter`,
   `Hero`, dan `SmoothScroll` semuanya memeriksa `useReducedMotion()` dan
   mengembalikan varian statis — bukan sekadar memperkecil durasi.
6. **Skip-link + landmark** ada di `app/layout.tsx:67-75`.
7. **Stretched-link pattern** di `NewsCard` (`cards.tsx:51`) benar: satu `<a>`
   dengan span absolut, bukan `<div onClick>`.

---

## 2. S1 — Kredibilitas & kepatuhan lomba

### 2.1 Sekolah yang salah

Situs ini mendeskripsikan sekolah yang tidak ada. SMK Muhammadiyah 7 Gondanglegi
adalah SMK tiga tahun dengan ~10 kompetensi keahlian. Yang dirender:

| Lokasi | Klaim | Realita |
| --- | --- | --- |
| `lib/data/programs.ts:11` | "Target bertahap: juz 30 (SD), 5 juz (SMP), 10 juz (SMA)" | Tidak ada SD/SMP/SMA |
| `lib/data/people.ts:122-156` | "Kepala SD", "Kepala SMP", "Kepala SMA" | — |
| `lib/data/misc.ts:130-195` | 8 prestasi berlabel level SD/SMP/SMA | — |
| `lib/data/home.ts:33` | "98% Alumni Diterima di PTN & Kampus Dunia" | Tidak terverifikasi |
| `lib/data/home.ts:34` | "12 Ha Kampus Hijau Terpadu" | Tidak terverifikasi |
| `lib/data/home.ts:31` | "1250+ Siswa Aktif dari 27 Provinsi" | Data publik 2015/16: ~2.300 siswa, mayoritas lokal |
| `lib/data/home.ts:21-23` | "Kurikulum Internasional — Cambridge Framework" | Tidak terverifikasi |
| `sections/home/hero.tsx:134` | "Kemitraan universitas di 5 benua" | Tidak terverifikasi |
| `lib/data/people.ts:3-157` | 6 guru + 6 pimpinan, nama & gelar lengkap, semuanya fiktif | Kepala sekolah publik: Munali |
| `lib/data/people.ts:177-243` | 5 testimoni bernama, termasuk "Alumni 2024 — Monash University" | Fiktif |

**Kenapa ini S1, bukan S2:** juri JHIC hampir pasti berbasis Jawa Timur.
Menampilkan orang bernama lengkap yang tidak bekerja di sekolah itu, dan prestasi
yang tidak pernah terjadi, adalah kegagalan integritas yang terlihat dalam satu
menit pengecekan. Kategori "Relevansi Masalah" (30–40% di babak awal) mengukur
seberapa tim memahami sekolahnya — konten ini membuktikan sebaliknya.

**Ironisnya, prestasi asli sekolah lebih kuat dari yang dikarang**: emas
International Islamic School Robotic Olympiad 2013, perak Special Olympics World
Summer Games Berlin 2023 (tenis meja), juara sayembara logo LKS Nasional 2024
(Fairuz Zava Al Fathir, DKV), Hizbul Wathan juara 4 kategori ME Confest 2025,
penghargaan SMK Unggul Utama 2024. Lihat `CONTENT_STRATEGY.md` §3.

### 2.2 Kontradiksi internal yang bisa dilihat di satu halaman

- `lib/site.ts:34` `founded: 1994` **vs** `lib/data/misc.ts:390-394` timeline
  "2009 — Peletakan Batu Pertama … 42 siswa SMP perintis".
  Halaman `/about` menampilkan keduanya.
- `components/layout/footer.tsx:150` hardcode `NPSN 20500000`
  **vs** `lib/site.ts:14` `npsn: "20517758"`. Yang benar adalah 20517758.
  Footer tampil di semua 29 halaman.
- `lib/data/levels.ts:56` menyebut SMK "berdiri sejak 1994", langsung membantah
  timeline di halaman yang sama.

### 2.3 Placeholder editorial bocor ke produksi

`lib/data/misc.ts` merender apa adanya ke pengguna:

- baris 77: `"… serta kuliner. [CONTOH — mohon konfirmasi daftar jurusan yang dibuka tahun ajaran ini.]"`
- baris 83, 89, 95, 101, 107, 119: enam jawaban FAQ diawali `[CONTOH]`

String-string ini juga masuk ke **FAQPage JSON-LD** (`lib/seo.ts:97`), artinya
teks "[CONTOH]" berpotensi muncul di hasil pencarian Google.

Ini sebetulnya tanda baik — seseorang menandai ketidakpastian alih-alih mengarang.
Tapi mekanismenya salah: penanda ketidakpastian harus ada di **tipe data**, bukan
di dalam string. Lihat `CONTENT_STRATEGY.md` §2.

### 2.4 Nol foto asli

`next/image` hanya muncul di `components/layout/logo.tsx`. Seluruh 60+ "foto" di
situs adalah `PlaceholderImage` — `<div>` gradien dengan ikon Lucide dan chip label.

Dampak:
- **Sekolah kejuruan dijual lewat bukti visual**: bengkel, dapur, studio DKV, lab
  farmasi, siswa memegang alat. Gradien biru tidak menjual apa pun.
- Setiap `PlaceholderImage` adalah `role="img"` dengan `aria-label` — jadi pembaca
  layar mengumumkan "gambar: siswa SMK praktik di bengkel" untuk sesuatu yang bukan
  gambar. Ini kebohongan aksesibilitas.
- `title={"Deskripsi gambar: " + prompt}` (`placeholder-image.tsx:53`) memunculkan
  tooltip prompt AI berbahasa Inggris saat hover — terlihat oleh pengunjung.

### 2.5 Scope lomba tidak terpenuhi

Tiga dari lima deliverable tidak ada sama sekali (BLUD, BKK/Career Center,
Chatbot); PPDB ada tetapi palsu (`components/forms/admission-form.tsx:24-28`
menunggu 1100 ms lalu menampilkan "Pendaftaran Awal Berhasil!" tanpa menyimpan
apa pun). Rincian: `COMPETITION_GUIDE.md` §2.

**Form yang berpura-pura berhasil lebih buruk daripada tidak ada form.** Orang tua
yang mendaftar akan menunggu telepon yang tidak akan pernah datang — teks sukses
secara eksplisit menjanjikan "Tim PPDB akan menghubungi Anda melalui WhatsApp dalam
1×24 jam".

---

## 3. S2 — Pola AI generik & keseragaman visual

Bagian ini menjawab permintaan spesifik: **di mana situs ini terlihat seperti
dihasilkan mesin.**

### 3.1 Ritme section: garis-garis putih/abu selama 16 section

`app/page.tsx` merender 16 section. Latarnya, berurutan:

```
hero(950) stats(950) white mist white mist 950 white mist white mist white mist white — CTA — mist white
```

Setelah section keempat, mata berhenti mendaftarkan pergantian putih↔`#f5f7fb`
sebagai informasi. Ini adalah tanda tangan paling khas dari halaman yang dirakit
section-demi-section tanpa komposisi keseluruhan. Sekolah benchmark
(`BENCHMARK_ANALYSIS.md` §2) memvariasikan **densitas dan bentuk**, bukan hanya
nilai latar.

### 3.2 Satu kartu, delapan nama

Delapan komponen kartu berbagi resep yang identik:

```
rounded-3xl + border border-line + bg-white + shadow-soft
+ transition-all duration-400 + hover:-translate-y-1.5 + hover:shadow-lift
```

Muncul di `cards.tsx` (NewsCard, EventCard, TeacherCard, ProgramCard,
FacilityCard, TestimonialCard), `why-us.tsx:20`, `academics.tsx:21`,
`achievements.tsx:58`. Hasilnya: berita, guru, fasilitas, dan prestasi punya bobot
visual yang sama persis. Tidak ada hierarki — semuanya "penting", jadi tidak ada
yang penting.

`rounded-3xl` (24 px) dipakai 103 kali di 39 file. Satu radius untuk chip, kartu,
panel mega menu, dan blok CTA raksasa. Radius seharusnya proporsional terhadap
ukuran elemen.

### 3.3 Kosakata dekoratif yang berulang

Tiga motif dipakai berulang tanpa maksud semantik:

- **Blob blur** — `size-[560px] rounded-full bg-gold-400/10 blur-3xl` di hero,
  `size-[520px]` + `size-[420px]` di footer, `size-40 blur-2xl` di kartu featured
  mega menu, dua blob di setiap `PlaceholderImage`. Ini "gradient mesh" default era
  2021–2023.
- **Glassmorphism** — `.glass` dan `.glass-dark` dipakai untuk navbar, chip hero,
  dropdown bahasa, panel mega menu, kartu melayang, dan chip label placeholder.
  `backdrop-filter: blur(16px) saturate(1.4)` pada elemen besar yang scroll adalah
  salah satu efek termahal di GPU mobile — dan dipakai di elemen `fixed` yang
  selalu ada. Lihat §5.2.
- **Underline SVG tulis tangan** di bawah judul hero (`hero.tsx:81-93`) —
  dekorasi "startup landing page" standar.

### 3.4 Copywriting bertekanan tinggi tanpa isi

Kalimat-kalimat ini bisa dipindah ke website sekolah mana pun tanpa perubahan:

- "Berpikir mendunia, berakar budaya" (`misc.ts:383`)
- "Setiap anak lahir membawa cahayanya sendiri" (`people.ts:164`)
- "Fisika bukan rumus untuk dihafal, tapi cara membaca keagungan semesta." (`people.ts:8`)
- "Di kelas kami, gagal itu data — kita perbaiki, lalu coba lagi." (`people.ts:47`)

Semua kutipan guru mengikuti pola retoris identik: *sanggahan + metafora*. Ini
ritme yang dihasilkan model bahasa, bukan cara manusia berbicara. Bandingkan
dengan kalimat apa pun dari siswa DKV yang memenangkan sayembara logo LKS.

### 3.5 Layout duplikat lintas halaman

- `sections/home/facilities.tsx` dan `app/facilities/page.tsx` menampilkan data
  yang sama dengan grid yang sama. Halaman kedua tidak menambah informasi.
- `sections/home/news-events.tsx` mengekspor `NewsSection` **dan** `EventsSection`
  yang keduanya adalah `SectionHeading` + grid, dirender berurutan di beranda —
  dua section identik secara struktural, berdampingan.
- `sections/home/gallery-preview.tsx` → `app/gallery/page.tsx`: grid yang sama,
  hanya jumlah item berbeda.
- Pola `SectionHeading(align="left") + tombol "Lihat semua" + grid` diulang di 6
  section beranda.

### 3.6 Navigasi menjanjikan lebih dari isinya

- `/academics/boarding` dan `/academics/smk` disajikan sebagai dua "jenjang"
  sejajar. Boarding bukan jenjang — ia adalah pilihan akomodasi di dalam SMK.
  IA ini akan membingungkan orang tua sejak menu pertama.
- **Tidak ada halaman "Jurusan"**, padahal itu satu-satunya keputusan terbesar yang
  diambil calon siswa SMK, dan secara eksplisit disebut di brief lomba.
- Language switcher (`navbar.tsx:245-293`) menampilkan "English — SEGERA".
  Kontrol yang tidak melakukan apa pun. Hapus sampai i18n benar-benar ada.
- `footer.tsx:151` menautkan "Kebijakan Privasi" ke `/faq`. Tautan menyesatkan;
  situs yang mengumpulkan data pendaftaran anak di bawah umur membutuhkan
  kebijakan privasi sungguhan.

---

## 4. S2 — Hierarki, tipografi, spacing, mobile

### 4.1 Hierarki

- **Beranda punya 16 section dengan berat yang hampir seragam.** Tidak ada satu
  pun momen yang secara visual berteriak "ini yang paling penting". Untuk SMK,
  yang paling penting adalah: jurusan apa saja, ke mana lulusannya, bagaimana
  cara daftar. Ketiganya terkubur di posisi 4, tidak ada, dan 16.
- `SectionHeading` memaksa struktur eyebrow+judul+deskripsi ke **semua** section.
  Ketika setiap section punya eyebrow, eyebrow berhenti menandakan apa pun.
- `StatsSection` menempatkan empat angka besar tepat di bawah hero. Karena semua
  angka fiktif, ini menghabiskan posisi paling mahal di halaman untuk klaim yang
  tidak bisa dipertahankan.

### 4.2 Tipografi

- Skala di `globals.css:151-201` **melompat tidak konsisten**. `heading-3`
  (1,375–1,75 rem) ke `heading-4` (1,125–1,25 rem) adalah rasio ~1,27; `heading-2`
  ke `heading-3` ~1,43; `heading-1` ke `heading-2` ~1,4. Rasio yang tidak stabil
  membuat hierarki terasa acak pada ukuran layar tertentu.
- **Hanya ada satu ukuran body** (`body-lg`, 1,125 rem/1,75). Teks kartu memakai
  `text-sm` dan `text-xs` langsung di JSX — sistem tipografi diabaikan di tempat
  yang paling sering muncul.
- **Bobot huruf terlalu berat, terlalu sering.** `font-bold`/`font-extrabold`
  dipakai untuk judul kartu, nama, label, nav, dan tombol. Tidak ada nada tengah.
- **Measure terlalu lebar.** `container-site` max-width 1440 px; `SectionHeading`
  dibatasi `max-w-3xl` (48 rem ≈ 90 karakter) — di atas batas nyaman 60–75
  karakter. Paragraf isi berita (`app/news/[slug]`) tidak dibatasi sama sekali.
- Bahasa Indonesia rata-rata **~15% lebih panjang** dari bahasa Inggris untuk makna
  yang sama; skala yang dirancang untuk copy Inggris menghasilkan judul yang
  membungkus canggung di 375 px. Detail: `TYPOGRAPHY_GUIDE.md` §6.

### 4.3 Spacing

- `section-pad` (4/6/8 rem) dipakai seragam oleh **hampir semua** section. Jarak
  yang sama antara semua hal = tidak ada pengelompokan. Section yang berhubungan
  (Berita + Agenda) seharusnya lebih rapat daripada yang tidak berhubungan.
- `container-site` padding melompat 1,25 → 2 → 3 → 4 rem. Pada 1440 px+, konten
  memiliki 4 rem padding tetapi lebar teks tidak dibatasi ulang — baris menjadi
  sangat panjang di monitor lebar.
- Hero memakai `pt-40 pb-28`. Dengan `min-h-svh`, di layar pendek (768×600, umum
  di lab komputer sekolah) konten hero terpotong.

### 4.4 Mobile

- **Mega menu hilang total di bawah 1280 px** (`xl:flex`). Drawer mobile meratakan
  dua kolom bermakna menjadi satu daftar tanpa judul kolom
  (`navbar.tsx:402` `columns.flatMap(...)`) — deskripsi link dibuang. Pengguna
  mobile mendapat navigasi yang jauh lebih miskin, padahal mayoritas orang tua di
  Malang mengakses lewat ponsel.
- Kartu melayang hero `hidden lg:block` (`hero.tsx:139`). Tiga proof point
  (akreditasi, kurikulum, prestasi) **hilang seluruhnya di mobile**. Bukti
  kepercayaan sebaiknya di-prioritaskan mobile, bukan dibuang.
- `FacilityCard` (`cards.tsx:192`) menyembunyikan deskripsi di balik hover pada
  `sm:` ke atas — di mobile deskripsi tampil `line-clamp-2`, di desktop hanya
  muncul saat hover. Perilaku terbalik dari yang diharapkan, dan konten hover-only
  tidak dapat diakses lewat keyboard atau touch.
- `AchievementsSection` memakai baris horizontal `w-80 shrink-0` — marquee
  horizontal di mobile berkompetisi dengan scroll vertikal.
- Tombol "Pendaftaran" di navbar `hidden sm:block` — CTA utama hilang di layar
  terkecil, tersisa hanya di dalam drawer.

---

## 5. S2 — Animasi & performa

### 5.1 Smooth scroll ganda

`globals.css:114` menetapkan `html { scroll-behavior: smooth }` **dan**
`SmoothScroll` menjalankan Lenis dengan `lerp: 0.12`. Dua mekanisme easing scroll
berlapis: anchor jump akan terasa berlawanan atau tersendat. Pilih satu.

Lebih mendasar: **Lenis merampas scroll native.** Ia memutus scroll-anchoring
browser, mengubah kecepatan roda yang sudah dikenal pengguna, dan menambah
~15 KB gzip untuk efek yang tidak diminta siapa pun. Untuk situs sekolah yang
diakses lewat ponsel kelas menengah, biaya ini tidak terbayar.
Rekomendasi: hapus. Lihat `MOTION_SYSTEM.md` §5.

### 5.2 Beban compositing

- `.glass` pada `<header>` `fixed` = `backdrop-filter: blur(16px) saturate(1.4)`
  yang dievaluasi ulang setiap frame saat scroll, di seluruh lebar viewport.
  Ini penyebab jank paling umum di Android mid-range.
- Hero menjalankan dua `useTransform` yang terikat `scrollYProgress` — satu
  menggerakkan latar `scale-110`, satu memudarkan seluruh blok konten. Ditambah
  tiga kartu dengan `animation: float` CSS infinite.
- **Enam animasi infinite** terdaftar di `@theme` (`float`, `float-slow`,
  `marquee`, `scroll-dot`, `shimmer`, `spin-slow`). Animasi tak berujung mencegah
  browser mengistirahatkan compositor dan menguras baterai.
- 16 section masing-masing memasang `IntersectionObserver` lewat `whileInView`.

### 5.3 Animasi tanpa maksud

Setiap section masuk dengan gerakan yang sama (`Reveal` variant `up`, y=36,
durasi 0,7 s). Pada halaman 16 section, pengguna men-scroll melalui 16 fade-up
identik. Animasi yang seragam sama saja dengan tidak ada animasi — hanya lebih
lambat. Lihat `MOTION_SYSTEM.md` §3.

`Counter` menganimasikan angka selama 1,8 detik dengan easeOutExpo. Angka yang
dianimasikan adalah data fiktif (§2.1).

### 5.4 Aset & konfigurasi

- `public/logo.png` dan `app/icon.png` **byte-identik**, 102.132 B masing-masing.
  102 KB dikirim untuk logo yang dirender **48×48 px**, dengan `unoptimized`
  (`logo.tsx:21`) sehingga Next.js tidak boleh mengecilkannya. Seharusnya SVG,
  atau PNG ≤4 KB.
- `next.config.ts` kosong — tidak ada `images.formats`, tidak ada
  `output: "standalone"` (wajib untuk VPS), tidak ada header cache.
- 17 komponen memakai `"use client"`; `framer-motion` di-import di 12 di antaranya.
  Bundel animasi ikut ke hampir setiap halaman untuk efek yang mayoritas bisa
  dilakukan CSS.
- Tidak ada `loading.tsx` kecuali di `/news`; tidak ada `error.tsx` di mana pun.

---

## 6. S2 — Aksesibilitas

Diverifikasi terhadap WCAG 2.2 AA. Detail per komponen: `ACCESSIBILITY.md`.

### 6.1 Kontras — gagal, dan gagal di mana-mana

| Pasangan | Rasio | Syarat | Status |
| --- | --- | --- | --- |
| `text-gold-600` `#c28c0a` di atas putih — **eyebrow di setiap `SectionHeading`**, 16 lokasi | **2,97:1** | 4,5:1 | ❌ Gagal AA |
| `:focus-visible` outline `gold-500` `#e6b31b` di atas putih (`globals.css:129`, `button.tsx:7`) | **1,94:1** | 3:1 (1.4.11) | ❌ Gagal |
| `text-red-500` pesan error form (`admission-form.tsx:153`) | 3,76:1 | 4,5:1 | ❌ Gagal |
| `border-line` `#e4e9f2` sebagai batas input | 1,2:1 | 3:1 (1.4.11) | ❌ Gagal |
| `text-slate-blue` `#46557a` di atas putih | 7,32:1 | 4,5:1 | ✅ |
| `text-primary-100/75` di atas `primary-950` | 7,68:1 | 4,5:1 | ✅ |
| `text-gold-400` di atas `primary-950` | 10,6:1 | 4,5:1 | ✅ |

Eyebrow gagal adalah temuan paling luas — muncul di setiap section di setiap
halaman. Gold pertama yang lolos AA di atas putih adalah **`gold-700` `#9b660c`
(4,88:1)**; untuk ring fokus, `gold-700` memberi 4,88:1 (aman di atas syarat 3:1).

### 6.2 Struktur & semantik

- `PlaceholderImage` memakai `role="img"` + `aria-label` untuk elemen yang bukan
  gambar. Pembaca layar mengumumkan foto yang tidak ada (§2.4).
- Mega menu: `<button aria-expanded aria-haspopup>` tetapi **tidak ada
  `aria-controls`**, panel tidak punya `id`, dan tidak ada manajemen fokus — Tab
  dari tombol tidak masuk ke panel secara terkontrol. Menu juga terbuka pada
  `onMouseEnter` tanpa niat/delay, sehingga menyapu mouse melintasi nav membuka
  dan menutup panel secara beruntun.
- Listener `window.addEventListener("click", …)` (`navbar.tsx:59`) menutup menu —
  tetapi tidak ada penanganan `focusout`, sehingga menu tetap terbuka saat fokus
  keluar lewat keyboard.
- Kutipan guru di `TeacherCard` hanya muncul saat `group-hover` — tidak dapat
  dijangkau keyboard maupun sentuh.
- `formatDate` menghasilkan teks Indonesia tetapi `<html lang="id">` benar; namun
  seluruh label placeholder berbahasa Inggris ("Global Classroom", "Learning
  Commons", "Sport Center", "Campus Tour Sabtu") tercampur tanpa `lang="en"`.
- Modal pencarian (`ui/modal.tsx` dipakai `navbar.tsx:354`) — perlu diverifikasi
  focus trap dan pengembalian fokus; `autoFocus` pada input sudah ada.
- Tidak ada `aria-live` untuk state sukses form kecuali `role="status"` di
  `admission-form.tsx:33` (benar). `contact-form` dan `newsletter-form` perlu dicek
  ulang untuk pola yang sama.

### 6.3 Formulir

Form pendaftaran meminta **nama lengkap anak, tanggal lahir, sekolah asal, nama
orang tua, email, dan nomor WhatsApp** — data pribadi anak di bawah umur — lalu
membuangnya (`admission-form.tsx:24-28`). Tidak ada kebijakan privasi, tidak ada
pernyataan retensi data, tidak ada HTTPS-only guarantee yang terdokumentasi.
Ini masalah hukum, bukan hanya UX.

---

## 7. Daftar perbaikan berdampak tertinggi

Diurutkan berdasarkan (dampak nilai lomba) ÷ (usaha). Rencana lengkap dengan
ketergantungan ada di `PROJECT_TASKS.md`.

| # | Tindakan | Sev | Usaha |
| --- | --- | --- | --- |
| 1 | Hapus seluruh konten fiktif; ganti dengan fakta terverifikasi + tandai sisanya `needsVerification` | S1 | M |
| 2 | Perbaiki NPSN footer, `/icon.svg`, timeline 2009 vs 1994, buang string `[CONTOH]` | S1 | S |
| 3 | Re-scope IA: Jurusan (10 kompetensi keahlian) menggantikan "jenjang"; tambah Lulusan Terbaik + Kerja Sama Industri | S1 | L |
| 4 | Bangun 4 deliverable lomba yang hilang (PPDB nyata, BLUD, BKK, Chatbot) | S1 | XL |
| 5 | Foto asli menggantikan `PlaceholderImage`, via `next/image` | S1 | L |
| 6 | `gold-600` → `gold-700` untuk teks di atas putih; ring fokus → `gold-700` | S2 | S |
| 7 | Hapus Lenis + `scroll-behavior: smooth` ganda | S2 | S |
| 8 | `output: "standalone"` + konfigurasi image + header cache di `next.config.ts` | S2 | S |
| 9 | Logo → SVG; hapus PNG 102 KB duplikat | S2 | S |
| 10 | Pecah 16 section beranda menjadi **9** dengan hierarki nyata (`HOMEPAGE_STRATEGY.md` §3) | S2 | M |
| 11 | Kurangi 8 varian kartu menjadi 3 tingkat prominence | S2 | M |
| 12 | Navigasi mobile setara desktop (pertahankan judul kolom + deskripsi) | S2 | M |
| 13 | Hapus language switcher palsu; tulis kebijakan privasi sungguhan | S2 | S |
| 14 | Ganti `.glass` pada header fixed dengan latar solid saat scroll | S2 | S |
| 15 | Turunkan animasi infinite dari 6 menjadi ≤1 | S3 | S |
