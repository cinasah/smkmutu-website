# ART DIRECTION — SMK Muhammadiyah 7 Gondanglegi

Dokumen ini menggantikan seluruh eksperimen desain sebelumnya. Ditulis setelah
pengukuran langsung terhadap tujuh situs referensi (bukan kesan visual), lalu
disintesis — bukan ditiru dari satu sumber.

**Status: art direction. Belum ada kode yang diubah.**

---

## 0. Temuan riset — angka, bukan opini

Diukur lewat `getComputedStyle` di viewport 1262px pada 29 Juli 2026.
`www.ox.ac.uk` diblokir Cloudflare; datanya diambil dari snapshot Wayback
28 Juli 2026 (metode yang sama yang dipakai untuk konten sekolah).

| Situs | Display face | Body face | Body px | h1 px / weight | Grid | Rasio foto hero | Tinggi halaman |
|---|---|---|---|---|---|---|---|
| ETH Zürich | DINPro | DINPro | 16 | 40 / **400** | 4 kol / gap 16 | 16:9, *inset* (bukan full-bleed) | 8.002 |
| EPFL | SuisseIntl | SuisseIntl | **18** | 48 / 700 | 7 kol / gap 32 | **2,44:1** full-bleed + panel putih menumpang | 6.810 |
| MIT | Neue Haas Grotesk | NHG Text | 17 | 47 / 600 | — (flex) | 16:9 di kolom kanan; **tanpa hero** | **2.587** |
| Oxford | **Tiempos Headline** | DM Sans | **20** | 42–56 / **500** | **12 kol / gap 32** | 1,94:1 full-bleed, tanpa scrim | 14.508 |
| Penn | **EB Garamond** | Roboto | 16 | 48–50 / **400** | — | full-bleed, tanpa scrim | 6.886 |
| ITS | Friz Quadrata | Work Sans | 15 | 45 / 500 | 2/3/4 kol campur | overlay biru pekat | 7.163 |
| Thursina | Manrope | (default) | 16 | **70 / 800**, ls −2,1px | — | drone + scrim abu, teks tengah | 10.397 |
| **SMK Mutu (sekarang)** | Instrument Serif | Plus Jakarta Sans | 16 | **72 / 400** | **3 kol / gap 16 ×14** | 16:9 di kolom kanan | 8.234 |

### Sepuluh pola yang terbukti, dan konsekuensinya untuk kita

1. **Judul institusi itu ringan, bukan tebal.** Penn 400, ETH 400, Oxford 500,
   ITS 500. Satu-satunya yang w800 adalah Thursina. Kita sudah 400 — pertahankan.
2. **Judul institusi itu sedang, bukan raksasa.** ETH 40, Oxford 42, MIT 47,
   EPFL 48, Penn 48. Dua outlier di angka 70-an adalah **Thursina (70) dan kita
   (72)** — dua-duanya sekolah, bukan universitas. Institusi tidak berteriak.
   → **Turunkan h1 ke 56px.**
3. **Teks isi institusi lebih besar dari 16px.** Oxford 20, EPFL 18, MIT 17.
   Kita 16. → **Naikkan body ke 18px, lead 21px.**
4. **Suara ketiga yang selalu dilupakan: label.** Penn memakai Roboto 14px /
   w700 / uppercase / tracking 1,8px untuk eyebrow. Oxford sama. Bukan cuma
   "serif + sans" — ada peran ketiga: **LABEL**.
5. **Rasio foto sengaja berbeda-beda.** Oxford: 1,94 → 0,80 → 0,84 → 1,50 →
   1,29. Penn: 1,50 → 2,00 → 1,50. Hanya ETH yang seragam (semua 1,78), dan ETH
   menebusnya dengan disiplin grid ekstrem. → **Tetapkan rasio per section.**
6. **Jumlah foto.** Oxford 14+, Penn 14+, ETH 14+, MIT 7. **Kita: 2.**
   Ini temuan terpenting di seluruh riset. Masalah utama situs ini bukan
   tipografi — tipografi sudah diperbaiki sprint lalu. Masalahnya **fotografi**.
7. **Grid editorial = 12 kolom, gutter 32px** (Oxford, dipakai 7×). Kita pakai
   3 kolom gutter 16px sebanyak 14× — itu katalog kartu, bukan halaman editorial.
8. **Hero kelas dunia tidak memakai scrim gelap.** Penn dan Oxford menaruh teks
   putih di atas foto full-bleed **tanpa overlay** — mereka memilih crop yang
   punya zona tenang. ITS dan Thursina memakai scrim, dan dua-duanya terlihat
   lebih murah. → **Scrim dilarang.**
9. **MIT membuktikan hero boleh tidak ada.** Homepage MIT tingginya 2.587px:
   satu rel utilitas kiri + satu foto besar. Selesai.
10. **ETH membuktikan tipografi bisa menggantikan seluruh ornamen.** DINPro
    adalah huruf standar industri Jerman — huruf yang dicetak di gambar teknik.
    Identitas "teknik" datang dari huruf, bukan dari dekorasi.

### Penilaian jujur atas daftar referensi

- **Paling berguna:** Oxford (grid 12/32, campuran rasio, hero tanpa scrim) dan
  Penn (anatomi hero: eyebrow mono → judul serif w400 → rule tipis, tanpa tombol).
- **Berguna sebagai prinsip:** MIT (berani tidak punya hero), ETH (huruf =
  identitas), EPFL (panorama 2,44:1 + panel putih menumpang di tepi foto).
- **Thursina justru contoh yang harus dihindari.** Manrope w800 70px, tracking
  −2,1px, teks tengah di atas drone bekescrim, container membulat — itu persis
  estetika template Webflow/Framer yang Anda larang. Satu hal yang benar dari
  Thursina: **foto drone kampus di tengah lanskapnya adalah aset identitas yang
  tepat untuk kampus Indonesia.** Kita sudah punya versinya.
- **ITS dibangun di atas Elementor**, jadi strukturnya tidak layak dicontoh.
  Yang layak diambil: keberanian memakai huruf glyphic (Friz Quadrata), dan
  gagasan pola geometris institusional sebagai tekstur latar — bukan blob.

---

## 1. Tesis identitas

Semua referensi di atas adalah institusi besar di kota besar. Tidak satu pun
punya hal yang kita punya:

> **Institut teknik di tengah sawah.**

Ketegangan antara presisi industri — bengkel, alat berat, kelas industri
United Tractors / Daihatsu / Yamaha / Samsung / Panasonic, gedung tujuh lantai
bersirip emas — dan tempatnya: persawahan Gondanglegi dengan pegunungan di
latar. Foto `kampus-aerial-samsung-tech.jpg` sudah memuat seluruh tesis itu
dalam satu bingkai.

Itu yang tidak bisa ditiru template, tidak bisa dihasilkan AI, dan tidak
dimiliki MIT maupun Thursina. **Seluruh art direction di bawah melayani tesis
ini.**

Tiga konsekuensi yang mengikat:

