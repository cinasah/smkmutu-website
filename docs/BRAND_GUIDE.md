# BRAND_GUIDE.md — Identitas SMK Mutu

Dokumen ini memiliki **siapa SMK Mutu dan bagaimana ia berbicara**. Ia tidak
memiliki token warna (→ `COLOR_SYSTEM.md`), skala huruf (→ `TYPOGRAPHY_GUIDE.md`),
atau aturan foto (→ `PHOTOGRAPHY_GUIDE.md`).

---

## 1. Fakta identitas — sumber tunggal

Semua nilai di bawah ini harus tercermin persis di `lib/site.ts`. Jika berbeda,
`lib/site.ts` yang salah.

| Atribut | Nilai | Status |
| --- | --- | --- |
| Nama resmi | SMK Muhammadiyah 7 Gondanglegi | ✅ terverifikasi |
| Nama pendek | SMK Mutu | ✅ |
| NPSN | 20517758 | ✅ Kemendikdasmen |
| Berdiri | 1994 — SK Mendikbud RI No. 23428/MPK/74, 24 Juli 1994 | ✅ |
| Pendiri | Prakarsa tokoh & Pimpinan Cabang Muhammadiyah Gondanglegi | ✅ |
| Status | Swasta | ✅ |
| Akreditasi | A (BAN-S/M) | ✅ |
| Kampus I | Jl. KH. Ahmad Dahlan No. 20, Putat Kidul, Gondanglegi, Kab. Malang 65174 | ✅ |
| Kampus II | The Titanium Building, Jl. Singajayan No. 30, Gondanglegi | ⚠️ konfirmasi status terkini |
| Boarding School | Sejak 2018, ±1,5 ha, ±300 m dari kampus utama | ⚠️ konfirmasi |
| Kepala Sekolah | Munali | ⚠️ konfirmasi ejaan gelar & masa jabatan |
| Telepon | (0341) 879751 / (0341) 879370 | ⚠️ dua nomor beredar, konfirmasi |
| Email | smkm7gdl@yahoo.com (historis) | ⚠️ konfirmasi email resmi aktif |
| Website | www.smkmutumalang.sch.id | ✅ |

**Visi resmi:**
> Menjadi sekolah yang Islami, Unggul, Profesional, Berwawasan Entrepreneur, dan
> Bertaraf Internasional.

**Misi resmi** (5 poin): pendidikan berdasar Iman, Islam, dan Ihsan · pendidikan
unggul di bidang IPTEK berbasis ICT · lulusan kompeten di bidangnya · lulusan
berwawasan entrepreneur · sistem manajemen mutu menuju sekolah bertaraf
internasional.

> ⚠️ Misi kelima menyebut **ISO 9001:2008**, standar yang sudah digantikan
> ISO 9001:2015 dan tidak lagi berlaku. Jangan tampilkan versi tahun di situs
> tanpa konfirmasi sertifikat aktif. Tampilkan "Sistem Manajemen Mutu ISO 9001"
> tanpa tahun, atau hilangkan sampai terverifikasi.

**Semboyan yang dipakai di build saat ini** — "Religius, Unggul, dan Terampil" —
tidak sama dengan visi resmi. Konfirmasikan mana yang dipakai sekolah. Jangan
menjalankan dua semboyan berbeda.

---

## 2. Posisi merek

**Kategori:** SMK swasta Islam di Kabupaten Malang.
**Untuk:** keluarga yang ingin anaknya punya keterampilan kerja bersertifikat
tanpa kehilangan pendidikan agama.
**Yang membedakan:** kombinasi tiga hal yang jarang ada bersamaan —
keahlian teknis yang diakui industri, pembinaan keislaman (termasuk jalur
boarding), dan budaya kompetisi yang terbukti sampai tingkat internasional.
**Bukti:** akreditasi A, 10 kompetensi keahlian, emas robotik internasional,
medali Special Olympics dunia, penghargaan SMK Unggul Utama.

### Pernyataan posisi

