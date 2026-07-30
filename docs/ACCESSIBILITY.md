# ACCESSIBILITY.md — Aksesibilitas

**Target: WCAG 2.2 Level AA.**

Aksesibilitas tidak dinilai dalam lomba. Kami tetap mengerjakannya karena situs
sekolah melayani publik, dan karena hampir setiap perbaikan a11y — heading yang
benar, kontras yang cukup, label yang jelas — juga memperbaiki kejelasan dan SEO,
yang **memang** dinilai (`COMPETITION_GUIDE.md` §7).

---

## 1. Apa yang sudah benar

Ini di atas rata-rata untuk proyek Next.js, dan harus dijaga saat refactor:

- **Skip link** ke `#konten-utama` (`app/layout.tsx:67-75`), dengan pola
  `sr-only` → `focus:not-sr-only` yang benar.
- **`<html lang="id">`** (`layout.tsx:64`).
- **Landmark**: `<header>`, `<nav aria-label>`, `<main id>`, `<footer>` semua ada.
- **`prefers-reduced-motion` dihormati secara nyata** — `Reveal`, `Stagger`,
  `Counter`, `Hero`, dan `SmoothScroll` mengembalikan varian statis, bukan versi
  cepat. Ini dilakukan dengan benar.
- **Stretched link** (`cards.tsx:49-53`) memakai `<a>` sungguhan, bukan
  `<div onClick>`.
- **`role="status"`** pada konfirmasi form pendaftaran (`admission-form.tsx:33`).
- **`aria-hidden="true"`** konsisten pada ikon dekoratif.
- **Zoom tidak dinonaktifkan** (`layout.tsx:54-58`).
- **Escape menutup mega menu** (`navbar.tsx:46-51`).
- **`viewport` tanpa `maximumScale`** — benar.

---

## 2. Defek yang harus diperbaiki

Diurutkan berdasarkan jumlah pengguna yang terdampak.

### A11Y-1 — Kontras gagal di setiap halaman · **Blocker**
`text-gold-600` `#c28c0a` di atas putih = **2,97:1** (butuh 4,5:1). Ini warna
`eyebrow` di **setiap** `SectionHeading` di **setiap** halaman.
**Perbaikan:** `gold-600` → `gold-700` (4,88:1). Tabel lengkap: `COLOR_SYSTEM.md` §4.

Enam belas lokasi pada latar terang:
`section-heading.tsx:33` · `navbar.tsx:146,282` · `logo.tsx:37` · `cards.tsx:160` ·
`sections/home/academics.tsx:31` · `achievements.tsx:70` · `student-life.tsx:48,75` ·
`app/academics/page.tsx:97` · `app/academics/[level]/page.tsx:74` ·
`app/achievements/page.tsx:84` · `app/admissions/page.tsx:129,152` ·
`app/about/page.tsx:66,168` · `app/scholarships/page.tsx:62` ·
`app/student-life/page.tsx:84`.

*Catatan:* `footer.tsx` memakai `text-gold-400` di atas `primary-950` (10,6:1) —
itu **lolos** dan tidak perlu diubah.

### A11Y-2 — Ring fokus tak terlihat · **Blocker**
`outline: 3px solid var(--color-gold-500)` = **1,94:1** di atas putih.
Melanggar WCAG 1.4.11 dan 2.4.13. Dua lokasi: `globals.css:129` (global) dan
`button.tsx:7` (`focus-visible:outline-gold-500`).
**Perbaikan:** `gold-700` di latar terang, `gold-300` di latar gelap.

### A11Y-3 — Ring fokus tertutup header · **Serius**
Header `fixed` + announcement bar ≈ 118 px. Elemen yang difokuskan lewat anchor
tersembunyi di baliknya. Melanggar WCAG 2.2 kriteria 2.4.11.
**Perbaikan:** `scroll-margin-top: 8rem` pada `[id]` — `COLOR_SYSTEM.md` §5.

### A11Y-4 — Gambar palsu diumumkan sebagai gambar · **Serius**
`PlaceholderImage` memakai `role="img"` + `aria-label="Siswa SMK praktik di
bengkel…"` untuk `<div>` gradien (`placeholder-image.tsx:50-52`). Pembaca layar
mengumumkan 60+ foto yang tidak ada. Selain itu `title={...prompt}` (baris 53)
membocorkan prompt AI berbahasa Inggris sebagai tooltip.
**Perbaikan:** hapus komponen; ganti dengan foto asli (`PHOTOGRAPHY_GUIDE.md`).