- **Register visual = dokumenter industri**, bukan brosur sekolah dan bukan
  fotografi korporat. Cahaya apa adanya, orang sedang bekerja, alat kotor.
- **Angka adalah bahasa kita.** 14 konsentrasi keahlian, 29 ruang praktik
  (16 + 13), 26 ekstrakurikuler, 23.000 m², 2 kampus, 7 lantai, sejak 1994.
  Institusi teknik menyatakan diri lewat inventaris, bukan lewat adjektiva.
- **Tidak ada ikon dekoratif.** Setiap tempat yang sekarang memakai ikon
  `lucide` di area konten diganti foto detail 1:1 atau angka mono.

---

## 2. Sistem

### 2.1 Tipografi — tiga suara

| Peran | Huruf | Dipakai untuk | Aturan |
|---|---|---|---|
| **DISPLAY** | **Newsreader** (variable, optical size) | h1–h3, pull quote, angka besar | Weight **400–500 saja**. Tidak pernah bold. |
| **TEXT** | **Plus Jakarta Sans** (tetap) | body, navigasi, form, tombol | 18px dasar |
| **LABEL** | **IBM Plex Mono** | eyebrow, dateline, caption foto, angka tabel, kode jurusan, nomor urut | uppercase, tracking 0,14em, 12px |

**Kenapa Newsreader menggantikan Instrument Serif.** Instrument Serif berkontras
sangat tinggi dan hanya punya satu weight — karakternya *majalah mode*, dan itu
berkelahi dengan fotografi bengkel yang kotor dan berbayang keras. Newsreader
punya sumbu optical-size (kuat di 56px, tetap terbaca di 22px), kontras lebih
rendah, dan karakter *surat kabar* — yang justru mendukung brief "satu cerita
editorial". Ini setara dengan Tiempos Headline di Oxford, dan gratis (OFL).

**Kenapa IBM Plex Mono adalah keputusan desain terpenting di dokumen ini.**
Ini terjemahan dari langkah DIN-nya ETH. Label monospace di bawah foto mesin
bubut terbaca sebagai **anotasi teknik**, bukan hiasan. Satu berkas font
(~15 KB woff2, subset latin, satu weight) memberi seluruh situs aksen "teknik"
tanpa satu pun ikon, blob, atau gradien. Ini yang membuat situs berkata
"teknik" tanpa menggambar roda gigi.

Plus Jakarta Sans dipertahankan: sudah terpasang, provenance-nya Indonesia
(dirancang untuk identitas kota Jakarta), dan menggantinya menambah berat build
untuk keuntungan marginal.

**Skala (desktop ≥1280px):**

| Token | Ukuran / leading | Weight | Tracking |
|---|---|---|---|
| display-xl (hero h1) | 56 / 1,05 | 400 | −0,01em |
| display-l (h2 section) | 40 / 1,12 | 400 | −0,005em |
| display-m (h3) | 26 / 1,25 | 400 | 0 |
| lead | 21 / 1,55 | 400 | 0 |
| body | 18 / 1,65 | 400 | 0 |
| small | 15 / 1,5 | 400 | 0 |
| label | 12 / 1,3 | 500 | 0,14em, uppercase |

Measure teks isi: **62–68ch (±680px)**. Bandingkan ETH 780px, MIT 630px.
Mobile: h1 turun ke 34px, body tetap 17px, label tetap 12px.

**Larangan tipografi:** tidak ada teks di atas 56px kecuali angka statistik
tunggal; tidak ada judul weight ≥600; tidak ada tracking negatif di bawah
−0,01em; tidak ada judul rata tengah kecuali di section SPMB.

### 2.2 Grid

**12 kolom, gutter 32px, max-width 1440px, margin halaman 64px (≥1280px) /
24px (mobile).** Persis spesifikasi Oxford.

Yang membuatnya terasa editorial bukan jumlah kolomnya, tapi **span yang
berbeda-beda dan offset**:

| Pola | Span | Dipakai di |
|---|---|---|
| Full bleed | 100vw, keluar grid | Hero, foto fasilitas, band industri, kontak |
| Asimetris berat-kiri | 7 / 5 | Kabar (lead + daftar) |
| Asimetris berat-kanan | 4 / 8 | Jurusan (heading sticky + daftar) |
| Offset | mulai kolom 3, span 7 | Artikel, halaman jurusan |
| Terpusat sempit | kolom 4–9 | SPMB |
| Interlock | 1–4 / 6–9 / 10–12 dengan offset vertikal | Lulusan |

**Aturan keras: konten tidak boleh selalu mulai di kolom 1.** Margin kiri yang
berubah-ubah adalah tanda tangan halaman editorial. Situs sekarang memulai
semua section di kolom 1 dengan container 1440px yang sama — itu sebabnya
terasa "menyatu".

### 2.3 Ritme vertikal

Empat kelas, dengan satu aturan yang tidak boleh dilanggar:

| Kelas | Padding atas/bawah | Kapan |
|---|---|---|
| `compact` | 64 / 64 | Section melanjutkan pikiran section sebelumnya |
| `normal` | 112 / 112 | Default |
| `air` | 176 / 176 | Sebelum perubahan topik yang tajam |
| `bleed` | 0 / 0 | Section foto full-bleed |

**Aturan: dua kelas yang sama tidak boleh berdampingan, dan `air` tidak boleh
dua kali berturut-turut.** Bug jurang kosong ±500px sprint lalu persis karena
dua `pad-air` beruntun. Situs sekarang punya lima section berturut-turut di
96/96 — itu sebabnya terasa datar.

### 2.4 Warna

Token tetap (`#234288` biru, `#FDD100` emas, `#152344` tinta). Yang berubah
adalah **cara pakai**:

- **Emas diturunkan dari isian tombol menjadi garis saja.** Tombol pil kuning
  di navbar adalah elemen paling "template" di halaman ini. Emas dipakai untuk:
  rule 2px di bawah judul hero, underline state aktif, dan kolom tahun di tabel
  prestasi. Tidak untuk latar tombol. Sirip emas The Titanium Building sudah
  membawa warna itu di setiap foto — itu cukup.
- **Latar halaman menjadi `paper` #FAF9F6** (putih hangat), bukan putih murni.
  Putih murni disimpan **khusus** untuk panel yang menumpang di atas foto
  (langkah EPFL). Ini sendirian menghapus kesan "default Tailwind".
- Band gelap tetap `#152344`, dipakai tepat **dua kali** di homepage: Industri
  dan Kontak. Lebih dari dua kali, band gelap kehilangan bobotnya.

### 2.5 Fotografi — foto adalah layout

| Rasio | Peran | Contoh |
|---|---|---|
| **2,4:1 panorama** | Konteks, arsitektur, alat berat, upacara | Hero, fasilitas, wisuda |
| **3:2 landscape** | Dokumenter: orang sedang mengerjakan sesuatu | Praktik, kegiatan, kabar |
| **4:5 portrait** | Manusia sebagai subjek | Alumni, guru, siswa |
| **1:1 detail** | Alat, tangan, komponen — pengganti ikon | Kartu jurusan, daftar fasilitas |