> SMK Mutu mengubah remaja Malang Selatan menjadi teknisi, perawat, desainer, dan
> wirausahawan yang punya keterampilan bersertifikat dan akhlak yang terjaga.

Perhatikan yang **tidak** ada di kalimat itu: kata "premium", "internasional",
"kelas dunia", "modern". Merek ini dibangun dari hasil, bukan dari status.

### Apa yang SMK Mutu bukan

Menuliskan ini penting karena build saat ini melanggar semuanya:

- **Bukan sekolah internasional.** Tidak ada Cambridge Framework. Aspirasi
  "bertaraf internasional" di visi berarti standar mutu, bukan kurikulum asing.
- **Bukan sekolah multi-jenjang.** Tidak ada SD, SMP, atau SMA. Hanya SMK.
- **Bukan pesantren.** Boarding school adalah program di dalam SMK, bukan
  identitas utama sekolah.
- **Bukan sekolah elit.** Nilai jualnya keterjangkauan + hasil, bukan eksklusivitas.

---

## 3. Kepribadian merek

Lima sifat, masing-masing dengan batasnya. Batas sama pentingnya dengan sifatnya.

| Sifat | Artinya | Batasnya |
| --- | --- | --- |
| **Kompeten** | Bicara spesifik tentang alat, proses, sertifikasi | Tidak memamerkan jargon yang membingungkan orang tua |
| **Membumi** | Bahasa Indonesia sehari-hari yang benar, tanpa istilah asing yang tidak perlu | Tidak kasual sampai kehilangan wibawa |
| **Religius** | Nilai Islam hadir dalam praktik nyata yang disebutkan, bukan hiasan | Tidak menggurui, tidak eksklusif terhadap non-Muslim yang membaca |
| **Bangga** | Menampilkan prestasi nyata dengan nama, tahun, dan tingkat | Tidak melebih-lebihkan, tidak mengarang |
| **Melayani** | Memudahkan orang tua bertanya dan mendaftar | Tidak memaksa, tidak memakai taktik urgensi palsu |

Contoh pelanggaran batas terakhir di build saat ini:
`sections/home/hero.tsx:66` — titik berdenyut merah-emas dengan `animate-ping` di
samping "PPDB Gelombang 2 Telah Dibuka", dan `navigation.ts:157` "Kuota terbatas".
Itu taktik urgensi e-commerce. Sekolah tidak melakukan itu.

---

## 4. Suara & nada

### Aturan menulis

1. **Kalimat pendek.** Rata-rata ≤18 kata. Bahasa Indonesia sudah panjang; jangan
   diperpanjang.
2. **Kata kerja aktif.** "Siswa merakit sistem kelistrikan" bukan "Dilakukan
   perakitan sistem kelistrikan oleh siswa".
3. **Angka daripada kata sifat.** "6 unit engine stand" bukan "peralatan lengkap".
4. **Tanpa metafora.** Jika sebuah kalimat bisa dipindah ke website sekolah lain
   tanpa diubah, kalimat itu tidak bekerja.
5. **Sapaan.** Gunakan "Anda" untuk orang tua dan industri. Gunakan "kamu" hanya
   di konten yang jelas ditujukan ke siswa (mis. halaman kehidupan siswa, BKK
   untuk alumni muda). Jangan campur dalam satu halaman.
6. **Istilah asing hanya jika itu memang namanya**: PKL, BKK, LKS, DUDI, tahfizh.
   Bukan "Learning Commons" untuk perpustakaan.

### Uji nada — sebelum & sesudah

| Ditolak (dari build saat ini) | Diterima |
| --- | --- |
| "Berpikir mendunia, berakar budaya, dan tergerak memberi manfaat bagi sesama dan lingkungan." | "Siswa kami membawa keterampilannya pulang ke desa masing-masing." |
| "Fisika bukan rumus untuk dihafal, tapi cara membaca keagungan semesta." | "Saya minta anak-anak membongkar dulu, baru saya jelaskan teorinya." |
| "Kampus hijau 12 hektar yang lengkap" | "Dua kampus di Gondanglegi, dengan bengkel dan dapur produksi yang dipakai setiap hari." |
| "Rasakan langsung suasana belajar di SMK Mutu melalui program kunjungan sekolah." | "Datang lihat sendiri. Kami buka untuk kunjungan setiap Sabtu pagi." |

