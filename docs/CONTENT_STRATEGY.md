# CONTENT_STRATEGY.md — Konten & kebenaran

Copywriting bernilai **20% dari nilai final** dan "Relevansi Masalah" bernilai
30–40% di babak awal (`COMPETITION_GUIDE.md` §1). Dokumen ini memiliki **apa yang
ditulis dan bagaimana kebenarannya dijamin**. Nada bicara ada di
`BRAND_GUIDE.md` §4.

---

## 1. Masalah yang harus diselesaikan lebih dulu

`lib/data/` saat ini berisi konten untuk sekolah yang tidak ada — *boarding school*
multi-jenjang dengan kurikulum Cambridge dan kampus 12 hektar. Inventaris lengkap
kebohongannya ada di `UI_AUDIT.md` §2.1.

Ini bukan kesalahan estetika. Ini kesalahan yang bisa membuat tim kalah di kategori
bernilai 40% ("Relevansi Masalah") karena membuktikan tim tidak mengenal sekolahnya.

**Kebijakan: nol klaim tanpa sumber.**

---

## 2. Mekanisme verifikasi

Penanda ketidakpastian harus hidup di **tipe data**, bukan di dalam string.
Build saat ini menulis `"[CONTOH — mohon konfirmasi …]"` di tengah kalimat FAQ
(`lib/data/misc.ts:77`), yang lalu ikut ter-render ke halaman **dan ke JSON-LD**.

### Perubahan tipe yang diperlukan

```ts
// types/index.ts
export type Verification =
  | { status: "verified"; source: string; checkedAt: string }
  | { status: "pending"; owner: string; note: string }
  | { status: "internal"; note: string }; // benar tapi tak bisa dipublikasikan

export interface Sourced<T> {
  value: T;
  verification: Verification;
}
```

Aturan render:

| Status | Perilaku UI |
| --- | --- |
| `verified` | Tampil normal. Sumber boleh muncul sebagai `title`/catatan kaki. |
| `pending` | **Jangan render angka atau klaimnya.** Render fallback jujur: "Sedang diperbarui — hubungi panitia PPDB." |
| `internal` | Jangan render sama sekali. Tidak masuk HTML. |

Aturan build: **build gagal jika ada `pending` yang dirender di komponen yang
menghasilkan JSON-LD.** Ini mencegah "[CONTOH]" muncul di hasil pencarian Google.

`checkedAt` diisi tanggal ISO. Data terverifikasi yang lebih tua dari 12 bulan
ditandai untuk peninjauan ulang — angka siswa dan mitra industri berubah tiap tahun.

---

## 3. Fakta terverifikasi yang tersedia hari ini

Gunakan ini. Semuanya lebih kuat daripada yang dikarang di build sekarang.

### Institusi
- Berdiri **1994**, SK Mendikbud RI No. 23428/MPK/74 tanggal 24 Juli 1994, atas
  prakarsa Pimpinan Cabang Muhammadiyah Gondanglegi.
- NPSN **20517758**. Status swasta. **Akreditasi A**.
- Terletak di tengah kawasan perkebunan tebu Gondanglegi — detail lokal yang
  konkret dan tidak bisa dikarang. Pakai.
- Gedung sekolah pernah disebut sebagai **gedung SMK tertinggi se-Indonesia**.
  ⚠️ Klaim media, bukan sertifikasi — jika dipakai, atribusikan ke sumbernya.
- **Boarding School sejak 2018**, ±1,5 ha, ±300 m dari kampus utama.
- ~2.300 siswa (data 2015/2016) — **jangan tampilkan angka ini tanpa pembaruan**.
  Minta angka tahun ajaran berjalan dari TU.

### Kompetensi keahlian (10)
Akuntansi dan Keuangan Lembaga · Asisten Keperawatan · Desain Komunikasi Visual ·
Farmasi Klinis dan Komunitas · Kuliner · Layanan Kesehatan · Manajemen Perkantoran
dan Layanan Bisnis · Multimedia · Otomatisasi dan Tata Kelola Perkantoran ·
Perbankan dan Keuangan Mikro.
Sumber lain juga menyebut bidang otomotif (TKRO, TBSM, alat berat, ototronik),
ketenagalistrikan, dan TJKT.