Aturan:

1. Minimal **dua foto full-bleed per halaman**.
2. **Foto dokumenter tidak boleh masuk kartu membulat berbayang.** Sudut siku,
   tanpa shadow, tanpa border.
3. **Caption wajib**: IBM Plex Mono 12px uppercase, di bawah foto, rata kiri
   dengan tepi kiri foto. Berisi subjek + tempat + tahun. Ini langkah paling
   murah yang membuat foto terbaca "terbit", bukan "stok".
4. **Scrim gelap dilarang.** Jika teks harus berada di atas foto, crop-nya yang
   dipilih supaya teks jatuh di langit, tembok, lantai, atau area blur.
5. Jangan pernah menaruh semua foto pada rasio yang sama dalam satu halaman.

### 2.6 Logo mitra — bukti, bukan hiasan

Data kita punya **dua jenis hubungan industri yang berbeda**, dan homepage saat
ini mencampurnya jadi satu grid logo. Itu keliru secara faktual sekaligus
secara komposisi:

| Jenis | Sumber | Sifat | Perlakuan visual |
|---|---|---|---|
| **Kelas Industri** (7) — United Tractors, Daihatsu, Yamaha, Samsung, Panasonic, Kelas Ikatan Dinas (PT HPI), Excellence Class (ILC) | `school-record.ts`, snapshot 2026-02-02 | Kemitraan **kurikulum**, terikat jurusan tertentu | **Baris logo** |
| **Catatan industri** (8) — Trakindo, Liftech, Indomarco, Jatim Autocomp, Behaestex, dst. | `industry.ts`, arsip berita 2016–2023 | Peristiwa rekrutmen/PKL, **historis** | **Tabel berkolom tahun** |

Ini sekaligus menyelesaikan kecurigaan bahwa Daihatsu dan Panasonic tidak
terverifikasi: keduanya sah — tercatat sebagai kelas industri, bukan sebagai
mitra rekrutmen.

Aturan render logo:

- Satu baris, disejajarkan pada **cap height optis** — bukan pada bounding box
  (menyamakan bounding box adalah kesalahan amatir yang membuat logo bundar
  terlihat kekecilan).
- Monokrom tinta `#0f1b33` di atas terang, atau `paper` di atas gelap. **100%
  opacity.** Tanpa filter grayscale, tanpa kartu, tanpa border, tanpa shadow,
  tanpa efek hover selain perubahan warna 120ms.
- **Mitra tanpa logo resmi ditulis sebagai wordmark tipografis** dalam baris
  yang sama, IBM Plex Mono uppercase pada tinggi optis yang sama. Ini lebih
  jujur *dan* terlihat lebih dirancang daripada memaksakan logo raster buruk.
- Setiap logo diberi caption mono di bawahnya: nama jurusan yang terikat
  ("TEKNIK ALAT BERAT"). Logo tanpa keterangan adalah dekorasi; logo dengan
  keterangan adalah bukti.

### 2.7 Video

Ada 7 video resmi di kanal sekolah. Aturan: **maksimal satu video di homepage.**

- Rekomendasi: `bE09enVXlHw` — "New Profile SMK Mutu Gondanglegi" (profil
  terbaru). Durasi belum dicek; jangan tulis durasi sebelum diverifikasi.
- **Bukan iframe langsung.** Iframe YouTube ±1 MB dan merusak anggaran performa
  (40% nilai lomba). Pakai *facade*: poster frame statis + tombol putar; iframe
  baru dimuat saat diklik.
- Letak: di kaki section **Fasilitas**, sebagai poster full-bleed dengan label
  mono `PROFIL SEKOLAH`. Bukan di hero.
- Enam video sisanya dipakai di halaman jurusan yang relevan saja (Keperawatan,
  Farmasi, Manajemen Perkantoran, Kuliner) — satu per halaman, dengan aturan
  facade yang sama.

### 2.8 Larangan mutlak

Tidak boleh muncul di mana pun: blob, mesh gradient, abstract wave, floating
shape, neon, glow, dekorasi futuristik, ornamen hasil AI, glassmorphism,
kartu membulat berbayang untuk foto dokumenter, badge "BARU", chip berisian,
tombol pil kuning, ikon dekoratif di area konten, scrim gelap di atas foto,
carousel otomatis, counter yang menghitung naik, parallax dekoratif.

Jika sebuah section terasa "kurang", jawabannya **selalu** salah satu dari:
foto yang lebih baik, ruang kosong yang lebih banyak, atau angka yang lebih
konkret. Tidak pernah elemen tambahan.

---

## 3. Homepage — satu cerita editorial

Tulang punggung naratifnya, supaya sepuluh section terbaca sebagai satu bacaan
dan bukan sepuluh topik:

> **Di sini, keterampilan dibuat.**
> Tempatnya → apa yang dipelajari → siapa yang menjamin → ke mana lulusannya
> pergi → sejauh apa mereka sampai → dengan apa mereka berlatih → siapa mereka
> di luar bengkel → bagaimana bergabung → apa yang terjadi minggu ini → di mana
> menemukannya.

Cek keragaman — tidak ada dua section berdampingan yang sekarakter:

| # | Section | Karakter | Latar | Ritme |
|---|---|---|---|---|
| 1 | Hero | foto full-bleed | foto | bleed |
| 2 | Jurusan | **tanpa foto sama sekali**, daftar bergaris | paper | compact |
| 3 | Industry Partners | strip logo di band gelap | ink | compact/normal |
| 4 | Graduate Outcomes | portrait 4:5 saling silang | paper | air |
| 5 | Achievements | **tabel** | paper | normal/bleed |
| 6 | Facilities | panorama full-bleed + dua daftar panjang | foto → paper | bleed/compact |
| 7 | Student Activities | mosaik rasio campur | mist | normal |
| 8 | SPMB | **hampir kosong**, terpusat | paper | air |
| 9 | News | broadsheet 7/5 | paper | normal |
| 10 | Contact | pelat gelap padat | ink | normal |

---

### Section 1 — HERO · "Dateline full-bleed"

- **Identitas visual.** Satu foto, seluruh layar. Tidak ada elemen lain.
- **Komposisi.** `campusAerial` full-bleed 100vw × 78vh. Blok teks berlabuh di
  kiri-bawah, mulai **kolom 2**, span 6 kolom. Urutan: label mono
  `GONDANGLEGI · KABUPATEN MALANG · SEJAK 1994` → judul Newsreader 56px w400,
  maksimal 3 baris, rata kiri ragged → rule emas 1px selebar 56px.
  **Tanpa tombol, tanpa badge, tanpa scroll indicator.**
- **Grid.** Keluar dari grid (full bleed); teksnya tetap tunduk pada 12 kolom.
- **Tipografi.** label 12px mono · h1 56/1,05 w400 · tidak ada teks lain.
- **Whitespace.** Fotonya *adalah* whitespace. Tidak ada yang lain di layar
  pertama selain navigasi.
- **Fotografi.** Panorama udara. Wajib: menara kembar Titanium di sepertiga
  kanan, sawah di sepertiga kiri.