### A11Y-5 — Informasi hanya tersedia saat hover · **Serius**
Tidak dapat dijangkau keyboard maupun sentuh:
- Kutipan guru — `cards.tsx:122` (`opacity-0 group-hover:opacity-100`)
- Deskripsi fasilitas — `cards.tsx:192` (`sm:max-h-0 sm:group-hover:max-h-24`)

**Perbaikan:** tampilkan permanen, atau jadikan disclosure yang dapat difokuskan.

### A11Y-6 — Mega menu tidak lengkap secara ARIA · **Serius**
`navbar.tsx:108-123`: ada `aria-expanded` dan `aria-haspopup`, tetapi
**tidak ada `aria-controls`** dan panel tidak punya `id`. Tidak ada manajemen
fokus; tidak ada penanganan `focusout` sehingga menu tetap terbuka saat fokus
keyboard keluar. Menu juga terbuka pada `onMouseEnter` tanpa niat/delay.
**Perbaikan:** buka dengan klik (`UX_GUIDELINES.md` §2), tambahkan `aria-controls`
+ `id`, tangani `focusout`.

### A11Y-7 — Navigasi mobile kehilangan informasi · **Serius**
`navbar.tsx:402` `columns.flatMap(...)` membuang judul kelompok dan deskripsi link.
Pengguna mobile — mayoritas audiens — mendapat navigasi lebih miskin. Bukan
kegagalan kriteria WCAG tunggal, tetapi kegagalan paritas yang nyata.

### A11Y-8 — Pesan error gagal kontras · **Serius**
`admission-form.tsx:153` memakai `text-red-500` (`#ef4444`) = **3,76:1**.
**Perbaikan:** `--color-danger` `#b3261e` (5,9:1).

### A11Y-9 — Border kontrol form gagal kontras non-teks · **Sedang**
`border-line` `#e4e9f2` di atas putih = **1,2:1**; WCAG 1.4.11 menuntut 3:1 untuk
batas komponen interaktif.
**Perbaikan:** border input memakai `primary-200` atau `slate-blue` @40%.
`border-line` tetap boleh untuk pemisah dekoratif.

### A11Y-10 — Ukuran huruf di bawah minimum · **Sedang**
`text-[10.5px]` (`logo.tsx:37`), `text-[11px]` (badge, eyebrow mega menu).
**Perbaikan:** minimum 12 px untuk label, 14 px untuk teks yang harus dibaca.

### A11Y-11 — Pencarian tidak punya semantik combobox · **Sedang**
`navbar.tsx:419-477`: tidak ada `role="combobox"`, `aria-expanded`,
`aria-activedescendant`, dan hasil tidak dapat dinavigasi dengan panah.
`aria-live="polite"` ada pada `<ul>` — benar, tetapi jumlah hasil tidak diumumkan.

### A11Y-12 — Teks Inggris tanpa `lang` · **Ringan**
"Learning Commons", "Global Classroom", "Sport Center", "Campus Tour Sabtu"
tersebar di `lib/data/*`. Pembaca layar Indonesia akan melafalkannya salah.
**Perbaikan utama:** ganti ke bahasa Indonesia (`BRAND_GUIDE.md` §4). Untuk istilah
yang memang harus Inggris, bungkus `<span lang="en">`.

### A11Y-13 — Tidak ada halaman error · **Ringan**
Tidak ada `error.tsx` sama sekali; `loading.tsx` hanya di `/news`.
Kegagalan tanpa penjelasan adalah masalah aksesibilitas kognitif.

---

## 3. Syarat per komponen

Ini kontrak. Komponen tanpa ini tidak lolos review.

**Tombol / tautan**
`<button>` untuk aksi, `<a>` untuk navigasi · nama yang dapat diakses · ring fokus
terlihat · target ≥44×44 px di sentuh · bukan `<div onClick>`.

**Mega menu / dropdown**
`aria-expanded` + `aria-haspopup` + `aria-controls`→`id` panel · buka dengan klik ·
Escape menutup dan mengembalikan fokus ke pemicu · `focusout` menutup ·
Tab bergerak berurutan ke dalam panel.

