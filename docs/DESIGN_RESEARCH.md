# DESIGN_RESEARCH.md — Arah Desain Frontend

**Status: dokumen riset. Tidak ada kode yang diubah untuk menghasilkan ini.**
Ditulis 26 Juli 2026, setelah P0A (hapus konten fiktif), P1 (fondasi desain),
P0B (normalisasi data layer), dan P0C (SEO cleanup) selesai dan diverifikasi
(build bersih, lint bersih, Lighthouse 57/57 di desktop & mobile).

Dokumen ini adalah lapisan **sintesis** — ia tidak menggantikan `DESIGN_BIBLE.md`,
`BENCHMARK_ANALYSIS.md`, `HOMEPAGE_STRATEGY.md`, `COMPONENT_SYSTEM.md`,
`COLOR_SYSTEM.md`, `TYPOGRAPHY_GUIDE.md`, `MOTION_SYSTEM.md`, atau
`PHOTOGRAPHY_GUIDE.md`. Dokumen-dokumen itu tetap sumber kebenaran untuk token,
aturan, dan spesifikasi persis. Dokumen ini menjawab pertanyaan yang lebih besar
yang belum pernah dijawab eksplisit: **apa yang seharusnya situs ini JADI**,
dengan bukti riset baru (SMK Indonesia nyata, bukan hanya sekolah premium) dan
sudut pandang juri kompetisi.

**Catatan kejujuran penting sebelum mulai:** `CLAUDE.md` §2–§3 dan `UI_AUDIT.md`
ditulis **sebelum** P0A–P0C dijalankan. Keduanya sekarang adalah **snapshot usang**
— mereka mendeskripsikan bug yang sudah diperbaiki (kontras gold-600, NPSN salah,
konten fiktif, Lenis, `misc.ts` monolitik, 29 route). Evaluasi di dokumen ini
didasarkan pada **state repo yang sebenarnya hari ini** (23 route, `lib/data/`
sudah terpecah 9 file per domain, kontras AA, Lighthouse 0 audit gagal). Merapikan
`CLAUDE.md`/`UI_AUDIT.md` agar sinkron adalah pekerjaan dokumentasi terpisah,
di luar scope riset ini.

---

## 1. Executive Summary

