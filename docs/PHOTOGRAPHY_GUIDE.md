# PHOTOGRAPHY_GUIDE.md — Fotografi

Situs ini saat ini punya **nol foto asli**. Enam puluh lebih "gambar" adalah
`PlaceholderImage` — `<div>` gradien dengan ikon. Ini kelemahan terbesar yang
tersisa setelah masalah konten, dan yang paling mudah diperbaiki dengan satu hari
pemotretan.

---

## 1. Kenapa ini penting lebih dari biasanya

Sekolah kejuruan dijual lewat **bukti visual bahwa kerja nyata terjadi di sana**.
SMA menjual potensi; SMK menjual keterampilan. Keterampilan hanya bisa dibuktikan
dengan menunjukkannya.

Ini juga penawar paling langsung terhadap kesan "dihasilkan AI"
(`DESIGN_BIBLE.md` §5): foto bengkel nyata di Gondanglegi, dengan dinding aslinya
dan cahaya sorenya, tidak bisa dibuat oleh siapa pun yang tidak berdiri di sana.
Gradien bisa.

---

## 2. Yang harus dihapus

`components/shared/placeholder-image.tsx` beserta seluruh pemakaiannya, dan field
`ImageSpec.prompt` di `types/index.ts:10`.

Tiga alasan spesifik:
- **Berbohong kepada pembaca layar.** `role="img"` + `aria-label="Siswa SMK praktik
  di bengkel"` untuk sesuatu yang bukan gambar (`placeholder-image.tsx:51-52`).
- **Membocorkan prompt AI ke pengunjung.** `title={"Deskripsi gambar: " + prompt}`
  (baris 53) memunculkan tooltip berbahasa Inggris saat hover.
- **Melewatkan seluruh pipeline optimasi gambar** Next.js.

Sistem `tone` (blue/gold/sky/sand/night) boleh dipertahankan sementara sebagai
**warna latar `blurDataURL`** saat foto belum ada, tanpa `role="img"` dan tanpa ikon.

---

## 3. Arahan seni

### Prinsip

**F1 — Tangan yang bekerja mengalahkan wajah yang tersenyum.**
Foto terkuat sekolah kejuruan menunjukkan seseorang di tengah pekerjaan: tangan
memegang multimeter, mengaduk di wajan besar, menggambar di tablet, memasang
infus pada manekin. Ini juga menyelesaikan masalah izin (§5) — tangan tidak butuh
izin publikasi wajah.

**F2 — Cahaya alami, ruang asli.**
Jangan menata ulang bengkel supaya "terlihat rapi". Bengkel yang dipakai terlihat
seperti bengkel yang dipakai, dan itu meyakinkan. Hindari lampu kilat langsung.

**F3 — Satu subjek, satu tindakan.**
Foto kelompok besar yang menghadap kamera adalah foto dokumentasi acara, bukan
foto pemasaran. Satu siswa melakukan satu hal jauh lebih kuat.

**F4 — Jarak menengah.**
Terlalu lebar → subjek hilang. Terlalu dekat → konteks hilang. Sebagian besar foto
sebaiknya menunjukkan orang **dan** alat/lingkungannya dalam satu bingkai.

**F5 — Jujur soal skala.**
Jangan memakai lensa lebar untuk membuat ruang terlihat lebih besar. Orang tua
yang datang berkunjung akan tahu, dan kepercayaan itu tidak bisa dipulihkan.

### Palet & pemrosesan

- Warna alami. **Tanpa preset**, tanpa filter oranye-biru sinematik.
- Kontras sedang, bayangan tidak diangkat berlebihan.
- Konsisten temperatur di seluruh situs — putuskan satu (netral–hangat) dan
  terapkan pada semua.
- **Jangan** memberi overlay biru pada foto agar "cocok dengan merek". Foto berdiri
  sendiri; merek hidup di tipografi dan tata letak.

---

## 4. Daftar bidikan

Diurutkan berdasarkan kebutuhan halaman. Total ~45 foto untuk situs lengkap.

### Prioritas 1 — tanpa ini situs tidak bisa diluncurkan (12 foto)

| # | Bidikan | Untuk |
| --- | --- | --- |
| 1 | **Hero:** siswa mengerjakan sesuatu nyata, jarak menengah, ruang terbaca | Beranda S1 |
| 2–11 | **Satu foto per kompetensi keahlian**, menunjukkan pekerjaan khas jurusan itu | Beranda S2 + 10 halaman jurusan |
| 12 | Tampak luar gedung utama, jam emas, orang terlihat | Kontak, OG image |