- **Ritme.** `bleed`.
- **Focal point.** Menara kembar bersirip emas — kontras tertinggi dalam foto,
  jatuh di kanan-tengah.
- **Reading flow.** Mata mendarat di menara → bergerak kiri ke label →
  turun ke judul → keluar ke bawah. Diagonal, bukan Z.
- **Alasan.** Anatomi hero Penn dan Oxford (eyebrow → serif w400 → rule, tanpa
  CTA) diterapkan pada satu-satunya foto di arsip yang sudah memuat seluruh
  tesis sekolah. Foto ini dipilih bukan karena bagus, tapi karena **sisi kirinya
  sudah tenang** (sawah, detail rendah) — jadi teks putih terbaca **tanpa scrim**.
  Itu alasan teknis, bukan selera.
- **Catatan pembatas.** Sumber hanya 1280×724. Untuk full-bleed 1920px ini akan
  lunak. Masuk daftar foto prioritas 1.

### Section 2 — JURUSAN · "Indeks"

- **Identitas visual.** Satu-satunya section tanpa foto sama sekali.
- **Komposisi.** Kolom 1–4: judul `14 Konsentrasi Keahlian` + satu paragraf,
  posisi sticky. Kolom 5–12: **daftar bergaris** 14 baris. Tiap baris =
  angka mono `01`–`14` / nama jurusan Newsreader 26px / meta mono (bidang
  keahlian) rata kanan. Rule 1px antarbaris, selebar 8 kolom.
  Hover: rule menebal 2px emas, nama bergeser 8px ke kanan. Tanpa kartu,
  tanpa ikon, tanpa shadow.
- **Grid.** 4 / 8 asimetris.
- **Tipografi.** angka mono 12px · nama Newsreader 26px w400 · meta mono 12px.
- **Whitespace.** Rapat secara sengaja — hero baru saja memberi udara raksasa.
- **Fotografi.** Nol.
- **Ritme.** `compact` (64/64). Kontras rapat-setelah-lapang inilah maksudnya.
- **Focal point.** Kolom angka. Tumpukan vertikal 01…14 adalah grafis tersendiri
  dan menyatakan skala sekolah lebih baik daripada kalimat apa pun.
- **Reading flow.** Vertikal murni, dipandu kolom angka.
- **Alasan.** Ini pembeda terbesar dari "website sekolah". Semua sekolah menaruh
  jurusan dalam kartu berikon. Daftar bergaris berbunyi *katalog, register,
  institusi*. Sekaligus menyelesaikan masalah nyata: 14 kartu adalah tembok,
  14 baris adalah halaman. Dan karena section ini nol foto, foto pertama di
  section berikutnya mendarat jauh lebih keras.

### Section 3 — INDUSTRY PARTNERS · "Strip bukti"

- **Identitas visual.** Band gelap full-bleed `#152344`, satu baris logo.
- **Komposisi.** Label mono kiri-atas `KELAS INDUSTRI`. Satu baris horizontal
  logo, disejajarkan cap height, warna `paper`. Di bawah tiap logo, caption mono
  berisi jurusan yang terikat. Mitra tanpa logo resmi tampil sebagai wordmark
  mono di baris yang sama. Di bawahnya, dipisah rule 1px: label
  `CATATAN INDUSTRI 2016–2023` lalu tabel dua kolom (tahun mono / peristiwa),
  8 baris — historis, jelas dibedakan dari baris logo di atasnya.
- **Grid.** Baris logo keluar grid (rata penuh); tabel di kolom 3–10.
- **Tipografi.** label 12px mono · caption 11px mono · tabel: tahun mono 12px,
  peristiwa Jakarta Sans 15px.
- **Whitespace.** Padat. Bukti tidak butuh udara.
- **Fotografi.** Nol. Hanya logo.
- **Ritme.** `compact` atas (64) / `normal` bawah (112).
- **Focal point.** Baris logo — satu-satunya objek terang di atas gelap.
- **Reading flow.** Horizontal (logo) lalu vertikal (tabel tahun). Perubahan
  arah baca ini yang membedakan dua jenis klaim tanpa perlu subjudul panjang.
- **Alasan.** "Logo bukan dekorasi, logo menjadi bukti." Bukti disajikan di atas
  bidang gelap sebagaimana piagam atau plakat. Memisahkan kemitraan kurikulum
  (sekarang, terikat jurusan) dari catatan rekrutmen (historis, bertahun) adalah
  tuntutan kejujuran data — dan kebetulan menghasilkan komposisi yang lebih baik
  daripada satu grid logo tanpa konteks.

### Section 4 — GRADUATE OUTCOMES · "Dinding potret"

- **Identitas visual.** Potret manusia, 4:5, saling silang, tidak sejajar.
- **Komposisi.** Potret A di kolom 1–4 pada y=0; potret B di kolom 6–9 turun
  96px; potret C di kolom 10–12 naik 48px. Judul section duduk **di celah**
  kolom 5–7, rata tengah vertikal — teks mengunci di antara foto, bukan berdiri
  di atasnya. Caption mono di bawah tiap potret: nama, tahun lulus, tempat kerja.
- **Grid.** Interlock 1–4 / 6–9 / 10–12 dengan offset vertikal.
- **Tipografi.** h2 Newsreader 40px · caption mono 12px 3 baris.
- **Whitespace.** Longgar. Offset vertikal menciptakan udara diagonal.
- **Fotografi.** Potret 4:5, environmental — subjek di tempat kerjanya, bukan
  latar studio. Tatapan ke kamera untuk potret tengah saja.
- **Ritme.** `air` (176/176). Di sinilah cerita berbelok dari institusi ke manusia.
- **Focal point.** Mata potret tengah, ditempatkan dekat pusat optis viewport.
- **Reading flow.** Zig-zag A → judul → B → C. Offset vertikal memaksa mata
  turun, bukan menyapu mendatar — itu yang membunuh rasa "tiga kartu sebaris".
- **Alasan.** Oxford memakai crop portrait 0,80–0,84 secara menonjol. Orientasi
  potret membuat orang terbaca sebagai **subjek**, bukan sebagai item.
- **Catatan pembatas.** Tiga foto alumni yang ada semuanya landscape dan kecil
  (789×586, 568×486, 1024×554). **Section ini tidak bisa dieksekusi penuh
  sebelum ada potret 4:5 baru.** Prioritas 1 di daftar foto.

### Section 5 — ACHIEVEMENTS · "Rekaman"

- **Identitas visual.** Tabel. Benar-benar tabel bergaris.
- **Komposisi.** Kolom 2–11. Tiga kolom: TAHUN (mono, tabular numerals) /
  PRESTASI (Newsreader 22px) / TINGKAT (mono, rata kanan). Delapan baris,
  rule 1px. Di bawah tabel, satu panorama 2,4:1 full-bleed yang menyentuh
  section berikutnya, dengan caption mono.
