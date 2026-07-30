# HOMEPAGE_STRATEGY.md — Beranda

Dokumen ini memiliki **urutan dan tugas setiap section beranda**. Aturan komponen
ada di `COMPONENT_SYSTEM.md`; teksnya ada di `CONTENT_STRATEGY.md`.

---

## 1. Diagnosis: kenapa beranda sekarang gagal

Beranda saat ini punya **16 section** (`app/page.tsx:27-47`) dengan bobot visual
hampir seragam. Diukur terhadap tiga penonton di `DESIGN_BIBLE.md` §2:

| Pertanyaan pengunjung | Dijawab di section ke- | Waktu untuk sampai |
| --- | --- | --- |
| Jurusan apa saja yang ada? | **Tidak dijawab** — hanya "Boarding" vs "SMK" | — |
| Ke mana lulusannya bekerja? | **Tidak dijawab** | — |
| Berapa biayanya? | **Tidak dijawab** | — |
| Bagaimana cara mendaftar? | 15 (CTA banner) | ~11 layar scroll |
| Apakah sekolah ini punya rekam jejak? | 8 (Prestasi, fiktif) | ~6 layar |
| Siapa yang bekerja sama dengan sekolah ini? | **Tidak dijawab** | — |

Empat dari enam pertanyaan terpenting tidak dijawab sama sekali. Sementara itu,
beranda menyediakan ruang penuh untuk: kartu melayang glassmorphism yang hilang di
mobile, empat statistik fiktif, enam pilar bergaya generik, jadwal harian asrama,
dan dua section berita/agenda yang identik secara struktural.

**Ini bukan masalah desain. Ini masalah tentang apa yang ada di halaman.**

---

## 2. Prinsip penyusunan

**Beranda adalah persimpangan, bukan brosur.** Tugasnya mengantar tiga penonton ke
jalurnya masing-masing secepat mungkin, sambil memberi cukup bukti agar mereka
mau berjalan.

Empat aturan:

1. **Setiap section harus menjawab satu pertanyaan yang benar-benar ditanyakan
   orang.** Jika tidak ada pertanyaannya, tidak ada section-nya.
2. **Bukti mendahului ajakan.** Jangan minta orang mendaftar sebelum mereka punya
   alasan.
3. **Bobot visual mengikuti bobot keputusan.** Jurusan dan hasil lulusan mendapat
   ruang paling besar. Berita mendapat ruang paling kecil.
4. **Maksimal 9 section.** Setiap section tambahan harus mengganti section lain.

---

## 3. Struktur yang direkomendasikan

Sembilan section. Perbandingan dengan 16 section sekarang ada di §5.

---

### S1 — Hero: klaim + bukti langsung

**Menjawab:** Sekolah apa ini, dan kenapa saya harus percaya?

**Isi:**
- Satu kalimat posisi, spesifik dan dapat diverifikasi. Bukan slogan tiga kata.
  Contoh arah: *"SMK swasta terakreditasi A di Gondanglegi, Malang. Sepuluh
  kompetensi keahlian, satu tujuan: lulusan yang langsung bisa bekerja."*
- Dua CTA: **Lihat Jurusan** (primer) dan **Info PPDB** (sekunder).
  Catatan: "Lihat Jurusan" lebih dulu, karena orang tidak mendaftar sebelum tahu
  jurusannya.
- **Tiga proof chip yang terlihat di mobile**: Akreditasi A · Berdiri 1994 ·
  10 Kompetensi Keahlian. Saat ini proof chip di-`hidden lg:block`
  (`hero.tsx:139`) — dibalik.
- Satu foto: siswa mengerjakan sesuatu nyata di bengkel/lab/dapur.

**Larangan:** tidak ada video autoplay, tidak ada parallax pada latar, tidak ada
kartu kaca melayang, tidak ada titik berdenyut urgensi.
Target LCP ≤2,0 s (`PERFORMANCE_RULES.md` §3).

---

### S2 — Jurusan: section terpenting di seluruh situs

**Menjawab:** Anak saya bisa ambil apa, dan itu jadi pekerjaan apa?

Ini adalah keputusan tunggal terbesar yang diambil calon siswa SMK, dan brief
lomba menyebutnya eksplisit. Section ini mendapat ruang terbesar di beranda.