> ⚠️ **Konfirmasi wajib sebelum publikasi.** Nomenklatur kompetensi keahlian berubah
> mengikuti Kurikulum Merdeka, dan tidak semua jurusan dibuka setiap tahun.
> Minta daftar resmi tahun ajaran berjalan dari Waka Kurikulum. Ini blocker
> nomor satu untuk `HOMEPAGE_STRATEGY.md` S2.

### Prestasi nyata
| Prestasi | Tahun | Tingkat |
| --- | --- | --- |
| Emas — International Islamic School Robotic Olympiad (IISRO) | 2013 | Internasional |
| Prestasi robotik di ajang internasional, Korea | ⚠️ konfirmasi tahun | Internasional |
| **Perak — Special Olympics World Summer Games Berlin, tenis meja** | 2023 | Internasional |
| Juara sayembara logo LKS Nasional — Fairuz Zava Al Fathir (DKV) | 2024 | Nasional |
| Hizbul Wathan "Naratama" — juara 4 kategori (Pionering, PBB, Semaphore, Pensi), ME Confest | 2025 | Nasional |
| Penghargaan **SMK Unggul Utama** (Muhammadiyah) | 2024 | Nasional |
| Penghargaan *Outstanding School* | ⚠️ konfirmasi tahun | — |
| Partisipasi: LKTI, National Metrology Competition, Yamaha Student Contest, Muhammadiyah Education Award | — | Nasional |

Perak Special Olympics Berlin adalah **cerita terbaik yang dimiliki sekolah ini**
dan tidak muncul sama sekali di build saat ini. Ini menyentuh inklusi, kerja keras,
dan panggung dunia sekaligus. Berikan ruang besar (`HOMEPAGE_STRATEGY.md` S5).

### Visi & misi
Teks resmi ada di `BRAND_GUIDE.md` §1. Jangan menulis ulang atau "memperindah"
visi-misi resmi — itu dokumen institusional.

---

## 4. Yang harus diminta dari sekolah

Daftar permintaan data, diurutkan berdasarkan blocker. Kirim sebagai satu dokumen
ke sekolah **minggu ini** — waktu tunggu institusi adalah risiko jadwal terbesar
(`PROJECT_TASKS.md` §4).

**Blocker (tanpa ini, halaman tidak bisa dibangun):**
1. Daftar resmi kompetensi keahlian tahun ajaran berjalan + kuota per jurusan
2. Jadwal, syarat, dan alur PPDB tahun berjalan
3. Struktur biaya, atau pernyataan resmi bahwa biaya hanya diinformasikan langsung
4. Daftar mitra DUDI + jenis kerja sama, dengan izin menampilkan nama/logo
5. Nama & jabatan pimpinan sekolah saat ini
6. Kontak resmi: telepon aktif, email aktif, WhatsApp PPDB

**Penting:**
7. 3–5 profil alumni + izin tertulis (foto, nama, tempat kerja)
8. Data penempatan lulusan jika ada
9. Daftar prestasi 3 tahun terakhir dari Waka Kesiswaan
10. Unit produksi/BLUD: produk apa, harga, cara pesan
11. BKK: lowongan aktif, penanggung jawab, alur pendaftaran

**Berguna:**
12. Sertifikat ISO yang masih berlaku (jika ada)
13. Daftar fasilitas per jurusan dengan jumlah unit alat
14. Foto (lihat `PHOTOGRAPHY_GUIDE.md` §6)

---

## 5. Menampilkan orang

Situs ini akan menampilkan anak di bawah umur. Aturan tidak bisa ditawar:

- **Izin tertulis** dari orang tua/wali untuk setiap siswa yang wajahnya dapat
  dikenali dan namanya ditampilkan. Simpan buktinya.
- **Jangan pernah** menampilkan nama lengkap + kelas + foto + lokasi secara
  bersamaan — itu paket informasi yang cukup untuk penargetan.
- Alumni dewasa: izin tertulis untuk nama, foto, dan tempat kerja.
- Guru: izin untuk nama, jabatan, dan foto. Kutipan harus benar-benar diucapkan.
- Jika izin belum ada, gunakan foto yang wajahnya tidak dominan (tangan bekerja,
  punggung, sudut lebar) — ini juga sering menghasilkan foto yang lebih baik
  (`PHOTOGRAPHY_GUIDE.md` §3).