- **Grid.** 12 kolom untuk tabel; foto keluar grid.
- **Tipografi.** tahun mono 14px · prestasi Newsreader 22px w400 · tingkat mono 12px.
- **Whitespace.** Sedang di tabel; nol di foto.
- **Fotografi.** Satu panorama saja (kandidat: `robotThailand` di-crop 2,4:1).
- **Ritme.** `normal` atas (112) / `bleed` bawah (0).
- **Focal point.** Kolom tahun. Deretan vertikal angka tahun terbaca sebagai
  *rekaman kesinambungan* — dan itulah klaim sebenarnya, bukan "kami juara".
- **Reading flow.** Kiri ke kanan per baris, dipandu kolom tahun; lalu jatuh ke
  foto full-bleed yang menutup section.
- **Alasan.** Sprint lalu ada bug di sini: kolom tahun `w-12` menabrak detail.
  Perbaikannya bukan melebarkan kolom, tapi mengakui bahwa **konten ini memang
  tabel** dan menatanya sebagai tabel. Institusi mendaftar prestasinya sebagai
  register; template menaruhnya dalam kartu berpiala.

### Section 6 — FACILITIES · "Inventaris full-bleed"

- **Identitas visual.** Foto sebagai seluruh section, lalu dua daftar panjang.
- **Komposisi.** Dua gerakan.
  **(a)** Panorama 2,4:1 full-bleed — `practiceTab` (alat berat, helm putih)
  natif 2,34:1, aset paling tepat di arsip. Overlay teks hanya label mono
  kiri-bawah: `KAMPUS I · GRAHA TEKNOLOGI · 4 LANTAI`.
  **(b)** Tepat di bawahnya, di atas `paper`: dua kolom 6/6 berisi inventaris
  nyata — 16 ruang Kampus I dan 13 ruang Kampus II — sebagai dua daftar mono
  bergaris dengan kepala kolom Newsreader. Tanpa ikon.
  Di kaki section: poster video profil (facade, bukan iframe).
- **Grid.** (a) keluar grid; (b) 6 / 6.
- **Tipografi.** label mono 12px · kepala kolom Newsreader 26px · isi daftar
  mono 13px, rule 1px antarbaris.
- **Whitespace.** Nol di (a), sedang di (b).
- **Fotografi.** Satu panorama. Idealnya dua — satu per kampus.
- **Ritme.** `bleed` → `compact`.
- **Focal point.** Siluet alat berat di (a); panjang total dua daftar di (b).
- **Reading flow.** Foto (mendatar, lambat) → dua kolom (vertikal, cepat).
- **Alasan.** **29 ruang praktik adalah angka mengesankan yang saat ini
  disembunyikan situs di balik kartu-kartu berulang.** Sebagai dua daftar
  panjang, ia menjadi pernyataan skala. Pasangan panorama + daftar adalah
  doktrin "foto adalah layout" dalam bentuk paling murni.

### Section 7 — STUDENT ACTIVITIES · "Contact sheet"

- **Identitas visual.** Mosaik rasio campur — satu-satunya section yang
  sengaja tidak rapi.
- **Komposisi.** Mosaik 12 kolom dengan span dan rasio berbeda: 1:1 di kolom
  1–3; 3:2 di kolom 4–8; 4:5 di kolom 9–12 melintasi dua baris; 2,4:1 di kolom
  1–8 baris kedua. Gutter 32px, sudut siku, tanpa shadow. Caption mono di bawah
  tiap ubin. **Judul section diletakkan di dalam slot ubin kosong**, bukan di atas
  mosaik.
- **Grid.** 12 kolom, span tidak beraturan.
- **Tipografi.** h2 Newsreader 40px di dalam slot · caption mono 11px.
- **Whitespace.** Ada satu slot yang sengaja dibiarkan kosong.
- **Fotografi.** Minimal 4 foto, empat rasio berbeda. 26 ekstrakurikuler
  dirender sebagai daftar mono tiga kolom di kaki section.
- **Ritme.** `normal` (112/112), latar `mist` supaya mosaik terbaca seperti
  ditempel di papan.
- **Focal point.** Ubin 4:5 — satu-satunya objek vertikal.
- **Reading flow.** Meloncat-loncat, disengaja.
- **Alasan.** Di sinilah ketidakteraturan **layak** — kehidupan siswa memang
  tidak teratur. Semua section lain berdisiplin, dan itulah yang membuat yang
  satu ini bisa longgar tanpa terlihat berantakan.
- **Catatan pembatas.** Butuh minimal 4 foto kegiatan. Saat ini praktis hanya
  ada `campusCeremony` dan `studentsCorridor`.

### Section 8 — SPMB · "Pintu"

- **Identitas visual.** Section paling sunyi di seluruh halaman.
- **Komposisi.** `paper` polos. Konten dikurung di kolom 4–9 (6 dari 12,
  terpusat). Label mono `PENERIMAAN PESERTA DIDIK BARU` → satu kalimat
  Newsreader 40px → satu baris body → **satu tautan teks bergaris bawah emas.**
  Bukan tombol.
- **Grid.** Kolom 4–9.
- **Tipografi.** label 12px mono · pernyataan Newsreader 40px w400 · body 18px ·
  tautan 18px dengan rule emas 1px.
- **Whitespace.** Maksimal. Ini satu-satunya section rata tengah, dan satu-satunya
  yang isinya sedikit.
- **Fotografi.** Nol.
- **Ritme.** `air` (176/176).
- **Focal point.** Tautan tunggal itu.
- **Reading flow.** Berhenti total, lalu satu titik keluar.
- **Alasan.** Anda melarang tombol besar — dan itu memang benar secara logika
  desain: di halaman yang tidak punya satu pun tombol lain, **satu tautan
  bergaris bawah di tengah 350px kekosongan justru lebih mengundang klik
  daripada pil kuning.** Kelangkaan yang menciptakan afordansi. Section ini juga
  berfungsi sebagai jeda napas sebelum halaman melanjutkan ke berita.

### Section 9 — NEWS · "Broadsheet"

- **Identitas visual.** Tata letak koran, asimetris.
- **Komposisi.** Berita utama di kolom 1–7: foto 3:2 + judul Newsreader 32px +
  dateline mono. Kolom 8–12: tiga item sekunder bertumpuk, **tanpa foto**,
  dipisah rule 1px, masing-masing dengan dateline mono.
- **Grid.** 7 / 5.
- **Tipografi.** dateline mono 12px · judul utama Newsreader 32px · judul
  sekunder Newsreader 20px · body 15px.
- **Whitespace.** Sedang; kolom kanan lebih rapat daripada kiri secara sengaja.
- **Fotografi.** Tepat satu — foto berita utama, 3:2.
- **Ritme.** `normal` (112/112).
- **Focal point.** Foto utama kiri-atas — titik masuk broadsheet klasik.
- **Reading flow.** Kiri-atas → turun → lompat ke kolom kanan → turun.
- **Alasan.** Oxford dan Penn sama-sama memakai pola *lead + list*. Ini
  satu-satunya tata letak berita yang membangun hierarki; tiga kartu sebaris
  menyatakan ketiganya sama penting, dan itu tidak pernah benar. Menghapus foto
  dari item sekunder adalah yang mencegahnya terlihat seperti blog.