**Isi:** sepuluh kompetensi keahlian, dikelompokkan ke tiga bidang
(Teknologi & Rekayasa · Bisnis & Manajemen · Kesehatan & Layanan). Setiap
kompetensi menampilkan: nama resmi + singkatan, satu kalimat "apa yang kamu
kerjakan", dan **profil pekerjaan lulusan**.

Menampilkan pekerjaan di samping jurusan adalah pembeda kategori: ini yang tidak
bisa ditampilkan SMA mana pun.

**Jangan** membuat ini grid 10 kartu identik. Kelompokkan; beri bidang unggulan
bobot lebih besar.

---

### S3 — Ke mana lulusan pergi

**Menjawab:** Apakah ini benar-benar bekerja?

Ini pengganti "Statistik" fiktif yang ada sekarang. Tiga blok:
- **Lulusan Terbaik** (wajib menurut brief) — 3–5 alumni nyata dengan nama,
  angkatan, jurusan, dan posisi/tempat kerja atau kampus saat ini. Butuh izin
  tertulis; lihat `CONTENT_STRATEGY.md` §5.
- **Angka penempatan** — hanya jika sekolah punya datanya. Jika tidak,
  tampilkan apa yang ada (mis. jumlah mitra PKL) dan jangan mengarang.
- Tautan ke **BKK / Career Center**.

Jika sekolah belum bisa menyediakan data alumni pada 27 September, section ini
tetap ada tetapi menampilkan mitra industri saja. **Section kosong lebih baik
daripada section palsu** (`DESIGN_BIBLE.md` P7).

---

### S4 — Kerja sama industri

**Menjawab:** Siapa yang mempercayai sekolah ini? (dan: apakah anak saya dapat PKL?)

Wajib menurut brief lomba. Ini juga satu-satunya section yang berbicara langsung
kepada Pak Budi (penonton ketiga).

**Isi:** logo/nama mitra DUDI, jenis kerja sama (PKL, rekrutmen, sertifikasi,
kelas industri), dan satu CTA ke halaman kemitraan berisi formulir kontak untuk
perusahaan.

Tampilkan hanya mitra yang bisa dikonfirmasi sekolah. Sepuluh nama nyata
mengalahkan lima puluh logo yang dipertanyakan.

---

### S5 — Prestasi

**Menjawab:** Apakah siswa di sini benar-benar berkembang?

Gunakan prestasi asli (`CONTENT_STRATEGY.md` §3). Format: **satu prestasi utama
mengambil ruang besar** (mis. medali perak Special Olympics Berlin 2023 — ini
cerita manusia, bukan sekadar baris), sisanya daftar padat dengan nama, tingkat,
dan tahun.

Asimetri di sini disengaja: ini penawar langsung terhadap "semua kartu sama
besar" (`DESIGN_BIBLE.md` §5).

---

### S6 — Kehidupan di SMK Mutu

**Menjawab:** Anak saya akan jadi orang seperti apa di sini?

Menggabungkan tiga section terpisah sekarang (Kehidupan Siswa, Galeri, Tur Kampus).
Fokus: keseimbangan keterampilan + keislaman + kegiatan. Sertakan jalur boarding
sebagai **pilihan**, bukan sebagai jenjang.

Bentuknya foto-dominan dengan teks minimal. Ini satu-satunya section di beranda
yang boleh emosional.

---

### S7 — PPDB

**Menjawab:** Bagaimana caranya, kapan, dan berapa?

Ringkasan alur pendaftaran (≤4 langkah), jadwal gelombang, dan **pernyataan biaya
yang jujur**. Jika biaya belum bisa dipublikasikan, katakan demikian dan berikan
jalur untuk bertanya — jangan diam.

CTA utama halaman: **Daftar PPDB**.

---

### S8 — Kabar terbaru

**Menjawab:** Apakah sekolah ini hidup?

Tiga berita, dikurasi ketat. Menggabungkan Berita + Agenda yang sekarang menjadi
dua section identik. Ini section paling kecil di halaman — perannya sinyal
aktivitas, bukan konten utama.

---

### S9 — Kontak & lokasi

**Menjawab:** Bagaimana saya bertanya sekarang?

Alamat kedua kampus, telepon, WhatsApp, jam layanan, peta. Plus baris
**"Didukung oleh"** berisi lima logo mitra kompetisi (`BRAND_GUIDE.md` §7).

