> **DISUPERSEDE UNTUK BERANDA (30 Jul 2026).** Sejak sprint redesign beranda,
> halaman **beranda (`/`)** sudah tidak memakai sistem di berkas ini —
> beranda sekarang navy/gold dengan tombol berisian, kartu membulat, dan
> gambar hero berlapis gradien, dibangun dari `_design_import/Home.dc.html`
> (+ `Home Masthead.dc.html`). Ini keputusan desain yang disengaja dari
> klien, bukan penyimpangan diam-diam: emas TIDAK lagi "hanya garis", kartu
> berbayang & bersudut membulat DIPAKAI, tombol berisian DIPAKAI — semua hal
> yang §3–§6 di bawah melarang keras. Header/navbar dan footer situs (chrome
> bersama semua halaman) ikut dibangun ulang mengikuti arah baru ini.
>
> Sistem editorial di bawah (§1–§11) MASIH BERLAKU untuk empat halaman yang
> belum digarap ulang: **Tentang, Program, Layanan, SPMB**, dan seluruh
> halaman lain di luar beranda — jangan jadikan berkas ini basi untuk
> halaman-halaman itu. Begitu masing-masing halaman itu digarap ulang
> mengikuti arah baru, perbarui catatan ini lagi.
>
> Rincian keputusan & alasan tiap penyesuaian data-vs-desain ada di riwayat
> commit sprint redesign beranda (cari pesan commit yang menyebut
> "Home.dc.html").

# design.md — Brief Desain untuk Google Stitch
### SMK Muhammadiyah 7 Gondanglegi (SMK Mutu) · Gondanglegi, Kabupaten Malang

Berkas ini adalah **brief siap-tempel** untuk Google Stitch (`stitch.withgoogle.com`).
Ia tidak membuka ulang keputusan desain: seluruh sistem di §3–§5 adalah sistem yang
sudah **LOCK** di `docs/ART_DIRECTION.md` dan sudah diimplementasikan di kode.
Tugas Stitch di sini adalah **memperluas** sistem itu ke layar-layar yang belum
digarap, bukan menciptakan bahasa visual baru.

Urutan pakai: baca §0 → tempel §6 (negative prompt) sekali di awal sesi Stitch →
tempel §3 (design system) → lalu tempel prompt layar dari §5 satu per satu.

---

## 0. Cara memakai berkas ini dengan Stitch

| Langkah | Yang dilakukan | Bagian |
|---|---|---|
| 1 | Buka Stitch, pilih mode **Web**. | — |
| 2 | Tempel **System Primer** (§3.9) sebagai pesan pertama. Ini mengunci token. | §3.9 |
| 3 | Tempel **Global Negative Prompt** (§6). Ulangi kalimat kuncinya di setiap prompt layar. | §6 |
| 4 | Tempel prompt satu layar dari §5. Tunggu hasil. Jangan menumpuk dua layar dalam satu prompt. | §5 |
| 5 | Iterasi dengan kalimat pendek dan spesifik ("make the year column monospace and gold-brown, right-align the scope column"). | — |
| 6 | Ekspor → Figma / kode. Petakan balik ke token Tailwind kita pakai tabel §7. | §7 |

**Bahasa prompt: Inggris.** Stitch merespons instruksi Inggris lebih akurat.
Tapi **seluruh teks UI wajib Indonesia** dan dikutip verbatim dari §8 — Stitch
tidak boleh mengarang copy berbahasa Indonesia sendiri.

**Batas yang harus dipahami sejak awal:** Stitch menghasilkan komposisi dan tata
letak, bukan fotografi. Setiap layar di §5 mengandalkan foto dokumenter nyata.
Untuk slot foto, minta Stitch memakai **kotak abu-abu polos berlabel** (lihat
§4.9), bukan gambar hasil generate. Foto asli dipasang belakangan lewat kode.

---

## 1. Riset: seperti apa kategori "website SMK" sebenarnya

Diperiksa langsung pada 29 Juli 2026, bukan dari artikel listicle.

| Situs | Struktur beranda | Pola visual dominan |
|---|---|---|
| **SMKN 1 Cimahi** (`smkn1-cmi.sch.id`) | Header sosmed → logo → menu → "Berita Terbaru" → kartu artikel berthumbnail → tab Latest/Popular/Trending → paginasi → **sidebar** (search, feed Instagram, kalender, daftar kategori) → footer | Kartu berthumbnail 150×150, **badge kategori** ("Berita Sekolah", "Prestasi Siswa"), widget kalender |
| **SMKN 56 Jakarta** (`smkn56jakarta.sch.id`) | Nav bertingkat → banner hero → pernyataan visi → **sambutan kepala sekolah + foto** → carousel 5 berita → 9 kartu program keahlian | Kartu untuk semua hal; tiap jurusan satu kartu bergambar |
| **SMKN 1 Jakarta** (`smkn1jakarta.sch.id`) | Header → berita terbaru → berita per jurusan (TKJ, TGB, TITL, TP, TKR, TKBB) → OSIS & ekskul → footer | Kartu berthumbnail 510×369 dan 320×224, tanpa hero sama sekali |
| **SMK Telkom Malang** (`smktelkom-mlg.sch.id`) | **Tidak bisa diukur** — server balas HTTP 502 pada dua percobaan | — |

### Enam pola yang berulang di ketiganya

1. **Beranda = umpan berita.** Struktur WordPress bocor ke permukaan: yang
   pertama dilihat pengunjung adalah daftar artikel, bukan identitas sekolah.
2. **Semua adalah kartu.** Berita kartu, jurusan kartu, prestasi kartu. Tidak ada
   hierarki — semuanya berbobot sama, jadi tidak ada yang penting.
3. **Badge kategori sebagai satu-satunya alat warna.** Warna dipakai untuk
   melabeli, bukan untuk menstruktur.
4. **Sidebar warisan blog.** Kalender, feed Instagram, daftar kategori, "artikel
   populer" — perabot blog yang tidak menjawab pertanyaan calon siswa.
5. **Thumbnail resolusi rendah** (150×150 sampai 510×369). Fotografi diperlakukan
   sebagai pelengkap teks, bukan sebagai isi.
6. **Sambutan kepala sekolah berparagraf panjang di posisi tinggi** — konvensi
   protokoler yang mendorong informasi berguna turun ke bawah lipatan.

### Kesimpulan yang bisa dipakai

Kategori ini **tidak punya juara desain yang perlu dikejar**. Yang disebut
"website SMK terbaik" di artikel-artikel populer sebenarnya berarti *rapi dan
cepat*, bukan *dirancang*. Artinya standar pembanding kita bukan sesama SMK,
melainkan institusi teknik kelas dunia — riset terukurnya sudah ada di
`docs/ART_DIRECTION.md` §0 (ETH Zürich, EPFL, MIT, Oxford, Penn, ITS, Thursina).