### Section 10 — CONTACT · "Kolofon"

- **Identitas visual.** Pelat institusional gelap, padat, faktual. Bukan form.
- **Komposisi.** Full-bleed `#152344`. Kolom 1–5: **dua alamat kampus
  berdampingan** sebagai dua blok mono — nama gedung, jumlah lantai, luas
  (13.000 m² / 10.000 m²), alamat. Kolom 7–9: kanal kontak. Kolom 10–12: peta
  statis atau koordinat. Satu baris Newsreader di puncak. Mengalir langsung ke
  footer tanpa jarak — kontak dan footer terbaca sebagai satu pelat.
- **Grid.** 5 / 2 / 3 / 3.
- **Tipografi.** Hampir seluruhnya mono 13px. Satu baris Newsreader 32px.
- **Whitespace.** Rapat.
- **Fotografi.** Nol. Peta adalah figur, bukan foto.
- **Ritme.** `normal` (112/112), tanpa jarak ke footer.
- **Focal point.** Dua alamat berdampingan — fakta bahwa ada **dua kampus**
  adalah informasi yang tidak diketahui kebanyakan pengunjung, dan menaruhnya
  berdampingan menyatakannya tanpa satu kata pun.
- **Reading flow.** Kiri ke kanan, lalu berhenti.
- **Alasan.** Cerita institusi berakhir di tempat yang seharusnya: alamatnya.
  Penn menutup dengan band navy; ETH menutup dengan teks padat.

---

## 4. Art direction halaman lain

### `/jurusan/[slug]` — "Lembar spesimen" (14 halaman, prioritas tertinggi)

Halaman yang paling sering dibuka calon siswa, dan 14 halaman memakai satu
template — perbaikan di satu berkas berdampak ke semuanya.

- **Identitas.** Tiap jurusan didokumentasikan seperti literatur teknik.
- **Komposisi.** **Tanpa foto hero.** Urutan sengaja dibalik dari kebiasaan:
  breadcrumb mono → nama jurusan Newsreader 56px di kolom 1–8 → **blok
  spesifikasi** (tabel mono: Bidang / Program / Lama pendidikan / Akreditasi /
  Kelas industri / Ruang praktik) → **baru** panorama 2,4:1 full-bleed praktik
  jurusan itu → isi di kolom 3–9 (offset, measure 680px) → daftar fasilitas
  jurusan → jurusan lain sebagai daftar bergaris.
- **Grid.** Konten mulai di **kolom 3**, bukan kolom 1. Margin kiri kosong
  adalah tanda tangan halaman ini.
- **Focal point.** Blok spesifikasi.
- **Alasan.** Menaruh fakta **sebelum** foto adalah inversi yang membuatnya
  terbaca teknis, bukan promosi. Dan itu memang yang dibutuhkan calon siswa.
- **Pembatas.** Butuh 14 foto praktik, satu per jurusan. Saat ini ada ±4.
  **Ini kesenjangan konten terbesar di seluruh situs.**

### `/jurusan` (indeks)

Perluasan penuh dari Section 2. Bahasa daftar bergaris yang sama, dikelompokkan
per bidang keahlian dengan kepala grup mono. Tiap baris mendapat thumbnail 1:1
48px di kiri — **satu-satunya tempat thumbnail diizinkan**, karena di sini ia
membantu pemindaian 14 item.

### `/news/[slug]` — "Artikel"

Satu kolom, measure 680px, offset kolom 3–9. Dateline mono di atas judul.
Judul Newsreader 44px. **Foto tidak di atas judul** — foto muncul setelah
standfirst (urutan broadsheet). Body 18/1,65. Pull quote Newsreader 28px italic
melintang 12 kolom dengan rule di atas dan bawah. Halaman ini yang paling
telanjang memperlihatkan sistem tipografi — harus sempurna.

### `/gallery` — "Arsip"

Baris terjustifikasi dengan rasio berubah-ubah (contact sheet), bukan grid
seragam. Dikelompokkan per tahun, dengan angka tahun mono besar sebagai rule
pemisah. Caption mono berisi tanggal + tempat. Lightbox (jika ada): hitam
penuh, caption kiri-bawah mono, tanpa chrome lain.

### `/contact` — "Pelat"

Split 5 / 7. Kiri: dua alamat, koordinat, jam layanan — semua mono, bergaris.
Kanan: form dengan **input tanpa kotak** — hanya underline 1px, label mono
uppercase di atasnya. Satu keputusan itu menghapus seluruh kesan "form SaaS".

### `/admissions` (SPMB) — "Prosedur"

Langkah bernomor sebagai **tulang punggung vertikal**: angka mono `01`–`0N` di
margin kiri, mengalir sepanjang tinggi halaman, konten di kanannya. Persyaratan
sebagai tabel checklist. Biaya sebagai tabel sungguhan dengan angka rata kanan
memakai tabular numerals mono. Tanpa kartu, tanpa akordeon kecuali konten
benar-benar melebihi satu layar.

### `/about` — "Rekaman"

Timeline: tahun mendatar (mono, besar), konten menurun. Visi dan misi
diperlakukan sebagai **kutipan**, bukan daftar berpoin: satu pernyataan
tipografis Newsreader 40px melintang kolom 2–10 di atas `paper`, dengan udara
sangat besar. Sejarah pendirian (1994, SK Mendiknas) sebagai blok mono.

### `/facilities`, `/achievements`, `/student-life`, `/scholarships`, `/events`, `/faq`

Mewarisi sistem: label mono, daftar bergaris menggantikan kartu, grid ber-offset,
minimal satu foto full-bleed per halaman, tabel untuk apa pun yang berupa angka.
Tidak perlu art direction terpisah — jika sebuah halaman terasa butuh perlakuan
khusus, itu tanda kontennya belum cukup, bukan desainnya kurang.

### Navigasi & header

- Header di atas `paper`, **bukan band gelap**, bukan pula transparan di atas
  hero (menutupi foto). Logo kiri, nav teks polos satu baris, pencarian ikon.
- **Hapus pil kuning "Pendaftaran"** dari navbar. Diganti tautan teks dengan
  rule emas 1px — konsisten dengan Section 8.
- **Hapus announcement bar dengan badge "BARU".** Jika ada pengumuman mendesak,
  tempatnya satu baris mono di bawah header, tanpa isian warna, tanpa badge.
- Mega menu: kolom teks bergaris, tanpa ikon, tanpa deskripsi dua baris per item.

---

## 5. Aset yang dibutuhkan

Semua di bawah ini **belum ada**. Tidak satu pun boleh dikarang, dibuat AI, atau
diambil dari sumber tak jelas.

### 5.1 Logo

**Wajib — mitra Kelas Industri (dipakai di Section 3, prioritas 1):**