**Enam guru dan enam pimpinan fiktif di `lib/data/people.ts` harus dihapus
seluruhnya, bukan diedit.**

---

## 6. Model konten

Yang perlu ditambahkan ke `types/index.ts` untuk mendukung scope lomba:

```
Major          jurusan: nama resmi, singkatan, bidang, deskripsi,
               kompetensi[], profilPekerjaan[], sertifikasi[], fasilitas[], foto
IndustryPartner mitra: nama, logo, jenisKerjaSama[], sejak
Alumnus        alumni: nama, angkatan, jurusan, posisiSaatIni, kutipan, foto, izin
JobPosting     BKK: judul, perusahaan, jurusanTerkait[], lokasi, deadline, cara melamar
Product        BLUD: nama, unitProduksi (jurusan), deskripsi, harga, foto, caraPesan
AdmissionWave  PPDB: gelombang, tanggalBuka, tanggalTutup, kuota, syarat[]
```

Yang harus dihapus dari model saat ini: `LevelInfo` (konsep "jenjang" salah untuk
SMK — diganti `Major`), dan `ImageSpec.prompt` (`types/index.ts:10`) setelah foto
asli masuk.

---

## 7. Pola penulisan per tipe halaman

**Halaman jurusan** — struktur tetap, agar sepuluh halaman terasa satu sistem:
> Apa ini (1 kalimat) → Apa yang kamu kerjakan (3–5 poin konkret) → Alat & fasilitas
> (dengan jumlah) → Sertifikasi yang didapat → Ke mana lulusan bekerja (nama
> perusahaan/posisi) → Mitra PKL → Cara masuk.

**Halaman berita** — judul menyatakan hasil, bukan kegiatan.
❌ "Kegiatan Lomba Robotik di Sekolah"
✅ "Tim robotik SMK Mutu bawa pulang emas dari IISRO"
Paragraf pertama harus memuat siapa, apa, kapan, di mana. Panjang 250–500 kata.

**Halaman PPDB** — instruksional, bukan promosional. Nomor langkah, tanggal
eksplisit, daftar dokumen, dan satu nomor WhatsApp yang dijawab manusia.

**Halaman mitra industri** — ditulis untuk Pak Budi: apa yang ditawarkan sekolah,
berapa siswa per angkatan per jurusan, kompetensi yang dikuasai, dan satu formulir
kontak. Tanpa bahasa pemasaran.

---

## 8. SEO konten

Situs ini bersaing untuk pencarian lokal, bukan global. Kata kunci nyata yang
dipakai orang:

- "smk gondanglegi", "smk muhammadiyah 7 gondanglegi", "smk mutu malang"
- "jurusan smk mutu", "ppdb smk mutu 2027", "biaya smk mutu"
- "smk otomotif malang", "smk farmasi malang", "smk perhotelan malang"

Konsekuensi:
- **Satu halaman per jurusan** dengan URL bersih (`/jurusan/desain-komunikasi-visual`).
  Ini menangkap pencarian "smk dkv malang" yang tidak akan pernah ditangkap satu
  halaman gabungan.
- Metadata halaman PPDB harus memuat tahun ajaran.
- `keywords` di `app/layout.tsx:24-32` saat ini menargetkan "boarding school",
  "sekolah internasional", "SD SMP SMA" — semuanya salah kategori. Ganti.
  (Catatan: meta keywords tidak dipakai Google; nilainya di sini sebagai
  dokumentasi niat, bukan peringkat.)
- JSON-LD: ganti `EducationalOrganization` menjadi lebih spesifik jika sesuai,
  dan tambahkan `Course` untuk tiap jurusan serta `JobPosting` untuk BKK — dua
  schema yang benar-benar dipakai Google dan tidak dipakai kompetitor mana pun.

---

## 9. Alur kerja editorial

| Peran | Tanggung jawab |
| --- | --- |
| **Copywriter tim** | Menulis draf, menjaga nada, mengelola daftar §4 |
| **Narahubung sekolah** | Menyediakan & memverifikasi fakta; satu orang, bukan banyak |
| **Reviewer teknis** | Memastikan tidak ada `pending` yang lolos ke render |

Aturan: **tidak ada teks masuk ke `lib/data/` tanpa `verification` terisi.**
Draf tanpa sumber hidup di dokumen terpisah, bukan di repo.