**Cara menang bukan dengan lebih banyak efek, tapi dengan melakukan enam hal di
atas secara terbalik.** Itu yang sudah dikunci di §2.

---

## 2. Posisi desain SMK Mutu — sudah final

> **Tesis: "Institut teknik di tengah sawah."**

Ketegangan antara presisi industri — bengkel, alat berat, kelas industri
United Tractors / Daihatsu / Yamaha / Samsung / Panasonic, gedung tujuh lantai
bersirip emas — dan tempatnya: persawahan Gondanglegi berlatar pegunungan.

| Pola kategori SMK | Yang kita lakukan |
|---|---|
| Beranda = umpan berita | Beranda = **satu cerita editorial** 10 babak; berita ada di babak ke-9 |
| Semua kartu | **Daftar bergaris dan tabel**; kartu hampir tidak dipakai |
| Badge kategori warna-warni | **Nol badge.** Emas hanya jadi garis, tidak pernah isian |
| Sidebar blog | **Nol sidebar.** Satu kolom baca, grid 12 kolom ber-offset |
| Thumbnail kecil | **Foto full-bleed**, minimal dua per halaman, dengan caption monospace |
| Sambutan kepala sekolah di atas | Beranda dibuka **foto udara kampus**; sambutan pindah ke /about |

Tiga konsekuensi yang mengikat setiap layar:

- **Register visual = dokumenter industri.** Cahaya apa adanya, orang sedang
  bekerja, alat kotor. Bukan fotografi korporat, bukan stok.
- **Angka adalah bahasa kita.** 14 konsentrasi keahlian · 29 ruang praktik
  (16 + 13) · 26 ekstrakurikuler · 23.000 m² · 2 kampus · 7 lantai · sejak 1994.
- **Nol ikon dekoratif.** Tempat yang biasanya diisi ikon diisi angka monospace
  atau foto detail persegi.

---

## 3. Design system — nilai persis, jangan diubah

### 3.1 Warna

| Token | Hex | Peran |
|---|---|---|
| `paper` | `#FAF9F6` | **Latar dasar halaman.** Putih hangat, bukan putih murni |
| `white` | `#FFFFFF` | **Hanya** untuk panel yang menumpang di atas foto |
| `ink` | `#0F1B33` | Teks utama |
| `slate-blue` | `#46557A` | Teks sekunder, caption, meta |
| `mist` | `#F5F7FB` | Latar selang-seling (dipakai 1× per halaman) |
| `line` | `#E4E9F2` | Garis pemisah 1px |
| `primary-950` | `#152344` | **Band gelap.** Maksimal 2× per halaman |
| `primary-800` | `#234288` | Warna merek; state hover tautan |
| `gold-700` | `#9B660C` | **Garis bawah tautan di latar terang**, angka tahun |
| `gold-500` | `#E6B31B` | Aksen di latar gelap |
| `gold-400` | `#FDD100` | Garis di latar gelap |
| `gold-300` | `#FFDF45` | Label & angka di band gelap |

**Aturan warna yang tidak bisa ditawar:**

- Emas **tidak pernah** jadi latar tombol. Emas adalah garis: rule 1–2px,
  underline, kolom tahun. Sirip emas The Titanium Building sudah membawa warna
  itu di setiap foto — itu sudah cukup.
- Di latar terang pakai `gold-700`, **bukan** `gold-500`. Terukur: gold-500 di
  atas paper hanya **1,84:1** — gagal; gold-700 **4,64:1** — lulus.
- Di band gelap, teks putih transparan minimal **`white/55`**. `white/45` =
  4,24:1 dan `white/40` = 3,66:1, dua-duanya gagal AA.
- Nol gradien. Nol scrim di atas foto. Nol glassmorphism.

### 3.2 Tipografi — tiga suara

| Peran | Huruf | Dipakai untuk | Aturan |
|---|---|---|---|
| **DISPLAY** | **Newsreader** (Google Fonts, variable) | h1–h3, pull quote | Weight **400–500 saja**. Tidak pernah bold |
| **TEXT** | **Plus Jakarta Sans** | body, nav, form | 400/500/600 |
| **LABEL** | **IBM Plex Mono** weight 500 | eyebrow, dateline, caption foto, angka tabel, nomor urut, kode jurusan, inventaris ruang | uppercase, tracking `0.14em` |

IBM Plex Mono adalah keputusan terpenting di sistem ini. Label monospace di bawah
foto mesin terbaca sebagai **anotasi teknik**, bukan hiasan — itu yang membuat
situs berkata "teknik" tanpa menggambar satu pun roda gigi.

### 3.3 Skala tipe (px)

| Token | Mobile | ≥768 | ≥1280 | Weight | Tracking | Huruf |
|---|---|---|---|---|---|---|
| `heading-display` (h1 beranda) | 34 | 48 | **56** | 400 | −0.01em | Newsreader |
| `heading-1` (h2 section) | 28 | 40 | 40 | 400 | −0.005em | Newsreader |
| `heading-2` | 24 | 32 | 32 | 400 | −0.003em | Newsreader |
| `heading-3` (judul baris/kartu) | 20 | 26 | 26 | 400 | 0 | Newsreader |
| `body-lg` (lead) | 18 | 21 | 21 | 400 | 0 | Jakarta |
| `body` | 17 | 18 | 18 | 400 | 0 | Jakarta |
| `body-sm` | 15 | 15 | 15 | 400 | 0 | Jakarta |
| `eyebrow` / label | 12 | 12 | 12 | 500 | **0.14em** | Plex Mono |
| `photo-caption` | 11 | 11 | 11 | 500 | 0.08em | Plex Mono |

Line-height: display 1.05 · h1 1.12 · h2 1.15 · h3 1.25 · lead 1.55 · body 1.65.

**h1 maksimum 56px.** Diukur: ETH 40, Oxford 42, MIT 47, EPFL 48, Penn 48.
Institusi tidak berteriak. Jangan pernah menaikkannya lagi.

Measure teks isi: **62–68ch (±680px)**. Teks panjang tidak boleh selebar tabel.

### 3.4 Grid

- **12 kolom, gutter 32px**, max-width **1440px**, margin halaman **64px**
  (≥1280) / **24px** (mobile). Mobile: 4 kolom, gutter 24px.
- **Konten tidak boleh selalu mulai di kolom 1.** Margin kiri yang berubah-ubah
  adalah tanda tangan halaman editorial.

Pola span yang dipakai:

| Pola | Span | Contoh |
|---|---|---|
| Full bleed | 100vw, keluar grid | Hero, foto fasilitas, band gelap |
| Berat-kiri | 7 / 5 | Berita (lead + daftar) |
| Berat-kanan | 4 / 8 | Jurusan (judul sticky + daftar) |
| Offset | mulai kolom 2 atau 3 | Isi artikel, halaman jurusan |
| Terpusat sempit | kolom 4–9 | SPMB |
| Interlock | 1–4 / 6–9 / 10–12 + offset vertikal | Lulusan |