**Drawer mobile**
Fokus dipindah ke dalam drawer saat dibuka · fokus terperangkap selama terbuka ·
dikembalikan ke tombol hamburger saat ditutup · scroll body dikunci
(`useLockBody` sudah ada) · Escape menutup.

**Modal**
`role="dialog"` + `aria-modal="true"` + `aria-labelledby` · focus trap ·
pengembalian fokus · Escape menutup · konten di belakang `inert` bila didukung.

**Accordion**
Pemicu adalah `<button>` di dalam heading yang benar · `aria-expanded` ·
`aria-controls`→panel · panel tidak `display:none` saat animasi berjalan.

**Tabs**
`role="tablist"`/`tab`/`tabpanel` · roving tabindex · panah kiri/kanan berpindah ·
`aria-selected` · `aria-controls`.

**Form**
`<label for>` terlihat, bukan placeholder · `aria-describedby` untuk hint dan error ·
`aria-invalid` saat error · error terkait secara programatik dan diumumkan ·
`<fieldset>`+`<legend>` untuk kelompok (sudah dilakukan — benar) ·
`autocomplete` benar · tombol submit tidak pernah dinonaktifkan.

**Gambar**
`alt` deskriptif, atau `alt=""` bila dekoratif · `width`+`height` selalu ·
teks tidak pernah berada di dalam gambar.

**Tabel data**
`<caption>` · `<th scope>` · tidak dipakai untuk tata letak · scroll horizontal
dengan petunjuk visual.

**Chatbot**
`role="dialog"` · dapat dibuka & ditutup dengan keyboard · pesan baru diumumkan
`aria-live="polite"` (bukan `assertive`) · tidak pernah membuka sendiri ·
riwayat dapat dibaca ulang oleh pembaca layar.

---

## 4. Protokol pengujian

**Setiap PR** (5 menit)
1. Navigasi seluruh halaman **hanya dengan Tab**. Setiap perhentian terlihat, urutan
   logis, tidak ada perangkap.
2. Zoom 200%. Tidak ada teks terpotong, tidak ada scroll horizontal.
3. Aktifkan `prefers-reduced-motion`. Situs tetap berfungsi penuh.
4. `axe DevTools` → nol *violation* serius/kritis.

**Setiap milestone** (30 menit)
5. Lighthouse Accessibility ≥95 pada beranda, jurusan, PPDB.
6. Pembaca layar: NVDA + Firefox (Windows) atau VoiceOver + Safari. Uji alur nyata:
   *temukan jurusan → baca detail → buka PPDB → isi form*.
7. Emulasi mobile 360 px, verifikasi paritas informasi vs desktop.
8. Matikan JavaScript. Konten inti (jurusan, PPDB, kontak) tetap terbaca.
9. Verifikasi kontras manual pada setiap pasangan warna baru — jangan percaya
   pemeriksa otomatis untuk teks di atas gradien atau foto.

**Yang tidak bisa diotomatisasi** dan harus diperiksa manusia: kualitas `alt`,
kejelasan pesan error, urutan fokus yang bermakna, dan apakah heading benar-benar
mendeskripsikan isinya.

---

## 5. Di luar WCAG

Aksesibilitas nyata di konteks ini juga berarti:

- **Bekerja pada jaringan lambat.** Situs yang butuh 12 detik memuat tidak dapat
  diakses secara praktis, meski lolos semua kriteria WCAG. Ini menghubungkan
  langsung ke `PERFORMANCE_RULES.md`.
- **Bahasa yang dapat dipahami.** Jangan pakai jargon pendidikan tanpa penjelasan.
  "IKM", "P5", "konsentrasi keahlian" perlu dijelaskan sekali di penyebutan pertama.
- **Kebutuhan biaya rendah.** Halaman biaya dan beasiswa harus mudah ditemukan dan
  mudah dibaca — bagi banyak keluarga ini informasi paling penting di seluruh situs.
- **Tanpa penghalang buatan.** Tanpa gestur tersembunyi, tanpa carousel yang
  bergerak sendiri, tanpa hitungan mundur, tanpa modal yang muncul sendiri.