### Nada per audiens

- **Untuk orang tua** — tenang, faktual, menenangkan. Fokus: biaya, keamanan,
  masa depan anak, pembinaan agama.
- **Untuk calon siswa** — langsung, konkret, sedikit lebih bersemangat. Fokus:
  apa yang akan kamu kerjakan dengan tanganmu, siapa temanmu, ke mana kamu setelah lulus.
- **Untuk industri** — ringkas, profesional, berbasis data. Fokus: kompetensi,
  jumlah siswa PKL, kontak penanggung jawab, rekam jejak kerja sama.

---

## 5. Nama & penulisan

- **Nama panjang** di judul halaman, metadata, footer, dokumen resmi:
  *SMK Muhammadiyah 7 Gondanglegi*.
- **Nama pendek** di navigasi, isi kalimat, dan copy: *SMK Mutu*.
- Jangan menulis "SMK MUTU" kapital seluruhnya dalam kalimat.
- Sebutkan lokasi pada penyebutan pertama di halaman mana pun: *SMK Mutu,
  Gondanglegi, Kabupaten Malang* — orang di luar Malang tidak tahu di mana
  Gondanglegi.
- Kompetensi keahlian ditulis dengan nama resminya (mis. *Teknik Kendaraan
  Ringan Otomotif*), dengan singkatan dalam kurung pada penyebutan pertama
  (*TKRO*), lalu singkatan saja.

---

## 6. Logo & lambang

**Aset saat ini:** `public/logo.png` — 102.132 byte, dirender 48×48 px, dengan
`unoptimized`. `app/icon.png` adalah duplikat byte-identik. Ini harus diperbaiki
(`UI_AUDIT.md` §5.4).

**Yang dibutuhkan:**
1. **SVG logo resmi** dari sekolah, atau vektorisasi dari file cetak asli.
   Target ≤8 KB.
2. Tiga varian terkontrol: penuh warna, monokrom putih (untuk latar `primary-950`),
   monokrom gelap.
3. Favicon set dari SVG yang sama.

**Aturan penggunaan:**
- Ruang kosong minimum di sekeliling logo = tinggi huruf "M" pada lambang.
- Ukuran minimum: 32 px tinggi di layar. Di bawah itu, gunakan lambang saja tanpa
  wordmark.
- Jangan meregangkan, memutar, memberi bayangan, atau menempatkan di atas foto
  ramai tanpa lapisan pelindung.
- Lambang Muhammadiyah adalah lambang organisasi, bukan elemen dekoratif. Jangan
  dijadikan pattern latar, watermark besar, atau elemen grafis.

**Lockup wordmark** (`components/layout/logo.tsx`) saat ini menampilkan
"SMK Muhammadiyah 7" di atas "Gondanglegi · SMK Mutu". Ini benar dan boleh
dipertahankan; hanya asetnya yang perlu diganti.

---

## 7. Logo mitra kompetisi

Lomba mewajibkan lima logo tampil di website: **JHIC, Jagoan Hosting, Komdigi,
Garuda Spark, Ngalup** (`COMPETITION_GUIDE.md` §4).

Aturan integrasi agar tidak merusak merek sekolah:
- Tempatkan sebagai baris **"Didukung oleh"** di footer, di atas baris hak cipta —
  bukan di header, bukan di hero.
- Tampilkan monokrom (abu-abu terang di atas `primary-950`), dengan tinggi seragam
  ~24 px, jarak antar-logo konsisten.
- Semua logo SVG. Kelima logo digabung harus ≤20 KB total.
- Sertakan `alt` yang menyebut nama organisasi, bukan "logo sponsor".

Komponen: `SponsorStrip` (`COMPONENT_SYSTEM.md` §6).
