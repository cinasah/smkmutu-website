# TYPOGRAPHY_GUIDE.md — Tipografi

Pemilik tunggal untuk skala huruf, measure, dan ritme vertikal. Token hidup di
`app/globals.css` (`@theme` + `@utility`).

---

## 1. Keluarga huruf

**Plus Jakarta Sans** — dipertahankan. Alasannya kuat dan tidak perlu diubah:
dirancang oleh Tokotype untuk Jakarta, punya karakter geometris yang bersih,
mendukung penuh diakritik bahasa Indonesia, dan tersedia self-hosted lewat
`next/font/google` sehingga tidak ada permintaan pihak ketiga.

Dimuat di `app/layout.tsx:11-15` dengan `display: "swap"` — benar.

**Perbaikan yang diperlukan:** batasi bobot yang diunduh. Saat ini seluruh rentang
variabel diambil. Situs ini hanya butuh **400, 600, 700**. Bobot 800 (`font-extrabold`)
digunakan luas sekarang tetapi harus dihapus — lihat §3.

**Tidak ada huruf kedua.** Menambahkan serif untuk "kesan premium" adalah godaan
yang harus ditolak: satu keluarga huruf yang dipakai dengan disiplin terbaca lebih
mahal daripada dua yang dipakai sembarangan (`BENCHMARK_ANALYSIS.md` §4.2), dan
setiap keluarga tambahan adalah biaya jaringan yang nyata.

---

## 2. Masalah skala saat ini

Skala di `globals.css:151-201` melompat dengan rasio yang tidak konsisten:

| Dari → ke | Rasio (desktop) |
| --- | --- |
| display → h1 | 1,29 |
| h1 → h2 | 1,40 |
| h2 → h3 | 1,43 |
| h3 → h4 | 1,40 |
| h4 → body | 1,11 |

Lompatan h4→body yang hanya 1,11 membuat judul kartu nyaris tidak berbeda dari
teksnya. Dan **hanya ada satu ukuran body** (`body-lg`), sehingga seluruh teks
kartu memakai `text-sm`/`text-xs` langsung di JSX — sistem tipografi dilewati di
tempat ia paling sering dibutuhkan.

---

## 3. Skala yang direkomendasikan

Rasio tetap **1,25 (major third)** pada mobile, melebar ke **1,333** pada desktop.
Rasio yang lebih ketat di mobile mencegah judul membungkus canggung.

| Token | Mobile | Desktop | Bobot | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| `display` | 2,25rem | 3,75rem | 700 | 1,05 | −0,03em |
| `heading-1` | 1,875rem | 3rem | 700 | 1,10 | −0,02em |
| `heading-2` | 1,5rem | 2,25rem | 700 | 1,15 | −0,015em |
| `heading-3` | 1,25rem | 1,625rem | 600 | 1,25 | −0,01em |
| `heading-4` | 1,0625rem | 1,25rem | 600 | 1,35 | 0 |
| `body-lg` | 1,0625rem | 1,125rem | 400 | 1,7 | 0 |
| `body` | 1rem | 1rem | 400 | 1,65 | 0 |
| `body-sm` | 0,875rem | 0,9375rem | 400 | 1,6 | 0 |
| `caption` | 0,8125rem | 0,8125rem | 500 | 1,5 | +0,01em |
| `eyebrow` | 0,75rem | 0,8125rem | 600 | 1,4 | +0,12em, uppercase |

Perubahan penting dari sekarang:

- **`display`/`h1` turun dari 800 ke 700.** ExtraBold pada judul besar bahasa
  Indonesia menghasilkan blok yang terasa berteriak. 700 lebih berwibawa.
- **`h3`/`h4` turun ke 600.** Ini menciptakan nada tengah yang sekarang tidak ada.
- **Tiga ukuran body**, sehingga `text-sm`/`text-xs` mentah tidak lagi diperlukan.
- **Eyebrow tracking turun dari 0,18em ke 0,12em.** 0,18em terlalu longgar untuk
  bahasa Indonesia yang katanya panjang; huruf-hurufnya kehilangan keterikatan.
- **Semua clamp diganti dua breakpoint eksplisit.** `clamp()` dengan `vw` membuat
  ukuran huruf tidak dapat diprediksi dan sulit diuji; ia juga bisa melanggar
  WCAG 1.4.4 di zoom ekstrem.

---

## 4. Measure — lebar baris

Ini kelemahan yang belum diperbaiki di build sekarang: `container-site` selebar
1440 px, dan isi berita tidak dibatasi sama sekali.