### 3.5 Ritme vertikal

| Kelas | Mobile | ≥768 | ≥1280 |
|---|---|---|---|
| `pad-tight` | 40 | 64 | 64 |
| `pad-normal` | 64 | 112 | 112 |
| `pad-air` | 88 | 128 | 176 |
| `bleed` | 0 | 0 | 0 |

**Aturan keras: dua kelas yang sama tidak boleh berdampingan, dan `pad-air` tidak
boleh dua kali berturut-turut.** Jurang kosong ±500px pada sprint lampau persis
karena dua `pad-air` beruntun.

### 3.6 Fotografi — foto adalah layout

| Rasio | Peran |
|---|---|
| **2,4:1 panorama** | Konteks, arsitektur, alat berat, upacara |
| **3:2 landscape** | Dokumenter: orang sedang mengerjakan sesuatu |
| **4:5 portrait** | Manusia sebagai subjek (alumni, guru, siswa) |
| **1:1 detail** | Alat, tangan, komponen — pengganti ikon |

1. Minimal **dua foto full-bleed per halaman**.
2. **Sudut siku.** Tanpa border-radius, tanpa shadow, tanpa border pada foto.
3. **Caption wajib** di bawah foto, `photo-caption`, rata kiri dengan tepi kiri
   foto: subjek + tempat + tahun.
4. **Scrim gelap dilarang.** Kalau teks perlu berada di atas foto — jangan.
   Turunkan teks ke bawah foto. Ini bukan preferensi: luminansi foto hero diukur
   dan p95 kontras teks putih hanya **1,76:1** di seluruh area kandidat.
5. Jangan menaruh semua foto pada rasio yang sama dalam satu halaman.

### 3.7 Logo mitra — bukti, bukan hiasan

- Satu baris, disejajarkan pada **cap height optis** — bukan bounding box.
- Monokrom: tinta `#0F1B33` di latar terang, putih di latar gelap. **100%
  opacity, tanpa filter grayscale.** Tanpa kartu, border, shadow.
- Tiap logo diberi **caption jurusan yang terikat**. Logo tanpa keterangan
  adalah dekorasi; logo dengan keterangan adalah bukti.
- Mitra tanpa lambang resmi ditulis sebagai **wordmark IBM Plex Mono** di baris
  yang sama. Lebih jujur dan terlihat lebih dirancang daripada logo tebakan.

### 3.8 Motion

Nyaris tidak ada. Hover: perubahan warna 150ms, atau baris bergeser 8px ke kanan
dengan `cubic-bezier(0.16, 1, 0.3, 1)`. **Tanpa** parallax, counter menghitung
naik, carousel otomatis, atau reveal on scroll bertingkat. Hormati
`prefers-reduced-motion`.

### 3.9 System Primer — tempel ini sebagai pesan pertama di Stitch

```
You are designing pages for the official website of SMK Muhammadiyah 7
Gondanglegi (SMK Mutu), an Indonesian vocational technical high school in
Gondanglegi, Malang Regency, East Java. It has two campuses, a seven-storey
building with gold fins called The Titanium Building, 14 technical programs,
29 workshops and laboratories, and industry-class partnerships with United
Tractors, Daihatsu, Yamaha, Samsung and Panasonic.

The design language is EDITORIAL INSTITUTIONAL, not marketing. Reference
register: ox.ac.uk, upenn.edu, ethz.ch, mit.edu. NOT a SaaS landing page,
NOT a startup site, NOT a school template.

DESIGN SYSTEM — obey exactly:

COLORS
- Page background: #FAF9F6 (warm off-white). Pure white #FFFFFF only for panels
  sitting on top of a photograph.
- Text: #0F1B33 primary, #46557A secondary.
- Hairlines: #E4E9F2, 1px.
- Dark band: #152344. Use at most twice per page.
- Accent gold: #9B660C on light backgrounds, #FFDF45 on the dark band.
  Gold is ONLY ever a 1-2px rule, an underline, or a year figure.
  Gold is NEVER a button fill, NEVER a badge fill, NEVER a background.

TYPOGRAPHY — three voices, no others
- DISPLAY: Newsreader serif, weight 400 only, never bold. All headings.
  h1 56px / h2 40px / h3 26px on desktop. Line-height 1.05-1.25.
- TEXT: Plus Jakarta Sans. Body 18px / line-height 1.65. Max line length 68
  characters.
- LABEL: IBM Plex Mono, 12px, weight 500, UPPERCASE, letter-spacing 0.14em.
  Used for eyebrows, datelines, photo captions, table figures, list numbers,
  and room inventories. This monospace voice is the signature of the site.

LAYOUT
- 12-column grid, 32px gutter, 1440px max width, 64px page margin.
- Content must NOT always start in column 1. Vary the left margin between
  sections: some start at column 2, some at column 3.
- Section vertical padding alternates between 64px, 112px and 176px.
  Never use the same value in two adjacent sections.

PHOTOGRAPHY
- Documentary industrial register: real workshops, heavy equipment, people
  working. Square corners, no rounded corners, no shadows, no borders.
- Mixed aspect ratios on one page: 2.4:1 panorama, 3:2 landscape, 4:5 portrait,
  1:1 detail. Never all the same ratio.
- At least two full-bleed photographs per page.
- NEVER place text on top of a photograph. NEVER use a dark overlay or scrim.
  Text always sits below the photo, on the page background.
- Every photo has a caption underneath it in IBM Plex Mono 11px uppercase.

Acknowledge these rules, then wait for the screen prompt.
```

---

## 4. Komponen — inventaris dan spesifikasi

Stitch cenderung mengarang komponen baru. Batasi ke daftar ini.

| # | Komponen | Spesifikasi |
|---|---|---|
| 4.1 | **Eyebrow** | Plex Mono 12px, uppercase, ls 0.14em, `slate-blue` (terang) / `gold-300` (gelap). Selalu di ATAS judul, jarak 16px |
| 4.2 | **Judul section** | Newsreader 40px w400. Kalimat lengkap berakhir titik ("Rekaman capaian.") — bukan frasa judul |
| 4.3 | **Daftar bergaris** | Baris `border-top 1px #E4E9F2`, elemen terakhir `border-bottom`. Padding vertikal 20px. Grid `[2.5rem 1fr auto]`: nomor mono / nama Newsreader 26px / meta mono rata kanan. Hover: nama geser 8px kanan |
| 4.4 | **Tabel rekaman** | Kolom: TAHUN (mono, tabular-nums, `gold-700`) / ISI (Newsreader 26px + baris meta mono) / KATEGORI (mono, rata kanan). `thead` pakai eyebrow. Baris `border-bottom 1px` |
| 4.5 | **Figure** | `<figure>` + foto sudut siku + `<figcaption>` `photo-caption` jarak 12px. Full-bleed: caption tetap masuk container |
| 4.6 | **Strip logo** | Flex wrap, `align-items:end`, gap 56–80px. Tinggi optis per logo disetel manual. Caption jurusan di bawah tiap logo |
| 4.7 | **Tautan teks** | `border-bottom 1px gold-700`, padding-bottom 4px, weight 600, 14–16px. **Ini menggantikan seluruh tombol di situs** |
| 4.8 | **Band gelap** | `#152344` full-bleed. Isi tetap tunduk grid 12. Maksimal 2× per halaman |
| 4.9 | **Slot foto (untuk Stitch)** | Kotak `#E8E8E4` polos, sudut siku, label Plex Mono 11px uppercase di tengah menyebut isi yang dibutuhkan, mis. `FOTO — BENGKEL PENGELASAN, KAMPUS I, 3:2`. **Jangan minta Stitch menggenerate foto** |
| 4.10 | **Input form** | **Tanpa kotak.** Underline 1px `#E4E9F2`, label Plex Mono uppercase di atas field, fokus: underline jadi `primary-800` 2px |