| Mitra | Status | Yang dibutuhkan |
|---|---|---|
| United Tractors | ada (PNG hasil cutout) | SVG resmi, kalau bisa |
| Daihatsu | ada (SVG Wikimedia) | — |
| Yamaha | ada (SVG Wikimedia) | — |
| Samsung | ada, **versi pra-2015** | logo Samsung terkini |
| Panasonic | ada (SVG Wikimedia) | — |
| **PT Hartono Plantation Indonesia (HPI)** | **tidak ada** | logo resmi vektor — kalau tidak ada, tampil sebagai wordmark mono |
| **Excellence Class (ILC)** | **tidak ada** | konfirmasi nama lengkap lembaga + logo |

**Opsional — mitra rekrutmen historis** (Section 3 tabel bawah; ditulis sebagai
teks, jadi logo tidak wajib): Trakindo Utama, Liftech Jakarta, Indomarco
Prismatama, Jatim Autocomp Indonesia, Behaestex.

**Logo sekolah sendiri — prioritas 1.** Saat ini `public/logo.png` berukuran
89 KB dan dirender 48×48. Butuh **SVG vektor asli** dari humas/desainer sekolah,
plus dua penguncian (lockup): horizontal dan bertumpuk. Ini utang teknis
sekaligus masalah kualitas visual.

### 5.2 Foto — daftar lengkap

Format: **[rasio] Subjek — dipakai di — alasan.**
Prioritas 1 = memblokir eksekusi art direction ini. 2 = sangat meningkatkan
kualitas. 3 = kelengkapan arsip.

**A. Kampus & arsitektur**

| # | P | Rasio | Subjek | Dipakai | Alasan |
|---|---|---|---|---|---|
| A1 | **1** | 2,4:1 | **Drone Kampus II (Titanium) ≥3000px**, golden hour | Hero | Yang ada hanya 1280px — lunak untuk full-bleed 1920px |
| A2 | **1** | 2,4:1 | **Drone Kampus I (Graha Teknologi)** | Fasilitas, halaman jurusan | Kampus I **nol foto**. Seluruh sisi praktik sekolah tak terdokumentasi |
| A3 | 2 | 4:5 | Titanium Building, mendongak ke sirip emas | About, fasilitas | Sirip emas = tanda tangan arsitektur terkuat, belum pernah diisolasi |
| A4 | 2 | 3:2 | Fasad Graha Teknologi dari muka | Fasilitas | — |
| A5 | **1** | 3:2 | **Gedung Samsung Tech Institute, papan nama terbaca** | Section 3, jurusan TKJT | Bukti visual kemitraan Samsung; sekarang hanya titik kecil di satu foto udara |
| A6 | 2 | 3:2 | Gerbang masuk + papan nama sekolah | About, kontak | Setiap situs institusi butuh bingkai "kedatangan" |
| A7 | **1** | 2,4:1 | **Gedung boarding school** (15.000 m², 300 m dari kampus) | Student life, about | Boarding sejak 2018 adalah pembeda besar — **nol foto** |
| A8 | **1** | 3:2 | **Masjid / ruang ibadah** | About, student life | "Religius" adalah kata pertama motto sekolah dan tidak ada gambarnya |
| A9 | 2 | 2,4:1 | Aula, terisi penuh | Prestasi, acara | Yang ada 1024×768 dan terikat satu acara |
| A10 | 2 | 3:2 | Perpustakaan | Fasilitas | — |
| A11 | 3 | 3:2 | Asrama: kamar, ruang belajar, dapur | Student life | — |
| A12 | 3 | 2,4:1 | Lapangan olahraga | Student life | 9 ekskul olahraga, nol foto |

**B. Bengkel & laboratorium — satu set per jurusan (14 jurusan)**

Tiap jurusan butuh **tiga bingkai**: `(a)` 2,4:1 ruang secara keseluruhan,
`(b)` 3:2 siswa sedang bekerja, `(c)` 1:1 detail alat.
= **42 foto.** Ini blok terbesar dan yang paling menentukan.

| # | P | Jurusan | Status sekarang |
|---|---|---|---|
| B1 | **1** | Teknik Instalasi Tenaga Listrik | nol — *kelas industri Panasonic* |
| B2 | 2 | Teknik Kendaraan Ringan | ada 2 foto (1024px) — cukup sementara |
| B3 | **1** | Mekatronika | nol — jurusan terbaru |
| B4 | **1** | Teknik Ototronik | nol — *kelas industri Daihatsu* |
| B5 | **1** | Farmasi Klinis dan Komunitas | nol (hanya video) |
| B6 | **1** | Manajemen Perkantoran | nol (hanya video) |
| B7 | **1** | Perhotelan | nol |
| B8 | **1** | Teknik Komputer Jaringan & Telekomunikasi | nol — *kelas industri Samsung* |
| B9 | **1** | Teknik Sepeda Motor | nol — *kelas industri Yamaha* |
| B10 | 2 | Teknik Alat Berat | ada 1 (1024×438) — *kelas industri United Tractors* |
| B11 | **1** | Asisten Keperawatan | nol (hanya video) |
| B12 | **1** | Desain Komunikasi Visual | nol |
| B13 | **1** | Layanan Perbankan | nol |
| B14 | **1** | Kuliner | nol (hanya video Love Cafe) |

**C. Ruang kelas industri — 5 ruang berlabel mitra** — Prioritas **1**

`[3:2]` Ruang UT School · Ruang Daihatsu · Ruang Yamaha · Ruang Samsung ·
Ruang Panasonic — dengan branding mitra terlihat di dalam ruangan.
**Alasan: kelas industri adalah klaim terkuat yang dimiliki sekolah, dan ia
sama sekali tidak terdokumentasi secara visual.** Lima foto ini bernilai lebih
tinggi daripada lima puluh foto lain.

**D. Manusia**

| # | P | Rasio | Subjek | Jumlah | Alasan |
|---|---|---|---|---|---|
| D1 | **1** | 4:5 | **Potret alumni, environmental (di tempat kerjanya)** | 6 | Section 4 tidak bisa jalan tanpa ini. Yang ada landscape & kecil |
| D2 | **1** | 4:5 | Kepala sekolah, environmental — **bukan latar studio** | 1 | Halaman Sambutan masih tertahan karena ini |
| D3 | **1** | 4:5 | Wakil kepala & struktur organisasi | 4–6 | Halaman Struktur Organisasi tertahan |
| D4 | 2 | 4:5 | Guru produktif di bengkelnya masing-masing | 8–10 | Halaman Guru & Tendik tertahan |
| D5 | 2 | 4:5 | Tenaga kependidikan | 3–4 | idem |
| D6 | **1** | 4:5 | **Satu potret siswa ber-APD, menatap kamera** | 1 | "Wajah sekolah". Semua institusi papan atas punya satu; kita nol |
| D7 | 2 | 3:2 | Siswa di dalam kelas, suasana belajar | 4 | — |
| D8 | 3 | 3:2 | Siswa di koridor/antar gedung | 2 | ada 1 (1024px) |

**E. Kegiatan & organisasi**