Situs ini sekarang **jujur** tapi belum **selesai**. P0A–P0C menghapus semua
kebohongan (guru fiktif, prestasi karangan, "Cambridge Framework", "kampus 12
hektar") dan memperbaiki fondasi teknis (kontras AA, motion budget, data layer).
Yang belum terjadi: **situs ini masih berbentuk template *boarding school* premium
generik yang isinya sudah dibersihkan**, bukan situs yang dirancang dari awal
untuk SMK. Strukturnya (16 section beranda, "jenjang" boarding-vs-SMK, kartu
seragam di mana-mana) masih mewarisi kerangka lama.

Temuan riset paling penting sesi ini, dari membandingkan dengan **SMK nyata di
Indonesia** (bukan hanya sekolah premium internasional): SMK Sahid Jakarta —
salah satu SMK dengan situs terbaik yang ditemukan — punya halaman BKK yang
menjelaskan definisi BKK panjang lebar tapi **tidak punya lowongan aktif, tidak
punya direktori mitra, tidak punya statistik penempatan**. Ini bukan kekurangan
kecil — ini kegagalan struktural yang berulang di seluruh kategori SMK Indonesia.
**Situs SMK Mutu bisa menang di sini bukan dengan menjadi lebih indah, tapi
dengan menjadi lebih fungsional** di tempat yang secara konsisten gagal
kompetitor.

Arah desain yang direkomendasikan (detail di §7–§9): berhenti meniru sekolah
internasional premium (SPH, BINUS), berhenti juga hanya meniru SMK Indonesia
rata-rata (yang secara konsisten *good-enough-not-great*). Targetkan **standar
universitas riset** (ITS: rank exposure, angka konkret, bukti bukan janji) yang
diterapkan pada **konten kejuruan yang jujur** (tangan bekerja, bukan janji masa
depan). Itu kombinasi yang belum ada satu pun kompetitor lakukan.

---

## 2. Evaluasi Situs Saat Ini

### 2.1 Kekuatan (dipertahankan)

- **Kejujuran konten sudah selesai.** Nol nama fiktif, nol statistik karangan,
  5 prestasi asli bersumber, empty-state jujur di tempat data belum ada.
- **Fondasi teknis bersih.** Build 0 error, lint 0 error, Lighthouse
  Accessibility/Best Practices/SEO/Agentic Browsing 100/100/100/100 (57/57 audit
  lulus, desktop & mobile), `data-layer` per-domain (9 file, bukan 1 file 18KB).
  CLS 0.00 secara konsisten.
- **Motion sudah dijinakkan sebagian.** Lenis dihapus, animasi infinite dihapus
  (kecuali marquee prestasi yang punya hover-pause + reduced-motion), urgency
  tactic (`animate-ping`, "kuota terbatas") dihapus.
- **Struktur kode masih layak.** Pemisahan `lib/data/` dari presentasi,
  registry ikon berbasis string, SEO metadata per halaman — semua fondasi yang
  bagus untuk dibangun di atasnya, bukan dibongkar.

### 2.2 Kelemahan (belum tersentuh)

**Struktural — homepage 16 section masih ada.** `app/page.tsx` masih memuat
Hero → Stats → WhyUs (6 pilar) → Academics → Facilities → StudentLife →
International → Achievements → Teachers → Testimonials → News → Events →
GalleryPreview → CampusTour → CtaBanner → Faq → Contact. Ini **belum** direstrukturisasi
sesuai `HOMEPAGE_STRATEGY.md` (yang merekomendasikan 9 section berbasis
keputusan pengunjung). P0A–P0C memperbaiki **isi** tiap section, bukan
**susunannya**.

**Duplikasi pola masih ada** (ini `generic AI pattern` yang paling gampang
dikenali): 8 varian kartu berbagi resep visual identik
(`rounded-3xl border-line bg-white shadow-soft hover:-translate-y-1.5`), 5
varian tombol untuk situs yang butuh 3, semua section memakai
`SectionHeading` eyebrow+judul+deskripsi tanpa variasi bobot visual. Setiap
section terasa sama pentingnya — artinya tidak ada yang benar-benar penting.

**Deliverable lomba belum ada:** halaman Jurusan (satu-satunya keputusan
terbesar calon siswa SMK), Kerja Sama Industri, BKK, Produk/BLUD, Lulusan
Terbaik, Chatbot. Lima dari lima deliverable brief lomba masih kosong secara
fungsional (`COMPETITION_GUIDE.md` §2).

**Fotografi masih nol.** Semua "foto" adalah `PlaceholderImage` — gradien +
ikon. Untuk sekolah kejuruan, ini adalah kelemahan tunggal paling mahal:
identitas SMK Mutu (tangan bekerja, bengkel, dapur produksi) tidak bisa
dibuktikan lewat gradien.

**Information architecture masih salah kerangka.** Nav menyebut "Jalur
Pendidikan" berisi "Boarding School" vs "SMK Muhammadiyah 7" — sudah diperbaiki
labelnya di P0A, tapi **konsepnya** masih menyandingkan pilihan akomodasi
(boarding) dengan identitas sekolah (SMK) sebagai dua pilihan setara. Tidak ada
halaman "Jurusan" sama sekali.

### 2.3 Pola AI generik yang masih terlihat

1. **Ritme section putih/abu bergantian** tanpa hierarki nyata — 16 section,
   pengunjung berhenti mendaftar pergantian latar setelah section keempat.
2. **Kosakata dekoratif berulang tanpa maksud**: blob blur (`bg-gold-400/10
   blur-3xl`) muncul di hero, footer, kartu featured mega menu, dan setiap
   `PlaceholderImage` — dipakai sebagai wallpaper, bukan penanda makna.
3. **Copywriting simetris**: hampir setiap card grid 3 atau 4 kolom rapi, tanpa
   asimetri yang menandakan "manusia yang memutuskan bobot" merancang ini.
4. **Tone-nya belum berubah dari template asalnya** walau kata-katanya sudah
   jujur — kalimat seperti "Ekosistem tumbuh kembang yang dirancang utuh" masih
   berbunyi seperti brosur boarding school premium, bukan SMK.

### 2.4 Masalah aksesibilitas & UX yang tersisa (di luar yang sudah diperbaiki P1)

- Mega menu masih `onMouseEnter` tanpa delay/intent (belum diperbaiki — itu
  scope P2 Component System, bukan P1 Design Foundation).
- Navigasi mobile masih membuang judul kolom + deskripsi link (`Children.flatMap`
  di drawer) — paritas informasi desktop/mobile belum tercapai.
- Kartu melayang proof-point di hero masih `hidden lg:block` — hilang total di
  mobile, padahal itu bukti kepercayaan pertama yang dilihat pengunjung.
- 8 dari 8 halaman detail (about, academics, facilities, dst.) masih memakai
  struktur section generik `PageHero + grid kartu + CtaBanner` tanpa variasi
  yang mencerminkan konten spesifik tiap halaman.

---

## 3. Temuan Benchmark

Semua ditandai sumbernya. Prinsip diekstrak, **layout tidak pernah disalin**.

### 3.1 SMK Indonesia (riset baru sesi ini)

**[SMK Sahid Jakarta](https://smksahidjakarta.sch.id/)** — salah satu SMK
dengan situs terbaik yang ditemukan (jurusan: DKV, Usaha Layanan Wisata,
Kuliner, Perhotelan). Yang dilakukan dengan benar: label "SMK Pusat
Keunggulan" langsung di beranda (bukti akreditasi eksplisit), rasio "70%
Praktik dan 30% Teori" ditampilkan sebagai proof point (angka konkret, bukan
kata sifat), prestasi siswa punya section sendiri dengan foto ("The Best
Trainee" di hotel mewah — bukti nyata, bukan generik). **Yang gagal**: halaman
BKK ([smksahidjakarta.sch.id/?page_id=6834](https://smksahidjakarta.sch.id/?page_id=6834))
menjelaskan definisi BKK secara institusional tapi nol lowongan aktif, nol
direktori mitra industri, nol statistik penempatan, nol kontak khusus BKK.

**Pola umum dari pencarian SMK Indonesia** ([MySCH.id](https://mysch.id/blog/detail/225/contoh-website-sekolah-smk-terbaik-di-indonesia),
berbagai SMK): kompetensi keahlian ditampilkan sebagai **kartu gambar dengan
label**, bukan halaman mendalam per jurusan. BKK biasa ditaruh di bawah menu
"Humas" (istilah internal sekolah, bukan istilah yang dicari pengunjung).
Rata-rata situs SMK di Indonesia kuat di *dokumentasi kegiatan* (galeri event)
tapi lemah di *fungsi transaksional* (lowongan kerja aktif, status pendaftaran,
katalog produk).

**Kesimpulan kompetitif:** SMK Indonesia rata-rata (termasuk yang terbaik)
memperlakukan BKK sebagai **halaman informasi statis**, bukan **produk yang
berfungsi**. Ini celah yang bisa langsung dieksploitasi — lihat §5.

### 3.2 Universitas / Politeknik Indonesia

**[ITS (Institut Teknologi Sepuluh Nopember)](https://www.its.ac.id/)** —
beranda memimpin dengan **berita riset konkret** ("ITS Ciptakan Bensin
Sawit", kemenangan hackathon AI), bukan slogan. Section "World Rankings"
menampilkan angka presisi ("peringkat #97 Asia Pasifik, #497 dunia") dengan
logo QS/THE/Webometrics sebagai jangkar kredibilitas. Statistik riset
ditampilkan dengan skala konkret (1.118 periset, 265 unit riset, 20.982 output
riset) — bukan dibulatkan jadi "1000+ periset".

**Pelajaran:** universitas riset top Indonesia membangun kepercayaan dengan
**presisi angka**, bukan pembulatan retoris. "1.118" lebih dipercaya daripada
"1000+" karena presisi menyiratkan sumber data yang bisa diaudit — walau kedua
angka itu secara teknis "besar". Ini prinsip yang bisa diterapkan begitu SMK
Mutu punya angka penempatan lulusan asli.

### 3.3 Universitas internasional (sintesis, sumber:
[Blacksmith Agency — 30 Best University Websites 2026](https://blacksmith.agency/resources/web-design/best-university-website-examples/))

Pola yang konsisten di top-tier (Stanford, Duquesne, Lesley, VCU): (1)
segmentasi jalur berdasarkan **siapa pengunjungnya** (calon mahasiswa/mahasiswa
aktif/alumni/fakultas) sejak menu pertama; (2) hero dengan foto/video *asli*
kehidupan kampus, bukan stok, agar pengunjung "bisa membayangkan diri di
sana"; (3) CTA langsung tanpa banyak scroll, kadang berupa nomor telepon
langsung (bukan hanya form); (4) testimoni & cerita sukses tersebar di seluruh
arsitektur situs, bukan dikumpulkan di satu section terpisah; (5) aksesibilitas
(alt text, caption, dukungan screen reader) disebut eksplisit sebagai penanda
"institusi yang inklusif" — bukan hanya syarat teknis.

*(SPH, BINUS, dan benchmark produk Stripe/Linear/Vercel/Notion/Framer sudah
diriset mendalam di `BENCHMARK_ANALYSIS.md` §2 dan §4 — tidak diulang di sini,
kesimpulannya tetap berlaku: jangan tiru estetika sekolah internasional premium,
SMK Mutu menjual keterampilan-jadi-kerja, bukan status.)*

---

## 4. Analisis Pola

Format: apa yang situs **terbaik** konsisten lakukan → apa yang situs
**rata-rata** konsisten lakukan → apa yang **diadopsi** SMK Mutu → apa yang
**dihindari**.

| Kategori | Terbaik | Rata-rata | Adopsi | Hindari |
| --- | --- | --- | --- | --- |
| **Navigasi** | Segmentasi berdasarkan tipe pengunjung (calon siswa/industri/orang tua) | Menu berdasarkan struktur organisasi internal ("Humas", "Profil") | Segmentasi 3 jalur: Calon Siswa, Industri, Orang Tua | Istilah internal sekolah sebagai label nav |
| **Hierarki beranda** | 1 pesan dominan per section, section jumlah sedikit (5–9) | Section banyak (12–20), bobot rata | Maks. 9 section, hierarki eksplisit (`HOMEPAGE_STRATEGY.md`) | 16 section berbobot sama |
| **Hero** | Foto/video asli + 1 klaim terverifikasi + CTA jelas | Foto asli tapi klaim generik ("terbaik", "unggul") | Foto tangan bekerja + fakta terverifikasi (akreditasi, tahun, NPSN) | Kata sifat tanpa bukti |
| **Tipografi** | Skala konsisten, 2-3 bobot, measure terkontrol | Bobot ekstrem (extrabold di mana-mana), measure lebar | Skala 1.25/1.333, bobot 400/600/700 saja | `font-extrabold` sebagai default |
| **Fotografi** | Dokumenter asli, orang melakukan sesuatu | Foto acara/dokumentasi seremoni | Tangan bekerja, hasil kerja konkret | Placeholder gradien, foto seremoni statis |
| **Storytelling** | Angka presisi + nama asli (ITS: "1.118 periset") | Angka bulat tanpa sumber ("1000+ siswa") | Fakta bersumber saja, kosong jika belum ada | Statistik dibulatkan tanpa dasar |
| **CTA** | 1 aksi utama jelas per halaman, dekat bukti | CTA banyak, generik ("Daftar Sekarang" di mana-mana) | CTA kontekstual per section (Lihat Jurusan ≠ Daftar PPDB) | CTA identik di setiap section |
| **Responsif** | Paritas informasi penuh mobile=desktop | Mobile kehilangan detail (menu flat, proof point hilang) | Paritas penuh, proof point terlihat mobile-first | `hidden lg:block` untuk informasi penting |
| **Motion** | Motion menjelaskan hubungan, sedikit tapi presisi | Motion dekoratif di semua tempat | ≤4 section beranda beranimasi (`MOTION_SYSTEM.md`) | Animasi infinite, entrance seragam di semua section |
| **Trust-building** | Bukti fungsional (lowongan aktif, ranking presisi) | Bukti deklaratif (definisi institusi, tanpa data hidup) | Fungsi hidup: BKK dengan lowongan nyata, bukan halaman definisi | Halaman "Tentang BKK" tanpa BKK yang berfungsi |

---

## 5. Sudut Pandang Kompetisi

Dievaluasi sebagai juri JHIC 2.0, terhadap bobot resmi
(`COMPETITION_GUIDE.md` §1): Performa 40% · Kreativitas & Inovasi 25% ·
Copywriting & Business Digital 20% · Presentasi 15%.

| Pertanyaan | Skor (1–5) | Alasan |
| --- | --- | --- |
| Apakah situs mengomunikasikan kepercayaan? | **3/5** | Konten sekarang jujur (naik dari 1/5 sebelum P0A), tapi nol foto asli dan nol data penempatan lulusan membuat kepercayaan masih di atas kertas, belum di atas bukti visual. |
| Apakah mengomunikasikan pendidikan kejuruan? | **2/5** | Struktur "jalur Boarding vs SMK" masih menyamarkan identitas SMK. Tidak ada halaman Jurusan. Fasilitas masih didominasi bahasa boarding-school (masjid, asrama) bukan bahasa kejuruan (bengkel, lab per kompetensi). |
| Apakah mengomunikasikan keterserapan kerja (employability)? | **1/5** | Nol BKK, nol data penempatan, nol mitra industri ditampilkan. Ini kelemahan paling fatal relatif terhadap brief lomba yang eksplisit meminta ini. |
| Apakah orang tua akan langsung percaya? | **3/5** | Kejujuran isi membantu, tapi tanpa foto asli dan tanpa testimoni terverifikasi, kepercayaan masih rapuh — "tidak bohong" belum sama dengan "meyakinkan". |
| Apakah calon siswa akan tertarik? | **2/5** | Situs masih terasa seperti brosur institusi, bukan tempat yang terlihat "seru dikerjakan". Tidak ada bukti visual kerja tangan, tidak ada wajah siswa asli. |
| Apakah mitra industri akan menganggap serius? | **1/5** | Tidak ada jalur khusus untuk industri sama sekali di situs saat ini. Ini audiens yang sepenuhnya diabaikan. |

**Skor rata-rata kondisi saat ini: 2/5.** Ini **naik signifikan** dari kondisi
pra-P0A (yang akan skor 1/5 di semua kecuali "orang tua percaya" — karena
kebohongan yang mudah terungkap akan menghancurkan itu juga begitu diperiksa).
Tapi 2/5 bukan angka yang menang kompetisi. Kenaikan berikutnya **tidak
datang dari memperindah apa yang ada** — datang dari mengisi lima deliverable
yang kosong (§2.2) dan foto asli (§9).

**Poin penting untuk deck lomba:** kategori "Performa" (40%, terbesar) belum
diukur sama sekali di dokumen manapun sebelumnya kecuali laporan implementasi
P0B/P0C sesi ini (LCP 2312ms, CLS 0.00 di production server tanpa throttle).
Itu bagus tapi **belum diuji di bawah beban** (stress test) — itu wajib untuk
deck final (`COMPETITION_GUIDE.md` §6–§7) dan belum dikerjakan.

---

## 6. Analisis Beranda (16 Section Saat Ini)

| # | Section | Tujuan | Kelemahan Saat Ini | Info Hilang | Verdict |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | Klaim + CTA pertama | Proof chip `hidden lg:block` (hilang di mobile) | — | **Redesign** — perbaiki visibilitas mobile |
| 2 | Stats (factChips) | Bukti cepat | Sudah jujur (P0A/P1), tapi hanya 4 fakta institusional, nol fakta employability | Data penempatan lulusan | **Stay**, tunggu data BKK untuk diperkaya |
| 3 | WhyUs (6 pilar) | Diferensiasi | 6 kartu identik, generik meski isi sudah jujur (misi resmi) | Bukti konkret per pilar | **Merge** ke bagian lain, tidak perlu section sendiri |
| 4 | Academics ("2 Jalur") | Navigasi ke jenjang | Menyandingkan Boarding vs SMK sebagai pilihan setara — salah kerangka | **Halaman Jurusan sepenuhnya** | **Redesign total** menjadi section Jurusan |
| 5 | Facilities | Bukti fasilitas | Sudah jujur (banner "sedang dikonfirmasi"), tapi bahasa masih boarding-school-sentris | Bengkel per kompetensi keahlian | **Redesign** framing ke arah kejuruan |
| 6 | StudentLife | Kehidupan siswa | Jadwal ilustratif, belum ada foto | Foto asli | **Merge** dengan Gallery/CampusTour |
| 7 | International | Program bahasa | Sudah dijujurkan + banner (P0A), tapi tetap section besar untuk program yang belum terverifikasi eksis | Konfirmasi program itu sendiri | **Move** ke halaman detail, kecilkan di beranda sampai terverifikasi |
| 8 | Achievements | Bukti prestasi | Sudah 5 data asli (P0A) — kekuatan riil sekarang | Foto momen prestasi | **Stay**, perbesar bobot visual (1 prestasi utama besar, sisanya daftar) |
| 9 | Teachers | Kredibilitas pendidik | Empty-state jujur (P0A) — benar tapi section kosong di beranda | Profil guru asli | **Stay** sampai data ada; pertimbangkan sembunyikan total sampai terisi |
| 10 | Testimonials | Bukti sosial | `return null` saat kosong (P0A) — section ini efektif tidak ada sekarang | Testimoni asli + izin | **Stay** (kondisional), sudah ditangani benar |
| 11 | News | Sinyal aktivitas | Kosong (`return null`) sejak P0A | Berita asli | **Stay** (kondisional) |
| 12 | Events | Kalender kegiatan | Kosong (`return null`) sejak P0A | Agenda asli | **Stay** (kondisional) |
| 13 | GalleryPreview | Bukti visual | Placeholder gradien, bukan foto | Foto asli | **Merge** dengan StudentLife jadi satu section visual kuat |
| 14 | CampusTour | Ajakan kunjungan | CTA duplikat dengan CtaBanner di bawahnya | — | **Merge** ke section PPDB |
| 15 | CtaBanner | Ajakan daftar | Berdiri sendiri, terpisah dari section 14 yang tujuannya sama | — | **Merge** dengan #14 |
| 16 | Faq | Jawab keraguan | FAQ generik di beranda menandakan halaman lain gagal menjawab | — | **Move** ke halaman `/faq` saja, tautkan dari sini |
| 17 | Contact | Cara menghubungi | Peta placeholder SVG, bukan Google Maps asli | Peta asli, logo mitra lomba | **Stay**, tambahkan `SponsorStrip` |

**Kesimpulan:** dari 16 section berbobot sama, hanya 3 (Hero, Achievements,
Contact) yang benar-benar berfungsi sesuai potensinya. 6 section kondisional
sudah menangani ketiadaan data dengan jujur (kekuatan besar dari P0A). Sisanya
butuh redesign struktural, bukan sekadar polesan — sejalan dengan rencana
`HOMEPAGE_STRATEGY.md` §5 yang sudah menuliskan pemetaan 16→9 ini sebelum sesi
riset ini; temuan baru sesi ini **menguatkan**, bukan mengubah, rencana itu.

---

## 7. Arsitektur Informasi

### 7.1 Hierarki beranda ideal (9 section, sesuai `HOMEPAGE_STRATEGY.md` §3)

```
1. Hero          — klaim + bukti langsung, proof chip terlihat di mobile
2. Jurusan       — section terbesar, 10 kompetensi keahlian + profil kerja
3. Lulusan       — ke mana lulusan pergi (butuh data BKK)
4. Industri      — siapa yang percaya sekolah ini (butuh data mitra)
5. Prestasi      — 1 besar + daftar padat
6. Kehidupan     — foto-dominan, boarding sebagai pilihan bukan jenjang
7. PPDB          — alur + jadwal + biaya jujur
8. Kabar         — 3 berita, kecil, sinyal aktivitas saja
9. Kontak        — alamat + SponsorStrip 5 logo lomba
```

### 7.2 Uji pemahaman pengunjung

**Setelah 5 detik**, pengunjung (Bu Sri, ibu calon siswa — lihat
`DESIGN_BIBLE.md` §2) harus bisa menyebut: (a) ini sekolah kejuruan, bukan
sekolah umum, (b) lokasinya di Malang, (c) satu hal konkret yang diajarkan
(lewat foto, bukan teks). **Saat ini gagal** — hero menampilkan foto placeholder
gradien, tidak ada satu pun elemen visual yang membuktikan "kejuruan" dalam 5
detik.

**Setelah 20 detik**, pengunjung harus sudah melihat: daftar jurusan (atau
setidaknya kategori bidang), dan minimal satu bukti bahwa lulusan bekerja.
**Saat ini gagal total** — dalam 20 detik scroll, pengunjung masih membaca
tentang "2 Jalur" (Boarding vs SMK) yang tidak menjawab "jurusan apa saja".

**Setelah 1 menit**, pengunjung harus tahu cara mendaftar dan punya alasan
untuk percaya (prestasi, akreditasi, atau bukti kerja). **Sebagian berhasil**
— prestasi asli (§6, section 8) muncul dan akreditasi disebut di hero, tapi
baru di detik ke-45-an+ scroll dengan struktur 16 section saat ini, terlalu
lambat.

---

## 8. Bahasa Desain

*(Konsolidasi filosofi dari `DESIGN_BIBLE.md`, `COLOR_SYSTEM.md`,
`TYPOGRAPHY_GUIDE.md`, `MOTION_SYSTEM.md`, `COMPONENT_SYSTEM.md`,
`PHOTOGRAPHY_GUIDE.md` — rujuk dokumen tersebut untuk token/nilai persis.)*

**Filosofi tipografi:** satu keluarga huruf (Plus Jakarta Sans), tiga bobot
(400/600/700), skala rasio 1.25 mobile → 1.333 desktop. Tipografi berwibawa
lewat *disiplin* (konsistensi ukuran, jarak, dan penggunaan), bukan lewat
ukuran ekstrem atau bobot ekstrabold di mana-mana.

**Filosofi spacing:** basis 4px, jarak lebih besar di ATAS judul daripada di
BAWAHNYA (judul milik konten yang mengikutinya, bukan yang mendahuluinya).
Section yang berhubungan secara konten harus lebih rapat secara visual
daripada section yang tidak berhubungan — spacing adalah alat pengelompokan,
bukan jarak seragam.

**Filosofi grid:** `container-site` 1440px max-width, tapi lebar teks dibatasi
independen dari lebar container (`max-w-[68ch]` untuk paragraf) — grid lebar
untuk foto dan layout, measure sempit untuk baca.

**Filosofi fotografi:** tangan yang bekerja mengalahkan wajah yang tersenyum.
Satu subjek satu tindakan mengalahkan foto kelompok menghadap kamera. Foto
adalah argumen, bukan dekorasi — setiap foto harus membuktikan sesuatu yang
bisa dikatakan dalam satu kalimat ("siswa TKRO memeriksa sistem pengapian"),
bukan sekadar "suasana kampus".

**Filosofi warna:** proporsi 60% netral / 30% biru / 10% emas. Emas hanya
untuk aksi utama dan penanda pencapaian — bukan dekorasi latar (blob, garis
bawah dekoratif). Ketika satu warna menandai sepuluh hal berbeda, ia berhenti
menjadi sinyal.

**Filosofi motion:** motion menjelaskan hubungan (dari mana, ke mana, apa yang
berubah) atau motion tidak ada. Maksimal 4 dari 9 section beranda beranimasi
saat masuk viewport. Nol animasi infinite kecuali skeleton loading yang
berhenti sendiri.

**Filosofi kartu:** tiga tingkat prominence (Feature/Content/List), bukan
delapan varian identik. Perbedaan struktural, bukan sekadar warna berbeda.

**Filosofi CTA:** satu aksi utama per section, kontekstual terhadap section
itu (CTA di section Jurusan ≠ CTA di section PPDB ≠ CTA generik "Daftar
Sekarang" di semua tempat).

**Filosofi responsif:** paritas informasi penuh — tidak ada yang boleh hilang
di mobile yang ada di desktop, hanya berubah tata letak. Dirancang dari 360px
ke atas, bukan diciutkan dari 1440px ke bawah.

**Filosofi aksesibilitas:** WCAG 2.2 AA bukan sebagai checklist akhir, tapi
sebagai constraint desain dari awal — kontras, fokus, dan struktur semantik
diperiksa di setiap keputusan warna/komponen, bukan diaudit setelah selesai.

---

## 9. Strategi Fotografi

Foto adalah kelemahan tunggal termahal saat ini (§2.2). Rekomendasi konkret
per konteks (lihat `PHOTOGRAPHY_GUIDE.md` §4 untuk daftar bidikan lengkap):

| Konteks | Jenis foto | Alasan |
| --- | --- | --- |
| **Hero** | Satu siswa mengerjakan sesuatu nyata, jarak menengah, ruang kejuruan terbaca di latar | Bukti "kejuruan" dalam 5 detik pertama (§7.2) |
| **Jurusan** | Satu foto per kompetensi keahlian, tangan + alat + hasil dalam satu bingkai | Halaman Jurusan adalah keputusan terbesar pengunjung — foto harus meyakinkan tanpa teks |
| **Fasilitas** | Ruang sedang dipakai (bukan ruang kosong rapi) | Ruang kosong tidak membuktikan aktivitas; sesuai temuan §3.1 bahwa SMK terbaik menampilkan bukti pemakaian nyata |
| **Industri** | Siswa PKL di lokasi mitra (dengan izin perusahaan), atau logo mitra jika foto belum ada | Mengisi kekosongan paling fatal (§5) — audiens industri sepenuhnya diabaikan saat ini |
| **Prestasi** | Momen kompetisi/penghargaan nyata jika ada, atau foto tim/individu yang berprestasi | Prestasi sudah punya data asli (§6.8) — sekarang butuh wajah untuk dipercaya sepenuhnya |
| **Galeri** | Ragam aktivitas asli, dikurasi ketat (bukan dokumentasi seremoni lengkap) | Galeri adalah *bukti kehidupan kampus*, bukan arsip acara |

**Strategi placeholder tanpa mengubah layout nanti:** jangan pakai
`PlaceholderImage` (gradien) lagi untuk konteks manapun di atas — sistem ini
harus dihapus (`CLAUDE.md` §1 aturan 4, sudah ditulis sebelum sesi ini, masih
berlaku). Sebagai gantinya, gunakan `next/image` dengan `blurDataURL` warna
solid (bukan gradien dekoratif) dan `alt` yang sudah ditulis final — begitu
foto asli masuk, hanya `src` yang berubah, tidak ada refactor layout. Ini
memungkinkan pembangunan halaman **sekarang**, sebelum sesi pemotretan selesai,
tanpa menunda ke fase berikutnya (sesuai instruksi "jangan blokir implementasi
sambil menunggu data").

---

## 10. Audit Komponen

| Komponen | Masalah | Rekomendasi |
| --- | --- | --- |
| **Button** | 5 varian (`primary/gold/outline/ghost/outline-light`) untuk kebutuhan yang sebenarnya 3 | Konsolidasi ke `primary/accent/ghost` (`COMPONENT_SYSTEM.md` §3) |
| **Card** | 8 varian berbagi resep visual identik (`cards.tsx`) — Berita, Guru, Fasilitas, Prestasi semua terlihat sama pentingnya | 3 tingkat: `FeatureCard/ContentCard/ListItem` (`COMPONENT_SYSTEM.md` §4) |
| **Form** | `field.tsx` sudah solid (label eksplisit, error state, border kontras diperbaiki P1) — tapi submit di semua 3 form (admission/contact/newsletter) masih `setTimeout` palsu | Ganti submit nyata: WhatsApp deep link atau endpoint sungguhan (`FRONTEND_RULES.md` §6) |
| **Navigation** | Mega menu 478 baris dalam satu file, `onMouseEnter` tanpa intent-delay, drawer mobile buang info kolom | Pecah jadi 4 file, ganti trigger ke klik, paritas info mobile (`UX_GUIDELINES.md` §2) |
| **Badge/Chip** | Konsisten secara implementasi (`badge.tsx` pakai `cva`), tapi belum punya varian semantik (success/warning/danger) meski token warnanya sudah ada sejak P1 | Tambahkan varian begitu ada konsumen nyata (status lowongan BKK, status pendaftaran) |
| **Section** | Setiap section pakai `SectionHeading` eyebrow+judul+deskripsi tanpa variasi — struktur yang sama membuat semua section terasa setara bobotnya | Buat eyebrow **opsional**; section yang benar-benar penting tidak butuh label kategori kecil di atasnya |
| **Table** | Belum ada primitif tabel sama sekali di `components/ui/` | Perlu dibuat untuk jadwal PPDB, biaya, lowongan BKK — dengan `<caption>`, `scope`, dan scroll horizontal untuk mobile |
| **Dialog/Modal** | `modal.tsx` sudah solid (focus trap, `aria-modal`, Escape) | Pertahankan pola ini persis untuk dialog baru (chatbot, konfirmasi) |
| **Skeleton** | Sudah diperbaiki di P1 (shimmer → dipertahankan sebagai satu-satunya animasi "infinite" yang diizinkan karena berhenti saat konten dimuat) | Tidak perlu diubah |

**Rekomendasi sistem terpadu:** satu bahasa visual per tingkat kepentingan, bukan
per jenis konten. `FeatureCard` dipakai untuk *apa pun* yang paling penting di
sebuah section (jurusan unggulan, prestasi utama, mitra utama) — bukan
"kartu prestasi" vs "kartu fasilitas" sebagai kategori terpisah yang kebetulan
terlihat identik.

---

## 11. Rekomendasi UX

Diurutkan berdasarkan dampak terhadap kepercayaan dan fungsi kompetisi, bukan
berdasarkan kemudahan implementasi:

1. **Bangun halaman Jurusan sebelum apa pun yang lain.** Ini satu-satunya hal
   yang muncul di setiap kategori riset (§3.1, §5, §7.2) sebagai kekosongan
   paling merusak.
2. **BKK harus jadi produk yang berfungsi, bukan halaman definisi.** Riset
   §3.1 menunjukkan ini adalah celah yang gagal diisi bahkan oleh SMK terbaik
   di Indonesia — mengisi ini dengan benar adalah keunggulan kompetitif nyata,
   bukan sekadar checklist brief.
3. **Pindahkan proof point hero agar terlihat di mobile.** Perbaikan berdampak
   tinggi dengan usaha rendah — hanya soal breakpoint, bukan desain ulang.
4. **Gabungkan CampusTour + CtaBanner** yang saat ini duplikat tujuan (§6,
   section 14–15).
5. **Framing ulang Fasilitas** dari bahasa boarding-school (masjid, asrama)
   ke bahasa kejuruan (bengkel per kompetensi, alat praktik) sebagai section
   utama, dengan asrama sebagai sub-bagian, bukan sebaliknya.
6. **Sembunyikan atau kecilkan section International** sampai keberadaan
   program itu sendiri terverifikasi — saat ini section besar untuk sesuatu
   yang statusnya "sedang dikonfirmasi".
7. **Tulis ulang WhyUs sebagai bagian dari section lain**, bukan section
   6-kartu identik berdiri sendiri — isinya (misi resmi) berharga tapi
   formatnya menenggelamkan itu.

---

## 12. Roadmap Redesain Terprioritisasi

Ini **tidak menggantikan** `PROJECT_TASKS.md` — ini adalah re-evaluasi
prioritas di dalamnya berdasarkan temuan riset baru sesi ini (terutama celah
BKK di §3.1 dan skor juri di §5).

| Prioritas | Item | Kenapa naik/turun prioritas dari `PROJECT_TASKS.md` |
| --- | --- | --- |
| **P0 (tetap)** | F0: minta data sekolah (jurusan, PPDB, mitra industri) | Tidak berubah — tetap blocker segalanya |
| **P0 (tetap)** | F2: fondasi (sudah selesai sebagian besar via P0A/P1/P0B/P0C) | Selesai lebih cepat dari jadwal awal |
| **P1 (naik)** | Halaman Jurusan | Dikonfirmasi ulang sebagai prioritas #1 oleh riset §3.1, §5, §7.2 — tiga sudut pandang berbeda sepakat |
| **P1 (naik)** | BKK sebagai produk fungsional (bukan halaman info) | **Naik prioritas** dari rencana awal — riset menunjukkan ini bukan "nice to have brief", ini keunggulan kompetitif nyata karena kompetitor gagal di sini secara konsisten |
| **P2 (tetap)** | Kerja Sama Industri, Lulusan Terbaik | Tetap penting, tapi bergantung pada data yang sama dengan BKK — bisa dikerjakan berbarengan |
| **P2 (tetap)** | Restrukturisasi beranda 16→9 section | Tetap valid persis seperti `HOMEPAGE_STRATEGY.md` §3–§5, tidak berubah oleh riset ini |
| **P3 (turun sedikit)** | Konsolidasi komponen (button/card) | Tetap perlu, tapi tidak mengubah skor kompetisi secara langsung — lebih ke utang teknis jangka panjang |
| **Berkelanjutan** | Fotografi asli | Tidak bisa "diselesaikan" satu fase — proses berjalan sepanjang proyek begitu izin & jadwal pemotretan ada |

---

## 13. Risiko

- **Risiko terbesar tetap sama seperti sebelumnya**: data sekolah (F0) belum
  masuk. Semua rekomendasi di dokumen ini bisa dibangun strukturnya sekarang,
  tapi isinya akan tetap "sedang dikonfirmasi" sampai sekolah merespons.
- **Risiko baru dari riset ini**: jika tim tergoda meniru pola SMK Sahid
  Jakarta secara literal (kartu jurusan sebagai gambar+label saja, BKK sebagai
  halaman info), situs akan berhenti di level "SMK Indonesia rata-rata" —
  padahal riset ini secara eksplisit menemukan bahwa level itu masih gagal di
  BKK. Meniru yang "cukup baik" berarti mewarisi kegagalan yang sama.
  **Mitigasi:** jadikan §3.1 sebagai pengingat eksplisit di setiap keputusan
  desain BKK — pertanyaan pengujiannya bukan "apakah kita punya halaman BKK"
  tapi "apakah lowongan di halaman ini nyata dan bisa dilamar hari ini".
- **Risiko waktu**: 16→9 restrukturisasi beranda + halaman Jurusan + BKK
  fungsional adalah tiga pekerjaan besar yang semuanya "P1" sekarang. Instruksi
  eksplisit melarang mengerjakan banyak fase besar bersamaan — urutan
  eksekusi (bukan hanya prioritas) harus diputuskan sebelum implementasi mulai.

---

## 14. Peluang

- **BKK fungsional adalah keunggulan yang tidak dimiliki kompetitor mana pun**
  yang ditemukan dalam riset ini (§3.1) — ini bukan sekadar memenuhi brief
  lomba, ini diferensiasi pasar nyata yang bisa disebut eksplisit di pitch deck
  ("kami menemukan bahwa bahkan SMK terbaik di Indonesia gagal membuat BKK
  yang benar-benar berfungsi — kami memperbaikinya").
- **Data performa sudah ada dan bagus** (LCP 2312ms, CLS 0.00, Lighthouse
  57/57) — ini modal kuat untuk kategori 40% yang belum pernah diukur eksplisit
  di dokumen sebelumnya. Tinggal ditambah stress test untuk deck final.
- **Prestasi asli sudah kuat** (medali Special Olympics Berlin, juara desain
  LKS Nasional) — dua di antaranya adalah cerita yang secara alami menarik
  secara emosional tanpa perlu dibumbui. Ini modal storytelling yang belum
  dimanfaatkan penuh (masih di section marquee kecil, bukan hero cerita).
- **Struktur kode yang bersih sekarang** (data layer per-domain, token desain
  terpusat, motion budget jelas) berarti pembangunan halaman Jurusan dan BKK
  bisa dikerjakan cepat begitu data masuk — fondasi tidak perlu dibongkar
  ulang.

---

## 15. Visi Desain Akhir

SMK Muhammadiyah 7 Gondanglegi bukan sekolah yang berusaha terlihat seperti
sekolah internasional premium, dan bukan pula sekolah yang cukup puas terlihat
seperti SMK Indonesia rata-rata. Riset sesi ini menunjukkan jalur ketiga yang
belum diambil siapa pun: **standar pembuktian universitas riset** (angka
presisi, ranking, bukti bukan janji — pelajaran dari ITS) diterapkan pada
**konten kejuruan yang jujur** (tangan bekerja, bengkel, hasil nyata —
identitas SMK Mutu yang sebenarnya).

Situs yang menang bukan situs paling indah. Situs yang menang adalah situs
yang, ketika seorang juri mengklik ke halaman BKK, benar-benar menemukan
lowongan kerja yang bisa dilamar — sesuatu yang gagal dilakukan bahkan oleh SMK
terbaik yang ditemukan dalam riset ini. Kejujuran yang sudah dibangun di P0A
adalah fondasi yang benar. Langkah berikutnya bukan mempercantik fondasi itu —
langkah berikutnya adalah membangun lima ruangan yang masih kosong di atasnya:
Jurusan, Lulusan, Industri, BKK, dan Produk.

---

## Tinjauan Kritis Diri — Fakta Terverifikasi vs. Rekomendasi Desain

Dipisah eksplisit sesuai instruksi. **Fakta** = bisa diverifikasi ulang oleh
orang lain dari sumber yang dikutip. **Rekomendasi** = penilaian desain saya,
bisa salah, harus diuji.

### Fakta terverifikasi

- Struktur repo, jumlah route (23), hasil build/lint, skor Lighthouse
  (57/57, 100/100/100/100), LCP/CLS — semua diukur langsung sesi ini via
  Chrome DevTools MCP, bisa direproduksi.
- Isi `docs/*.md` yang dikutip — dibaca langsung dari file.
- Temuan SMK Sahid Jakarta (struktur nav, isi halaman BKK, ketiadaan lowongan
  aktif) — dari `WebFetch` langsung ke situs tersebut, bisa diverifikasi ulang
  dengan mengunjungi URL yang dikutip.
- Temuan ITS (angka statistik, ranking yang ditampilkan) — dari `WebFetch`
  langsung, bisa diverifikasi ulang.
- Skor kompetisi lomba (bobot 40/25/20/15%) — dari `COMPETITION_GUIDE.md`
  yang bersumber dari PDF brief resmi lomba.

### Rekomendasi desain (penilaian, bukan fakta)

- **Skor 1–5 di §5** ("Apakah orang tua akan percaya?" dst.) adalah **estimasi
  subjektif saya**, bukan hasil riset pengguna sungguhan. Belum ada wawancara
  orang tua, belum ada uji dengan juri sungguhan. Anggap ini hipotesis kerja,
  bukan data.
- **Klaim "BKK fungsional = keunggulan kompetitif"** (§14) didasarkan pada
  sampel kecil (1 SMK diperiksa mendalam + ringkasan pencarian). Ini pola yang
  masuk akal secara struktural (BKK butuh integrasi data real-time yang mahal
  untuk dibangun, jadi wajar banyak sekolah skip), tapi **belum diverifikasi**
  terhadap sampel SMK Indonesia yang lebih besar. Rekomendasi: validasi dengan
  memeriksa 3–5 SMK lain sebelum menjadikan ini klaim sentral di pitch deck.
- **Uji pemahaman 5 detik/20 detik/1 menit di §7.2** adalah **kerangka
  evaluasi yang saya susun**, bukan hasil uji pengguna nyata. Sebelum
  dipresentasikan sebagai bukti ke juri, ini idealnya diuji dengan orang
  sungguhan (bahkan 3–5 orang non-tim sudah cukup untuk validasi kasar).
- **"Angka presisi lebih dipercaya daripada angka dibulatkan" (§3.2)** adalah
  prinsip psikologi kepercayaan yang umum diakui dalam desain, tapi saya tidak
  mengutip riset akademis spesifik untuk klaim ini di sesi ini — perlakukan
  sebagai heuristik desain yang masuk akal, bukan fakta yang divalidasi
  penelitian.
- **Semua estimasi prioritas di §12** ("naik prioritas", "turun sedikit")
  adalah penilaian saya berdasarkan sintesis riset — bukan keputusan yang
  sudah disepakati tim atau divalidasi dengan panitia lomba.

**Kesimpulan tinjauan diri:** dokumen ini kuat di bagian yang bisa diukur
(performa, struktur, isi kompetitor yang benar-benar dikunjungi) dan lemah di
bagian yang butuh manusia sungguhan untuk divalidasi (persepsi kepercayaan,
ketertarikan siswa, keputusan juri). Bagian kedua itu sengaja ditulis sebagai
**hipotesis yang bisa diuji**, bukan kesimpulan final — dan sebaiknya memang
diuji sebelum jadi dasar keputusan besar (mis. sebelum benar-benar mengklaim
"BKK adalah keunggulan kompetitif" di depan juri, ada baiknya perkuat riset
kompetitor secukupnya, minimal periksa 2-3 SMK lagi).