**Dilarang dibuat:** kartu berbayang, badge/pil berisian, tombol berisian, chip,
akordeon (kecuali FAQ), carousel, tab, breadcrumb berikon, avatar bulat,
progress ring, counter animasi, ikon dekoratif di area konten.

---

## 5. Prompt per layar — tempel satu per satu

Setiap blok di bawah sudah lengkap. Tempel apa adanya setelah System Primer.

### 5.1 Beranda — struktur naratif

Beranda adalah **satu cerita editorial**, bukan sepuluh topik:

> Tempatnya → apa yang dipelajari → siapa yang menjamin → ke mana lulusannya
> pergi → sejauh apa mereka sampai → dengan apa mereka berlatih → siapa mereka di
> luar bengkel → bagaimana bergabung → apa yang terjadi minggu ini → di mana
> menemukannya.

| # | Section | Karakter | Latar | Ritme |
|---|---|---|---|---|
| 1 | Hero | foto full-bleed | foto → paper | bleed |
| 2 | Jurusan | **tanpa foto**, daftar bergaris | paper | tight |
| 3 | Kelas Industri | strip logo di band gelap | ink | tight/normal |
| 4 | Lulusan | foto saling silang | paper | air |
| 5 | Prestasi | **tabel** | paper | normal |
| 6 | Fasilitas | panorama full-bleed + dua daftar | foto → paper | bleed/tight |
| 7 | Kegiatan Siswa | mosaik rasio campur | mist | normal |
| 8 | SPMB | **hampir kosong**, terpusat | paper | air |
| 9 | Kabar | broadsheet 7/5 | paper | normal |
| 10 | Kontak | pelat gelap padat | ink | normal |

**Tidak boleh ada dua section berdampingan yang sekarakter.**

### 5.2 Prompt — Hero (Section 1)

```
Screen: Homepage hero, desktop 1440px.

Structure, top to bottom, nothing else:
1. A single full-bleed photograph, 100% viewport width, 16:9. Placeholder:
   flat grey box labelled "FOTO — AERIAL KAMPUS II, THE TITANIUM BUILDING
   + SAMSUNG TECH INSTITUTE, 16:9". Square corners.
2. Directly under the photo, aligned to the container's left edge: a caption
   in IBM Plex Mono 11px uppercase, colour #46557A.
3. Then 80px of space.
4. A text block starting at COLUMN 2 of the 12-column grid, spanning 8 columns:
   - eyebrow, IBM Plex Mono 12px uppercase letter-spacing 0.14em, #46557A:
     "GONDANGLEGI · KABUPATEN MALANG · SEJAK 1994"
   - 24px gap
   - h1, Newsreader serif 56px weight 400, colour #0F1B33, ragged right,
     max 2 lines: "Religius, Unggul, dan Terampil."
   - 32px gap
   - a 56px wide, 1px horizontal rule in #9B660C

CRITICAL: no text on the photograph. No dark overlay. No buttons, no badges,
no scroll indicator, no statistics row, no icons. The navigation bar is the
only interactive element above the fold.
```

### 5.3 Prompt — Jurusan (Section 2)

```
Screen: Homepage section "14 Konsentrasi Keahlian". Background #FAF9F6.
Vertical padding 64px top and bottom.

12-column grid, asymmetric 3 / 9 split.

LEFT (columns 1-3, sticky on scroll):
- eyebrow Plex Mono 12px uppercase #46557A: "PROGRAM"
- h2 Newsreader 40px weight 400: "14 Konsentrasi Keahlian"
- body 15px #46557A, max 52 characters per line: "Seluruhnya terakreditasi A
  dari Badan Akreditasi Nasional. Pilih satu untuk melihat spesifikasi
  lengkapnya."
- a text link with a 1px #9B660C underline: "Seluruh jurusan"

RIGHT (columns 5-12): an ORDERED RULED LIST of 14 rows. NOT cards.
Each row is a 3-column layout [40px | 1fr | auto]:
  - index number in IBM Plex Mono 12px, colour #9B660C: "01" ... "14"
  - programme name in Newsreader 26px weight 400, colour #0F1B33
  - programme code in IBM Plex Mono 12px, right-aligned, colour #46557A
Rows separated by 1px #E4E9F2 hairlines, 20px vertical padding.
Hover state: the name shifts 8px to the right.

The 14 rows, verbatim, in this order:
01 Teknik Instalasi Tenaga Listrik — TITL
02 Teknik Kendaraan Ringan — TKR
03 Mekatronika — MKT
04 Teknik Ototronik — OTR
05 Farmasi Klinis dan Komunitas — FAR
06 Manajemen Perkantoran — MPK
07 Perhotelan — PHT
08 Teknik Komputer Jaringan dan Telekomunikasi — TKJ
09 Teknik Sepeda Motor — TSM
10 Teknik Alat Berat — TAB
11 Asisten Keperawatan — KPR
12 Desain Komunikasi Visual — DKV
13 Layanan Perbankan — LPB
14 Kuliner — KUL

NO photographs anywhere in this section. No icons, no cards, no shadows.
The vertical stack of numbers 01-14 is the focal point.
```

### 5.4 Prompt — Kelas Industri (Section 3)