### Prioritas 2 — dibutuhkan untuk scope lomba (14 foto)

| # | Bidikan | Untuk |
| --- | --- | --- |
| 13–17 | Potret 3–5 alumni di tempat kerjanya | S3 Lulusan Terbaik |
| 18–20 | Siswa PKL di lokasi industri (dengan izin perusahaan) | S4 Kerja Sama Industri |
| 21–24 | Produk unit produksi/BLUD: kuliner, DKV, otomotif, dsb. — foto produk bersih | Halaman BLUD |
| 25–26 | Suasana BKK / bimbingan karier | Halaman BKK |

### Prioritas 3 — kedalaman (19 foto)

Prestasi (tim robotik dengan medali, atlet, HW) · kehidupan asrama (salat
berjamaah, tahfizh, makan bersama, kamar) · guru saat mengajar · fasilitas per
bidang · momen PPDB / open house · suasana kampus pagi.

**Yang sengaja tidak difoto:** ruangan kosong, papan nama, tumpukan piala tanpa
orang, foto pemandangan tanpa manusia.

---

## 5. Persetujuan & keamanan anak

Wajib. Aturan lengkap di `CONTENT_STRATEGY.md` §5. Ringkas:

- Izin tertulis orang tua/wali untuk setiap wajah yang dapat dikenali.
- Jangan gabungkan nama lengkap + kelas + foto + lokasi dalam satu tempat.
- Izin perusahaan untuk foto di lokasi PKL.
- **Hapus metadata GPS** dari semua file sebelum diunggah.
- Jika izin belum tersedia, F1 (tangan bekerja) menyediakan jalan keluar yang
  bahkan menghasilkan foto lebih baik.

---

## 6. Spesifikasi teknis

### Pemotretan
- Sensor apa pun ≥12 MP. **Ponsel modern cukup** — pencahayaan dan komposisi jauh
  lebih menentukan daripada kamera.
- Potret memanjang bila memungkinkan; rasio dipotong belakangan.
- Rekam RAW/HEIF jika bisa; simpan aslinya di luar repo.

### Rasio & ukuran
| Penggunaan | Rasio | Lebar terkirim maks. |
| --- | --- | --- |
| Hero | 16:9 (desktop) / 4:5 (mobile) | 1920 / 900 |
| Kartu jurusan, berita | 3:2 | 800 |
| Potret orang | 4:5 | 600 |
| Galeri | 1:1 dan 3:2 bercampur | 800 |
| OG image | 1200×630 | — |

### Pengiriman
- **AVIF utama, WebP fallback.** JPEG hanya sebagai lapis terakhir.
- Anggaran: hero ≤120 KB · kartu ≤60 KB · potret ≤40 KB · thumbnail ≤20 KB.
- Semua `<Image>` wajib punya `width`, `height`, dan `sizes` — CLS ≤0,05
  (`PERFORMANCE_RULES.md` §3).
- `priority` **hanya** untuk gambar LCP hero. Tidak untuk yang lain.
- `placeholder="blur"` dengan `blurDataURL` yang dihasilkan saat build.

### Catatan VPS penting

Optimizer `next/image` berjalan di server. Di VPS tunggal saat stress test, ini
titik lemah CPU. **Rekomendasi: pra-optimasi seluruh foto ke AVIF/WebP pada waktu
build** dan sajikan sebagai aset statis. Keputusan dan alasannya:
`PERFORMANCE_RULES.md` §5.

---

## 7. Penamaan & penyimpanan

```
public/img/
  jurusan/tkro-praktik-engine-stand.avif
  alumni/2021-rizky-teknisi-astra.avif
  prestasi/2023-special-olympics-berlin.avif
  kampus/gedung-utama-sore.avif
```

Pola: `kategori/subjek-tindakan-konteks.avif`, huruf kecil, tanda hubung, tanpa
tanggal kecuali relevan. Nama file yang deskriptif juga membantu SEO gambar.

---

## 8. Teks alternatif

Ditulis oleh penulis konten, bukan dihasilkan otomatis.

- Deskripsikan **apa yang terjadi**, bukan apa yang terlihat.
  ❌ "Foto siswa" · ❌ "Gambar bengkel"
  ✅ "Siswa TKRO memeriksa sistem pengapian pada engine stand didampingi instruktur"
- Panjang 8–16 kata.
- Jangan awali dengan "Foto…" atau "Gambar…" — pembaca layar sudah mengumumkannya.
- Foto murni dekoratif: `alt=""` (kosong), bukan dihilangkan.
- Jangan menaruh nama lengkap siswa di `alt` kecuali izin mencakup itu.