| # | P | Rasio | Subjek | Alasan |
|---|---|---|---|---|
| E1 | **1** | 2,4:1 | **Wisuda / pelepasan** | Momen puncak sekolah — nol foto |
| E2 | **1** | 3:2 | **PKL: pelepasan + siswa di tempat industri** (3 foto) | Halaman PKL tertahan sepenuhnya karena ini |
| E3 | **1** | 3:2 | **BKK: job fair / hari rekrutmen di sekolah** | Halaman BKK tertahan |
| E4 | **1** | 3:2 | **Hari pendaftaran SPMB** | Section 8 & halaman admissions |
| E5 | 2 | 3:2 | Hizbul Wathan | 26 ekskul, nol foto |
| E6 | 2 | 3:2 | Tapak Suci / bela diri, momen aksi | idem |
| E7 | 2 | 4:5 | Tahfidz / tilawah Qur'an | idem |
| E8 | 2 | 3:2 | Olahraga: basket, voli, panahan, woodball (3–4 foto) | idem |
| E9 | 2 | 3:2 | Seni & media: band, teater, desain | idem |
| E10 | 2 | 3:2 | IPM / organisasi siswa | idem |
| E11 | 3 | 2,4:1 | Upacara bendera | ada 1 (1024×684) |

**F. Prestasi**

| # | P | Rasio | Subjek | Alasan |
|---|---|---|---|---|
| F1 | 2 | 2,4:1 | Lemari/dinding piala secara keseluruhan | Section 5 butuh satu panorama penutup |
| F2 | 2 | 3:2 | Foto ulang momen medali resolusi tinggi | Semua yang ada ≤1024px |
| F3 | 3 | 1:1 | Detail medali & piagam | Pengganti ikon |

**G. Detail 1:1 — pengganti seluruh ikon di area konten** — Prioritas **2**

Tangan memegang jangka sorong · percikan las · komponen mesin tertata ·
panel kabel · sasis robot · alat gelas farmasi · penataan meja hotel ·
plating kuliner · stetoskop · layar workstation desain · meja layanan
perbankan · kunci pas tertata.

**Alasan: dua belas foto persegi ini akan membuat setiap section, daftar, dan
baris di situs punya gambar sungguhan alih-alih ikon `lucide` — dan itu satu
langkah yang paling banyak menghapus kesan "template".**

**Ringkasan jumlah:** ±12 (kampus) + 42 (bengkel) + 5 (kelas industri) + ~28
(manusia) + ~15 (kegiatan) + 3 (prestasi) + 12 (detail) ≈ **117 foto**.
Jika harus memilih **satu hari pemotretan saja**, urutannya: **C (5 ruang kelas
industri) → D1 (6 potret alumni) → A2 (drone Kampus I) → B (bengkel jurusan
tanpa foto) → A1 (drone Kampus II resolusi tinggi).**

### 5.3 Aset non-foto

Semuanya **informasi**, bukan ornamen. Tidak ada satu pun tekstur dekoratif di
daftar ini — sesuai larangan.

| # | Aset | Untuk | Alasan |
|---|---|---|---|
| N1 | **Logo sekolah SVG vektor asli** + lockup horizontal & bertumpuk | navbar, footer, JSON-LD, favicon | PNG 89 KB di 48px adalah utang teknis sekaligus masalah kualitas |
| N2 | **Denah tapak (site plan) kedua kampus** — gambar garis | About, fasilitas | Aset institusional sah yang menggantikan setiap pola dekoratif. Sekaligus menjelaskan "dua kampus, 23.000 m²" |
| N3 | **Skema lantai The Titanium Building** (7 lantai, isi tiap lantai) | Fasilitas | Mengubah halaman fasilitas dari daftar menjadi dokumen |
| N4 | **Peta lokasi statis** (SVG/raster self-hosted, bukan JS pihak ketiga) | Kontak | Peta interaktif merusak anggaran performa |
| N5 | Data bagan organisasi (nama + jabatan) | /about/leadership | Halaman ini tertahan karena datanya, bukan desainnya |
| N6 | Pindaian sertifikat akreditasi BAN-S/M (A) | About | Bukti, bukan hiasan |
| N7 | Konfirmasi: video profil mana yang berlaku, beserta durasinya | Section 6 | Jangan tulis durasi sebelum dicek |
| N8 | Konfirmasi alamat kedua kampus | Kontak | `campusAddressNeedsConfirmation: true` di `school-record.ts` |
| N9 | Font: **Newsreader** + **IBM Plex Mono** | seluruh situs | Keduanya OFL, gratis, tanpa lisensi berbayar |

---

## 6. Urutan implementasi

Dikerjakan hanya setelah art direction ini disetujui.

1. **Fondasi sistem** — token font (Newsreader, IBM Plex Mono), skala tipografi,
   grid 12/32, empat kelas ritme, `paper` sebagai latar dasar, emas turun ke
   garis. Satu berkas `globals.css` + `layout.tsx`. Belum menyentuh section.
2. **Bersih-bersih penghalang** — hapus pil kuning navbar, announcement bar
   berbadge, dan setiap ikon dekoratif di area konten. Ini yang paling cepat
   terlihat hasilnya.
3. **Homepage Section 1, 2, 3** — hero, indeks jurusan, strip bukti. Tiga ini
   menentukan apakah tesisnya bekerja. **Berhenti dan verifikasi lewat
   screenshot nyata sebelum lanjut.**
4. **Section 5, 8, 9, 10** — tabel prestasi, SPMB, broadsheet, kolofon. Semuanya
   berbasis teks; bisa selesai penuh dengan aset yang ada sekarang.
5. **Section 4, 6, 7** — bergantung pada foto baru. Kerjakan versi *degraded*
   yang jujur (rasio yang tersedia, tanpa memaksa crop) dan tandai di kode
   bagian mana yang menunggu foto.
6. **`/jurusan/[slug]`** — satu template, 14 halaman. Dampak terbesar per baris kode.
7. **Sisa halaman** sesuai §4.

**Definition of done tetap mengikuti `CLAUDE.md` §5.** Tambahan untuk sprint ini:
setiap section yang selesai diverifikasi lewat screenshot browser sungguhan,
bukan dengan membaca kode; dan tidak ada klaim faktual baru yang masuk tanpa
sumber di `lib/data/`.

---

## 7. Yang sengaja tidak dilakukan

- **Tidak mengubah IA, urutan navigasi, atau copy.** Content freeze tetap berlaku.
  MAVEC 2026 dan data hasil crawl lain tetap ditahan.
- **Tidak menambah dependency.** Newsreader dan IBM Plex Mono lewat `next/font`,
  bukan paket baru. Mosaik, tabel, dan daftar bergaris seluruhnya CSS.
- **Tidak memakai foto atau logo dari sumber yang tidak bisa diverifikasi.**
  Kekurangan aset dicatat di §5, tidak ditambal.
- **Tidak membuat ilustrasi, pola, atau ornamen apa pun** untuk menutupi
  kekurangan foto. Jika sebuah section kekurangan gambar, ia tampil sebagai teks
  yang dirancang baik — dan menurut riset di §0, itu justru cara institusi
  sungguhan menampilkan diri.