```
Screen: Homepage section "Kelas Industri". FULL-BLEED DARK BAND #152344.
Padding 64px top, 96px bottom.

TOP HALF — the evidence strip:
- eyebrow Plex Mono 12px uppercase #FFDF45: "KELAS INDUSTRI"
- h2 Newsreader 32px weight 400 white, max 640px:
  "Kurikulum yang disusun bersama industri, di dalam sekolah."
- 64px gap
- ONE horizontal row of partner logos, wrapping, gap 80px, aligned on a shared
  optical cap height, rendered in solid white, 100% opacity. NO grayscale
  filter, NO cards, NO borders, NO shadows.
  Logos: United Tractors, Daihatsu, Yamaha, Samsung, Panasonic.
  Two partners have no official mark — render them as plain IBM Plex Mono 16px
  white wordmarks in the SAME row: "Kelas Ikatan Dinas (PT HPI)" and
  "Excellence Class (ILC)".
- Under EACH logo, a caption in Plex Mono 11px uppercase, colour white 60%,
  naming the programme it is tied to:
  United Tractors → TEKNIK ALAT BERAT
  Daihatsu → TEKNIK KENDARAAN RINGAN · TEKNIK OTOTRONIK
  Yamaha → TEKNIK SEPEDA MOTOR
  Samsung → TEKNIK KOMPUTER JARINGAN DAN TELEKOMUNIKASI
  Panasonic → TEKNIK INSTALASI TENAGA LISTRIK
  the two wordmarks → LINTAS JURUSAN

Then a 1px white-15% rule, 64px of space.

BOTTOM HALF — a historical record, deliberately a different reading direction:
- eyebrow white 60%: "CATATAN INDUSTRI 2016–2023"
- one line of body 15px white 60% explaining these are historical mentions,
  not a list of currently active partners
- a 3-column TABLE: TAHUN (Plex Mono, tabular figures, #FFDF45) /
  PERUSAHAAN (Jakarta Sans 14px white) / BENTUK (14px white 60%).
  Header row uses the eyebrow style in white 60%. 1px white-10% row rules.

The logo row reads horizontally, the table reads vertically. That change of
direction is what separates the two kinds of claim.
```

### 5.5 Prompt — Lulusan (Section 4)

```
Screen: Homepage section "Lulusan". Background #FAF9F6. Padding 176px top and
bottom — this is the most open section on the page.

12-column grid. Three photographs that INTERLOCK with the heading, deliberately
NOT a row of three equal cards:

- Photo A: columns 1-4, aspect 4:3, no vertical offset.
- Heading block: columns 6-8, vertically centred in the GAP between photos:
    eyebrow "LULUSAN"
    h2 Newsreader 40px weight 400: "Ke mana lulusan kami bekerja."
- Photo B: columns 9-12, aspect 16:9, pushed DOWN 96px.
- Photo C: columns 2-4 on the next row, aspect 4:3, pulled UP 32px.
- A paragraph at columns 6-11, pushed down 96px.

Every photo is a flat grey placeholder box with a Plex Mono label, and every
photo has a Plex Mono 11px uppercase caption beneath it.

Below all of that, 96px down: a RULED LIST of 5 placement records at columns
2-11. Each row: [112px year column in Plex Mono #9B660C] [headline 15px].
1px #E4E9F2 hairlines.

The vertical offsets are the point — they force the eye downward instead of
sweeping across, which is what kills the "three cards" feeling. Do not align
the three photos on a shared baseline.
```

### 5.6 Prompt — Prestasi (Section 5)

```
Screen: Homepage section "Prestasi". Background #FAF9F6. Padding 112px top,
56px bottom. Content at columns 2-11 of 12.

1. eyebrow "PRESTASI" + h2 Newsreader 40px "Rekaman capaian."
   On the same baseline, pushed to the far right: a text link with a 1px
   #9B660C underline, "Seluruh prestasi".
2. One line of body 15px #46557A: "Setiap capaian punya nama ajang dan
   tahunnya. Yang tidak bisa dirujuk ke sumber, tidak ditampilkan."
3. A CONTAINED photograph (NOT full-bleed), aspect 3:2, spanning the same
   columns 2-11. Grey placeholder labelled "FOTO — SISWA BERSAMA PIALA, 3:2".
   Plex Mono caption beneath.
4. A TABLE of 8 rows, three columns:
   - TAHUN: IBM Plex Mono, tabular figures, colour #9B660C, nowrap
   - PRESTASI: Newsreader 26px weight 400 on the first line, then a second
     line in Plex Mono 12px #46557A with the team and field
   - TINGKAT: 14px #46557A, nowrap, right side
   Header row in eyebrow style. 1px #E4E9F2 rules under every row.

The year column is the focal point: a vertical run of dates reads as a record
of continuity. Do NOT use trophy icons, coloured badges, or cards.
```

### 5.7 Prompt — Fasilitas (Section 6)

```
Screen: Homepage section "Fasilitas". Two movements.

MOVEMENT A — full-bleed panorama:
- A photograph at 100% viewport width, aspect 2.34:1. Grey placeholder labelled
  "FOTO — PRAKTIK TEKNIK ALAT BERAT, KAMPUS I, 2.34:1".
- NO text on the photo, NO overlay, NO gradient.
- A Plex Mono 11px uppercase caption directly beneath, aligned to the container
  left edge.

MOVEMENT B — the inventory, background #FAF9F6, padding 64px, columns 2-11:
- eyebrow "BENGKEL & LABORATORIUM"
- h2 Newsreader 40px: "29 ruang praktik, dua kampus."
- right-aligned text link "Seluruh fasilitas"
- Then TWO EQUAL COLUMNS side by side, each a long ruled list:

  LEFT: heading Newsreader 26px "Graha Teknologi (4 lantai)",
        eyebrow "KAMPUS I · 16 RUANG", then 16 rows in IBM Plex Mono 13px,
        each separated by a 1px #E4E9F2 rule, 10px vertical padding:
        Bengkel Engine / Bengkel Chasis / Bengkel Kelistrikan Otomotif /
        Bengkel Pengelasan / Bengkel Kerja Bangku / Lab. Elektronika /
        Lab. Ototronik / Lab. Instalasi Tenaga Listrik / Lab. TKJ /
        Lab. Perbankan / Lab. Peracikan Obat / Lab. Kimia / Lab. Apotik /
        Lab. Keperawatan / Lab. Perhotelan / Lab. Administrasi Perkantoran

  RIGHT: heading "The Titanium Building (7 lantai)",
        eyebrow "KAMPUS II · 13 RUANG", then 13 rows same styling:
        Pusat layanan siswa / IT Center / Business Center / Educantin /
        Ruang pamer produk / Ruang guru / Ruang waka dan staf /
        Ruang kepala sekolah / Ruang Tata Usaha / Perpustakaan /
        Digital Library / Meeting room / Auditorium kapasitas 650 orang

- Finally: eyebrow "PROFIL SEKOLAH" and a 16:9 video poster with a single
  centred text label "Putar — Profil SMK Mutu" underlined in gold. No play
  triangle icon, no rounded corners.

The sheer LENGTH of the two lists is the statement of scale. Do not truncate
them, do not turn them into cards, do not add icons.
```

### 5.8 Prompt — Kegiatan Siswa (Section 7)