FAQ tidak lagi di beranda — pindah ke halaman sendiri, ditautkan dari sini dan
dari PPDB. Alasan: FAQ di beranda adalah gejala bahwa halaman lain gagal menjawab.

---

## 4. Chatbot AI

Deliverable wajib lomba. **Bukan section** — widget persisten di kanan bawah,
tersedia di semua halaman.

Keputusan desain yang harus diambil sadar:
- **Muncul sebagai tombol kecil, bukan panel yang terbuka otomatis.** Panel yang
  membuka sendiri adalah pola iklan.
- **Dimuat lazily setelah interaksi pertama**, tidak ikut bundel awal — kalau
  tidak, ia merusak 40% nilai performa demi fitur yang mungkin tidak dipakai.
- Ruang lingkup jawabannya dibatasi pada konten situs (jurusan, PPDB, biaya,
  kontak). Chatbot sekolah yang berhalusinasi tentang biaya pendidikan adalah
  masalah nyata.
- Harus punya jalur keluar yang jelas ke manusia (WhatsApp PPDB).
- Aksesibel: dapat dibuka dengan keyboard, `role="dialog"`, focus trap,
  pesan baru diumumkan lewat `aria-live="polite"`.

---

## 5. Peta perubahan dari 16 → 9 section

| Section sekarang | Nasib | Alasan |
| --- | --- | --- |
| Hero | Ditulis ulang → **S1** | Klaim tidak terverifikasi; proof point hilang di mobile |
| Stats | **Dihapus** | Empat angka fiktif; digantikan bukti nyata di S3 |
| WhyUs (6 pilar) | **Dihapus** | Generik; isinya tentang sekolah yang berbeda |
| Academics (jenjang) | Diganti → **S2 Jurusan** | Model informasi salah |
| Facilities | Digabung → **S6** | Duplikat halaman `/facilities` |
| StudentLife | Digabung → **S6** | — |
| International | **Dihapus** | Tidak terverifikasi; bukan identitas sekolah |
| Achievements | Ditulis ulang → **S5** | Data fiktif diganti prestasi asli |
| Teachers | **Dipindah** ke `/about` | Enam guru fiktif; butuh data & izin nyata |
| Testimonials | **Dipindah** ke S3 | Lebih kuat sebagai bukti lulusan daripada kutipan lepas |
| News | Digabung → **S8** | — |
| Events | Digabung → **S8** | Struktur identik dengan News |
| GalleryPreview | Digabung → **S6** | — |
| CampusTour | Digabung → **S7** | Kunjungan adalah langkah dalam alur PPDB |
| CtaBanner | Diserap **S7** | CTA terpisah kehilangan konteks |
| Faq | **Dipindah** ke `/faq` | — |
| Contact | Ditulis ulang → **S9** | — |
| — | **Baru: S3** Ke mana lulusan pergi | Wajib brief lomba |
| — | **Baru: S4** Kerja sama industri | Wajib brief lomba |

---

## 6. Anggaran

Angka mengikat ada di `PERFORMANCE_RULES.md` §3 (satu-satunya pemilik anggaran) —
jangan disalin ke sini agar tidak ada dua versi. Yang khusus untuk beranda:

- Gambar di atas lipatan: **satu**, `priority`, AVIF
- Section yang menganimasikan saat masuk viewport: **≤4 dari 9**
  (`MOTION_SYSTEM.md` M2)
- Beranda adalah halaman terberat yang diizinkan. Jika ia lolos anggaran, sisanya
  akan lolos.

---

## 7. Cara menilai apakah beranda baru berhasil

Bukan lewat pendapat. Lewat tes:

1. **Tes 5 detik.** Tunjukkan beranda 5 detik ke orang yang belum pernah melihatnya.
   Mereka harus bisa menyebut: jenis sekolah, lokasi, dan satu hal yang diajarkan.
2. **Tes tiga pertanyaan.** Minta orang tua mencari (a) daftar jurusan, (b) cara
   mendaftar, (c) nomor yang bisa dihubungi. Ketiganya ≤2 klik dari beranda.
3. **Tes Pak Budi.** Minta orang non-pendidikan mencari cara menawarkan kerja sama
   PKL. Saat ini: mustahil.
4. **Tes mobile-only.** Lakukan ketiga tes di atas hanya dengan ponsel, jaringan
   dibatasi Fast 3G. Tidak ada informasi yang boleh hilang dibanding desktop.