| Konteks | Maks. karakter | Implementasi |
| --- | --- | --- |
| Paragraf isi (berita, halaman jurusan) | **65–75** | `max-w-[68ch]` |
| Deskripsi section | 55–65 | `max-w-[60ch]` |
| Teks dalam kartu | 40–50 | otomatis oleh lebar kartu |
| Judul display/h1 | **≤20 kata? tidak** — ≤2 baris | `max-w-[16ch]` s.d. `max-w-[24ch]` |

`SectionHeading` saat ini memakai `max-w-3xl` (48rem ≈ 90 karakter) — terlalu
lebar. Ganti ke `max-w-[60ch]`.

---

## 5. Ritme vertikal

Basis **4 px**. Semua margin antar-elemen teks kelipatan 4.

| Hubungan | Jarak |
| --- | --- |
| Eyebrow → judul | 12 px |
| Judul → deskripsi | 20 px |
| Deskripsi → konten | 40 px |
| Paragraf → paragraf | 20 px (≈1,2× line-height) |
| Judul (h3) di dalam artikel → paragraf berikutnya | 12 px |
| Paragraf → judul (h3) berikutnya | 40 px |

Aturan yang sering dilanggar: **jarak di atas sebuah judul harus lebih besar
daripada jarak di bawahnya.** Judul milik konten yang mengikutinya. Di build
sekarang `SectionHeading` memakai `mb-4` untuk eyebrow dan `mt-5` untuk deskripsi
tanpa aturan terhadap konten di atasnya — pengelompokan menjadi ambigu.

---

## 6. Kekhususan bahasa Indonesia

Ini sering dilupakan dan langsung terlihat:

1. **Teks Indonesia ~15% lebih panjang** daripada Inggris untuk makna yang sama.
   Skala yang dirancang untuk copy Inggris menghasilkan judul tiga baris di 375 px.
   Uji setiap judul di 360 px, bukan 390 px.
2. **Kata majemuk panjang** ("Otomatisasi dan Tata Kelola Perkantoran",
   "Ketenagalistrikan") mudah pecah buruk. Terapkan
   `overflow-wrap: break-word; hyphens: auto;` pada judul, dan `lang="id"`
   di `<html>` sudah benar sehingga aturan hifenasi Indonesia berlaku.
3. **Hindari `text-transform: uppercase` pada teks panjang.** Kapital penuh
   memperlambat baca ~10% dan memperburuk masalah panjang. Batasi ke eyebrow
   (≤4 kata) dan label badge.
4. **Singkatan berpoin** (SMK, PPDB, PKL, BKK, DUDI, TKRO) tampil rapat dalam
   uppercase. Beri `letter-spacing: 0.02em` pada rangkaian kapital pendek.
5. **Angka Indonesia** memakai titik sebagai pemisah ribuan.
   `Counter` (`counter.tsx:41`) sudah memakai `toLocaleString("id-ID")` — benar.
   `formatDate` memakai `Intl.DateTimeFormat("id-ID")` — benar.

---

## 7. Aturan implementasi

- **Semua teks memakai token.** Jika sebuah komponen memakai `text-sm` atau
  `text-[15px]` mentah, itu bug — tokennya kurang.
  Pemakaian mentah saat ini: `cards.tsx` (`text-lg`, `text-sm`, `text-xs`,
  `text-[15px]`), `logo.tsx` (`text-[16px]`, `text-[10.5px]`), `hero.tsx`
  (`text-[13px]`), `footer.tsx` (`text-[13px]`).
- **Satu `<h1>` per halaman.** Verifikasi: beranda punya `<h1>` di hero
  (`hero.tsx:76`) — benar; setiap section berikutnya `<h2>` — benar.
- **Urutan heading tidak boleh melompat.** h1 → h2 → h3. Jangan memilih tag
  berdasarkan ukurannya; pakai token untuk ukuran.
- **Ukuran huruf minimum 14 px** untuk teks yang harus dibaca.
  `text-[10.5px]` di `logo.tsx:37` dan `text-[11px]` pada badge terlalu kecil —
  naikkan ke 12 px minimum untuk label, 14 px untuk teks.
- **Jangan menonaktifkan zoom.** `viewport` di `app/layout.tsx:54-58` saat ini
  benar (tidak ada `maximumScale`) — jaga agar tetap begitu.
- Teks harus tetap terbaca pada zoom 200% dan pada `text-spacing` yang dipaksa
  (WCAG 1.4.12): jangan pernah memakai tinggi tetap pada wadah teks.