```
Screen: Homepage section "Kegiatan Siswa". Background #F5F7FB. Padding 112px.

A deliberately IRREGULAR mosaic on the 12-column grid. Four photo tiles with
DIFFERENT column spans, different aspect ratios, and different vertical offsets
— plus the heading occupying an empty tile slot instead of sitting above:

- Tile 1: columns 1-5, aspect 3:2, no offset.
- HEADING SLOT: columns 6-8, bottom-aligned, padding-bottom 40px:
    eyebrow "KEGIATAN SISWA"
    h2 Newsreader 40px: "26 Ekstrakurikuler"
- Tile 2: columns 9-12, aspect 4:3, pushed down 64px.
- Tile 3: columns 2-8 (next row), aspect 3:2.
- Tile 4: columns 9-11, aspect 16:10, pushed down 80px.

Gutter 32px. Square corners, no shadows. Plex Mono caption under each tile.

Then a 1px rule, and below it the 26 extracurriculars as THREE COLUMNS of
ruled mono lists, grouped, each group headed by an eyebrow in #9B660C:
  BELA DIRI: Shorinji Kempo, Taekwondo, Kick Boxing, Muaythai, Tapak Suci
  OLAHRAGA: Bola Basket, Sepak Bola, Bola Voli, Futsal, Bulu Tangkis,
            Tenis Meja, Hockey, Woodball, Panahan
  KEISLAMAN & KEPANDUAN: Hizbul Wathan, Tahfidz Qur'an, Tilawah Qur'an,
            Bahasa Arab
  (plus the remaining groups as supplied)

This is the ONLY loose section on the page. Every other section is disciplined,
which is what allows this one to be irregular without looking sloppy.
```

### 5.9 Prompt — SPMB (Section 8)

```
Screen: Homepage section "SPMB". Background #FAF9F6. Padding 176px top and
bottom. This must be the QUIETEST, EMPTIEST section on the entire page.

Content confined to columns 4-9 of 12 (half the width), CENTRE-ALIGNED — this
is the only centred section on the whole site:

- eyebrow Plex Mono 12px uppercase #46557A: "PENERIMAAN PESERTA DIDIK BARU"
- 24px gap
- h2 Newsreader 40px weight 400 #0F1B33:
  "Penerimaan peserta didik baru dibuka setiap tahun ajaran."
- 24px gap
- one line of body 15px #46557A, max 420px wide:
  "Informasi jalur, persyaratan, dan alur pendaftaran tersedia di halaman SPMB."
- 40px gap
- ONE text link: "Informasi SPMB", 16px weight 600, colour #0F1B33, with a 1px
  #9B660C underline 4px below the baseline.

ABSOLUTELY NO BUTTON. No filled shape of any kind. No icon, no arrow, no card,
no background tint, no border box.

On a page where nothing else is a button, a single underlined link inside 350px
of emptiness is more clickable than a filled pill would be. Scarcity is the
affordance. Do not add anything to this section.
```

### 5.10 Prompt — Kabar (Section 9)

```
Screen: Homepage section "Kabar". Background #FAF9F6. Padding 112px.
Content at columns 2-11.

- eyebrow "KABAR" + h2 Newsreader 40px "Kabar dari kampus."
- right-aligned text link "Seluruh kabar"

Then a BROADSHEET layout, asymmetric 7fr / 5fr, gap 64px:

LEFT (7fr) — the lead story, the ONLY item with a photograph:
  - photo placeholder 3:2
  - dateline in Plex Mono 12px uppercase #46557A: "12 JULI 2026 · PRESTASI"
  - headline Newsreader 32px weight 400
  - standfirst 15px #46557A, max 68 characters per line

RIGHT (5fr) — three secondary items, TEXT ONLY, no photographs:
  each separated by a 1px #E4E9F2 rule, 20px vertical padding:
  - dateline Plex Mono 12px
  - headline Newsreader 20px weight 400

Removing photos from the secondary items is exactly what stops a news grid
from looking like a blog. Do not add thumbnails to them. Do not use cards,
category badges, "read more" buttons, or comment counts.
```

### 5.11 Prompt — Kontak (Section 10)

```
Screen: Homepage closing section "Kontak". FULL-BLEED DARK BAND #152344.
Padding 112px. Flows straight into the footer with NO gap between them.
Content at columns 2-11.

- eyebrow Plex Mono 12px uppercase #FFDF45: "KONTAK"
- h2 Newsreader 32px weight 400 white, max 576px:
  "Dua kampus, 23.000 m², satu sekolah."
- 56px gap
- A 12-column row split into three blocks of 4 columns each:

  BLOCK 1 — Kampus I: eyebrow white 60% "KAMPUS I"; address in Plex Mono 12px
  white 85%; then a 1px white-15% rule; then a row "LUAS" / "13.000 m²" with
  the figure in #FFDF45 tabular mono, right-aligned; then the role line in
  white 70%.

  BLOCK 2 — Kampus II: identical structure, "10.000 m²".

  BLOCK 3 — Kanal: eyebrow "KANAL", then three ruled rows, label left in
  white 60% and value right in white 85%: Telepon / WhatsApp / Surel.
  Then a text link "Kirim pesan" underlined in #FDD100.

- At the bottom, above a 1px rule: one small Plex Mono note in white 60%
  disclosing that the Kampus II address is being reconfirmed.

The two addresses SIDE BY SIDE are the focal point — most visitors do not know
this school has two campuses, and placing them next to each other states it
without a single word of explanation. No map, no pin icon, no contact form.
```

### 5.12 Prompt — Halaman jurusan `/jurusan/[slug]` (prioritas tertinggi)

Satu template, 14 halaman. Dampak terbesar per baris kode.

```
Screen: Programme detail page, e.g. "Teknik Alat Berat". Desktop 1440px.

The order is deliberately INVERTED from the usual school page: facts come
BEFORE the photograph. This is what makes it read technical rather than
promotional.

1. Breadcrumb in Plex Mono 12px uppercase: "BERANDA / JURUSAN / TEKNIK ALAT BERAT"
2. Programme name, Newsreader 56px weight 400, at columns 1-8.
3. A SPEC BLOCK immediately below — a two-column definition table in IBM Plex
   Mono 13px, ruled with 1px #E4E9F2 hairlines, label left in #46557A and value
   right in #0F1B33:
     BIDANG KEAHLIAN / KODE / LAMA PENDIDIKAN / AKREDITASI / KELAS INDUSTRI /
     RUANG PRAKTIK
4. THEN a full-bleed photograph, 2.4:1, of that programme's workshop, with a
   Plex Mono caption beneath.
5. Body content at columns 3-9 (offset — the empty left margin is this page's
   signature), max 68 characters per line, 18px Jakarta Sans.
6. A ruled list of the workshops and laboratories tied to this programme.
7. Finally, the other 13 programmes as a compact ruled index, same styling as
   the homepage list.

No hero banner at the top. No icon for the programme. No coloured card.
Where a fact is not yet confirmed by the school, show the label with the value
"Sedang diverifikasi" in #46557A italic — never invent a value.
```

### 5.13 Prompt — halaman lain (ringkas)

| Halaman | Karakter | Instruksi inti untuk Stitch |
|---|---|---|
| `/jurusan` | Indeks | Perluasan daftar bergaris beranda, dikelompokkan per bidang keahlian dengan kepala grup mono. Satu-satunya tempat thumbnail 48×48 persegi diizinkan, karena membantu memindai 14 item |
| `/about` | Rekaman | Timeline: tahun mono besar mendatar, isi menurun. Visi & misi diperlakukan sebagai **kutipan** — satu pernyataan Newsreader 40px melintang kolom 2–10 dengan udara sangat besar, bukan daftar berpoin |
| `/facilities` | Dokumen | Skema 7 lantai Titanium sebagai figur; inventaris 29 ruang sebagai tabel penuh; satu panorama full-bleed per kampus |
| `/student-life` | Contact sheet | Mosaik seperti Section 7 tapi lebih panjang; 26 ekskul sebagai tabel berkelompok; boarding school sebagai blok tersendiri dengan panorama |
| `/academics` | Struktur | Kurikulum sebagai tabel; kelas industri sebagai strip logo terang (tinta di atas paper); tanpa ilustrasi |
| `/about/leadership` | Direktori | Potret 4:5 dalam grid ber-offset, nama Newsreader 26px, jabatan mono. **Tertahan sampai data & foto resmi tersedia** — tampilkan placeholder jujur |
| `/gallery` | Arsip | Baris terjustifikasi rasio berubah-ubah (contact sheet), dikelompokkan per tahun dengan angka tahun mono besar sebagai rule pemisah. Lightbox hitam penuh, caption kiri-bawah mono |
| `/news` + `/news/[slug]` | Broadsheet + artikel | Indeks: lead + daftar. Artikel: satu kolom, measure 680px, offset kolom 3–9, dateline mono di ATAS judul, foto SESUDAH standfirst, pull quote Newsreader 28px italic melintang penuh dengan rule atas-bawah |
| `/contact` | Pelat | Split 5/7. Kiri: dua alamat, koordinat, jam layanan, semua mono bergaris. Kanan: form dengan **input tanpa kotak** — underline saja, label mono uppercase di atas field |
| `/admissions` | Prosedur | Langkah bernomor sebagai **tulang punggung vertikal**: angka mono 01–0N di margin kiri sepanjang tinggi halaman, isi di kanannya. Biaya sebagai tabel dengan angka rata kanan tabular |

---

## 6. Global Negative Prompt — tempel di setiap sesi

```
NEVER include any of the following. This list is absolute.

LAYOUT & COMPONENTS
- No cards with drop shadows or rounded corners
- No badges, pills, chips, or tags with a filled background
- No filled buttons of any colour. Text links with a 1px gold underline only
- No sidebars, no widget columns, no calendar widgets, no Instagram feeds
- No carousels, sliders, auto-rotating banners, or tabs
- No animated statistic counters
- No breadcrumb with icons
- No circular avatars
- No three-equal-cards-in-a-row layouts

PHOTOGRAPHY
- No text placed on top of a photograph
- No dark overlays, scrims, or gradient veils over images
- No rounded corners, borders, or shadows on photographs
- No stock photography, no smiling-people-in-an-office imagery
- No AI-generated or illustrated images

DECORATION
- No blobs, mesh gradients, abstract waves, floating shapes
- No neon, glow, or futuristic decoration
- No glassmorphism, no frosted glass
- No decorative icons in content areas
- No hero background patterns
- No gold or blue as a background fill for buttons or badges

TYPOGRAPHY
- No heading heavier than weight 500
- No heading larger than 56px
- No centred headings except on the SPMB section
- No all-caps body text
- No more than three typefaces

TONE
- Do not write marketing copy. Do not invent Indonesian text.
- Do not invent statistics, student numbers, alumni names, or partner names.
- Where content is missing, show an honest placeholder label, never filler.

If a section looks "empty", the correct answer is always MORE WHITESPACE, a
BETTER PHOTOGRAPH, or a MORE CONCRETE NUMBER — never an added element.
```

---

## 7. Peta balik: Stitch → kode

Setelah ekspor, petakan ke token yang sudah ada supaya hasil Stitch tidak
memperkenalkan nilai baru.

| Yang dihasilkan Stitch | Kelas di repo ini |
|---|---|
| `#FAF9F6` | `bg-paper` |
| `#0F1B33` / `#46557A` | `text-ink` / `text-slate-blue` |
| `#152344` | `band-dark` + `data-surface="dark"` |
| `#E4E9F2` 1px | `border-line` |
| Newsreader 56/40/32/26 | `heading-display` / `heading-1` / `heading-2` / `heading-3` |
| Jakarta 18/15 | `body` / `body-sm` |
| Plex Mono 12 uppercase | `eyebrow` |
| Plex Mono 11 uppercase | `photo-caption` |
| Plex Mono angka tabel | `num-tabular` |
| Plex Mono meta rail | `rail-meta` |
| Nomor indeks | `index-num` |
| Grid 12 / gutter 32 | `grid-12` |
| Padding 64 / 112 / 176 | `pad-tight` / `pad-normal` / `pad-air` |
| Container 1440 + margin 64 | `container-site` |
| Measure 68ch / 52ch | `measure` / `measure-tight` |

**Aturan konversi:** kalau Stitch mengeluarkan nilai yang tidak ada di tabel ini,
bulatkan ke token terdekat. Jangan menambah token baru.

---

## 8. Konten terverifikasi yang boleh dipakai Stitch

Sumber tunggal: `lib/data/school-record.ts`. Semuanya berasal dari situs resmi
sekolah lewat arsip Internet Archive (situs live diblokir Cloudflare).

| Fakta | Nilai |
|---|---|
| Nama | SMK Muhammadiyah 7 Gondanglegi (SMK Mutu) |
| NPSN | 20517758 |
| Berdiri | 1994 (SK Mendiknas 24 Juli 1994) |
| Kampus I | Jl. KH. Ahmad Dahlan No. 20, Putat Kidul, Gondanglegi — 13.000 m² — Graha Teknologi 4 lantai |
| Kampus II | Jl. Singajaya No. 43, Putat Kidul, Gondanglegi — 10.000 m² — The Titanium Building 7 lantai |
| Total lahan | 23.000 m² |
| Jurusan | 14 (daftar lengkap di §5.3) |
| Ruang praktik | 29 (16 Kampus I + 13 Kampus II) |
| Ekstrakurikuler | 26 |
| Akreditasi | A (BAN-S/M) |
| Kelas industri | United Tractors · Daihatsu · Yamaha · Samsung · Panasonic · Kelas Ikatan Dinas (PT HPI) · Excellence Class (ILC) |
| Boarding | Sejak 2018, 15.000 m², 300 m dari kampus |
| Auditorium | Kapasitas 650 orang |
| Telepon | (0341) 879370 |
| Visi | "Menjadi sekolah yang Islami, Unggul, Profesional, Entrepreneur dan Bertaraf Internasional." |

**Yang TIDAK boleh dipakai:** jumlah siswa, jumlah guru, nama guru, nama alumni,
biaya SPP, jadwal SPMB, sister school. Belum terverifikasi — lihat §9.

---

## 9. Verifikasi dokumen "Ringkasan Eksekutif.docx"

Dokumen yang dilampirkan **buatan AI** — ia memuat penanda sitasi bergaya
`【83†L354-L362】` yang khas keluaran LLM lain, dan sumbernya tidak bisa ditelusuri.
Ia diperlakukan sebagai **daftar petunjuk untuk diverifikasi**, bukan sebagai fakta.

### 9.1 Yang COCOK dengan catatan terverifikasi kita ✅

Berdiri 24 Juli 1994 · dua kampus ~23.000 m² · akreditasi A BAN-S/M ·
The Titanium Building 7 lantai · Graha Teknologi 4 lantai · auditorium 650 ·
boarding 1,5 ha sejak 2018, ±300 m dari kampus · alamat kedua kampus ·
telepon (0341) 879370 · 14 kompetensi keahlian · **visi dan misi verbatim sama**
dengan arsip `/visi-misi/`.

Ini menguatkan catatan kita. Tidak ada yang perlu diubah.

### 9.2 Yang SALAH — jangan dipakai ❌

| Klaim di dokumen | Masalah |
|---|---|
| "Kelas UT (**PT Universal Truck**)" | **Salah nama perusahaan.** UT = **United Tractors**. Terverifikasi di `school-record.ts` |
| "ratusan kegiatan ekstrakurikuler" | Jumlah terverifikasi: **26** |
| "kelas unggulan (**RSBI**...)" | RSBI dibubarkan Mahkamah Konstitusi tahun 2013. Anakronistik |
| "Sister Schools: Malaysia, Singapura, Jepang, China, Prancis, Swiss" | Persis pola klaim "kemitraan universitas 5 benua" yang sudah dibuang dari repo ini karena fiktif |
| "Kurikulum 2013" lalu "Kurikulum 2024" | Bertentangan di dalam dokumennya sendiri |
| Gambar `siswa_belajar_gazebo.jpg`, `kelas_belajar.jpg`, `diskusi_siswa.jpg`, `ekskul_olahraga.jpg` | Dokumen menyebutnya sendiri "**Gambar ilustrasi**" — foto stok, bukan foto sekolah. Dilarang §6 |
| CTA "Daftar Sekarang" + hero "Selamat Datang di SMK MUTU – ... Siap Sukses Berkarir Internasional!" | Copy pemasaran; bertentangan dengan register editorial yang sudah dikunci |

### 9.3 Yang BERGUNA tapi belum terverifikasi ⚠️

Perlu konfirmasi tertulis dari sekolah sebelum masuk `school-record.ts`:

| Data | Nilai di dokumen | Kenapa berharga |
|---|---|---|
| **Kepala sekolah** | Munali, S.T., M.Pd. — menjabat 2021–2025, dilantik 2025–2029 | Halaman `/about/leadership` dan Sambutan **tertahan** justru karena data ini belum ada |
| Jumlah siswa | ±2.300 siswa, 68 rombongan belajar | Angka skala terkuat yang bisa dimiliki beranda |
| Tenaga pendidik | 92 PTK, 32 tenaga kependidikan | Untuk halaman Guru & Tendik |
| Perpustakaan | Predikat A Nasional (Perpusnas), bernama "Taman Ilmu" | Klaim fasilitas yang kuat |
| Kelas industri tambahan | Mekatronika–SuryaTeks; Perbankan–Bank Jatim/BNI; Farmasi–Wardah/Kimia Farma | Akan menambah 3 baris di strip logo §5.4 |
| Sertifikasi | Cisco (TKJ), IEC CECP (TITL), TOEIC/TOEFL | Mengisi baris "SERTIFIKASI" di spec block §5.12 |
| Penghargaan | Teladan Nasional Energi Prakarsa; Anugerah Energi Alternatif (ESDM); Juara Umum Pameran Teknologi SMK; SMK Center of Excellence 2020; Outstanding School PWM Jatim 2021–2023 | Menambah 5 baris di tabel Prestasi §5.6 |
| Alumni | Budi Sugianto (DKV 2018) · Bayu Adi Saputra (MPLB 2019) · Nurul Faiza (2017, Sakura Science Jepang) | Section Lulusan §5.5 butuh nama nyata. **Tapi ini individu privat** — perlu izin, bukan sekadar verifikasi |

**Cara memverifikasi:** minta humas sekolah mengonfirmasi tertulis, atau ambil dari
Dapodik (`dapo.kemdikbud.go.id`, NPSN 20517758) untuk jumlah siswa/guru/rombel.
Sampai itu ada, ketiganya tetap tidak ditampilkan.

---

## 10. Aset yang masih kurang

Ringkas dari `docs/ART_DIRECTION.md` §5 — Stitch tidak bisa menutup kekurangan ini.

**Prioritas 1 (memblokir layar di §5):**
1. **5 foto ruang kelas industri** (UT School, Daihatsu, Yamaha, Samsung, Panasonic) — klaim terkuat sekolah, nol dokumentasi
2. **6 potret alumni 4:5 environmental** — §5.5 tidak bisa jalan penuh tanpa ini
3. **Drone Kampus I / Graha Teknologi** — Kampus I nol foto
4. **Bengkel 11 jurusan yang nol foto** — §5.12 × 11 halaman
5. **Drone Kampus II ≥3000px** — yang ada 1280px, lunak untuk full-bleed
6. **Logo sekolah SVG vektor** — sekarang PNG 89 KB dirender 48×48

**Nol foto sama sekali:** masjid · boarding school · wisuda · PKL · BKK ·
hari SPMB · 26 ekstrakurikuler · perpustakaan · aula.

**Aset non-foto:** denah tapak dua kampus · skema 7 lantai Titanium · peta lokasi
statis · bagan organisasi · logo Samsung versi terkini · logo PT HPI.

---

## 11. Definition of done untuk hasil Stitch

Sebuah layar dianggap selesai hanya jika **semua** terpenuhi:

- [ ] Nol kartu berbayang, nol badge berisian, nol tombol berisian
- [ ] Emas hanya muncul sebagai garis/underline/angka — tidak pernah isian
- [ ] Setiap foto punya caption Plex Mono dan sudut siku
- [ ] Tidak ada teks di atas foto, tidak ada scrim
- [ ] Minimal dua rasio foto berbeda dalam satu layar
- [ ] Konten tidak semuanya mulai di kolom 1
- [ ] Tidak ada dua section berdampingan dengan padding vertikal sama
- [ ] Judul ≤56px, weight ≤500
- [ ] Teks isi ≤68 karakter per baris
- [ ] Kontras: teks di paper ≥4,5:1; di band gelap minimal `white/55`
- [ ] Seluruh copy Indonesia dikutip dari §8, tidak ada yang dikarang

Sumber kebenaran desain tetap `docs/ART_DIRECTION.md`. Kalau hasil Stitch
bertentangan dengannya, art direction yang menang.
