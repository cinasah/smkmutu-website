# INFORMATION ARCHITECTURE — FINAL (LOCKED)

Status: **LOCKED**. Tidak ada audit struktur / perubahan IA setelah dokumen ini.
Sumber kebenaran: website lama `smkmutumalang.sch.id`.
Metode: situs live **403 Cloudflare** (tidak di-bypass). Data diambil dari Internet Archive —
`page-sitemap.xml` (snapshot 2026-01-27), `category-sitemap.xml`, `wps-team-members-sitemap.xml`,
menu navigasi + footer dari snapshot homepage 2026-02-02, dan isi halaman per-URL.

---

## 1. INVENTARIS WEBSITE LAMA

### 1.1 Navigasi header (snapshot 2026-02-02) — 81 item

```
Home                                     /
Profil Sekolah                           /profil-sekolah-smk-mutu-gondanglegi/     [404]
  Profile SMK Mutu                       /profile-smk-mutu/                        [RUSAK: template e-commerce]
  Sambutan Kepala Sekolah                /sambutan-kepala-sekolah/                 [tidak terarsip]
  Visi Misi & Tujuan                     /visi-misi/                               [ISI LENGKAP]
  Struktur Organisasi                    /struktur-organisasi/                     [404]
  Kepemimpinan                           /kepemimpinan/                            [placeholder Lorem ipsum]
  Guru & Karyawan                        /guru-karyawan/                           [tidak terarsip]
Program                                  /program/                                 [tidak terarsip]
  Konsentrasi Keahlian                   /program-keahlian/                        [ISI LENGKAP]
    14 halaman jurusan (lihat 1.3)
  Kelas Industri                         /kelas-industri/                          [placeholder Lorem ipsum]
    KELAS UT            /kelas-ut/            > Teknik Alat Berat                    /teknik-alat-berat/
    KELAS DAIHATSU      /kelas-daihatsu/      > Teknik Kendaraan Ringan dan Ototronik /teknik-kendaraan-ringan-dan-ototronik/
    KELAS YAMAHA        /kelas-yamaha/        > Teknik Bisnis Sepeda Motor           /teknik-bisnis-sepeda-motor/
    KELAS SAMSUNG       /kelas-samsung/       > Teknik Komputer Jaringan dan Telekomunikasi /teknik-komputer-jaringan-dan-telekomunikasi/
    KELAS PANASONIC     /kelas-panasonic/     > Teknik Instalasi Tenaga Listrik      /teknik-instalasi-tenaga-listrik/
    KELAS IKATAN DINAS  /kelas-ikatan-dinas/  > PT HPI                               /pt-hpi/
    EXCELLENCE CLASS    /excellence-class/    > ILC                                  /ilc/
  Ekstrakurikuler                        /ekstrakurikuler/                         [tidak terarsip]
    27 halaman ekskul (lihat 1.4)
Prestasi                                 /smkmutu/prestasi/        [kategori pos]
  Prestasi Internasional                 /prestasi-internasional/                  [tidak terarsip]
  Prestasi Nasional                      /prestasi-nasional/                       [ISI LENGKAP — tabel data siswa]
PPDB                                     /ppdb/                                    [tidak terarsip]
  Profile SMK Mutu                       /profile-smk-mutu/            (duplikat)
  INFORMASI PENDAFTARAN SISWA BARU 2026/2027  /ppdb-smk-mutu-gondanglegi-2020-2021/ [ISI LENGKAP]
  FORM PPDB TAHUN PELAJARAN 2026/2027    /form-ppdb-tahun-pelajaran-2026-2027/     [tidak terarsip]
Galeri Kegiatan                          /smkmutu/galeri-kegiatan/ [kategori pos]
Fasilitas                                /fasilitas/                               [tidak terarsip]
  BKK                                    https://bkksmkmutu7.wordpress.com/        [EKSTERNAL]
  Perpustakaan                           https://perpusmutu.wordpress.com/         [EKSTERNAL]
E-Magazine                               /e-paper/                                 [tidak terarsip]
  E-Magazine Mutu 2024                   /e-paper-mutu-2024/
  E-Magazine Mutu 2025                   /e-paper-mutu-2025/
  E-Paper                                /e-paper-2/
[switcher bahasa]                        /  dan  /en/     (plugin Transposh)
```

### 1.2 Footer

Kolom link (semuanya arsip kategori pos):
`/smkmutu/berita/` · `/smkmutu/berita-pendidikan-terkini/` · `/smkmutu/bkk/` ·
`/smkmutu/dakwah-singkat/` · `/smkmutu/ekstra-kulikuler/` · `/smkmutu/galeri-kegiatan/` ·
`/smkmutu/ppdb/` · `/smkmutu/prestasi/`

Blok "LOKASI KAMI":
- **KAMPUS I** — Jl. KH. Ahmad Dahlan No.20, Dusun Krajan, Putat Kidul, Kec. Gondanglegi, Kabupaten Malang, Jawa Timur 65174
- **KAMPUS II** — Jl. Singajaya No.43, Dusun Krajan, Putat Kidul, Kec. Gondanglegi, Kabupaten Malang, Jawa Timur 65174
- Telp. (0341) 879370
- Copyright 2026 · tombol WhatsApp mengambang

### 1.3 Konsentrasi keahlian — 14 (bukan 13)

| Kode | Nama (menu resmi) | URL lama |
|---|---|---|
| TITL | Teknik Instalasi Tenaga Listrik | `/jurusan-program-keahlian-instalasi-tenaga-listrik/` |
| TKR | Teknik Kendaraan Ringan | `/jurusan-program-keahlian-teknik-kendaraan-ringan/` |
| MKT | **Mekatronika** | `/mekatronika/` |
| OTR | Teknik Ototronik | `/jurusan-program-keahlian-teknik-ototronik/` |
| FAR | Farmasi Klinis dan Komunitas | `/jurusan-program-keahlian-farmasi/` |
| MPK | Manajemen Perkantoran | `/jurusan-program-keahlian-administrasi-perkantoran/` |
| PHT | Perhotelan | `/jurusan-program-keahlian-perhotelan/` |
| TKJ | Teknik Komputer Jaringan dan Telekomunikasi | `/jurusan-program-keahlian-teknik-komputer-jaringan/` |
| TSM | Teknik Sepeda Motor | `/jurusan-program-keahlian-teknik-sepeda-motor/` |
| TAB | Teknik Alat Berat | `/jurusan-program-keahlian-teknik-alat-berat/` |
| KPR | Asisten Keperawatan | `/jurusan-program-keahlian-keperawatan/` |
| DKV | Desain Komunikasi Visual | `/jurusan-program-keahlian-multimedia/` |
| LPB | Layanan Perbankan | `/jurusan-program-keahlian-perbankan/` |
| KUL | Kuliner | `/jurusan-program-keahlian-tata-boga/` |

Kode diverifikasi dari blok "Terdapat 14 pilihan konsentrasi keahlian unggulan" pada template
landing situs lama.

### 1.4 Ekstrakurikuler — 27

Shorinji Kempo · Taekwondo · Kick Boxing · Muaythai · Tapak Suci · Bola Basket · Sepak Bola ·
Bola Voli · Futsal · Bulu Tangkis · Tenis Meja · Hockey · Woodball · Panahan · Hizbul Wathan ·
Palang Merah Remaja · Kewirausahaan · Tahfidz Qur'an · Tilawah Qur'an · Bahasa Arab · Seni Tari ·
Seni Music & Padura · Ketarunaan · Mutu Otomotif Club TKR · Mutu Otomotif Club TAB · Robotic ·
Photo/Videography

(27 kegiatan.)

### 1.5 Halaman yatim (ada di sitemap, TIDAK di navigasi) — 23

| URL | lastmod | Status isi |
|---|---|---|
| `/home/` | 2018-09-02 | duplikat beranda |
| `/farmasi/` | 2019-07-16 | jurusan versi lama |
| `/keperawatan/` | 2019-07-16 | jurusan versi lama |
| `/kelas-rsbi-smk-muhammadiyah-7-gondanglegi/` | 2019-09-05 | program mati (RSBI dibubarkan MK 2013) |
| `/kelas-entrepreneur-smk-muhammadiyah-7-gondanglegi/` | 2019-09-05 | usang |
| `/kelas-smk-4-tahun-smk-muhammadiyah-7-gondanglegi/` | 2019-09-05 | usang |
| `/welcome-statement-kepala-sekolah/` | 2019-09-11 | sambutan versi EN |
| `/insan-medika-institute-smk-mutu-gondanglegi/` | 2019-09-11 | usang |
| `/energi-alternatif-smk-mutu-gondanglegi/` | 2019-09-11 | usang |
| `/perpustakaan-smk-muhammadiyah-7-gondanglegi/` | 2019-09-11 | ada isi |
| `/business-center-smk-mutu-gondanglegi/` | 2019-09-11 | ada isi |
| `/international-partnership-smk-mutu-gondanglegi/` | 2019-09-18 | ada isi |
| `/prestasi-reputasi-smk-mutu-gondanglegi/` | 2019-09-18 | ada isi |
| `/yamaha-motor-institute-smk-mutu-gondanglegi/` | 2019-09-18 | digantikan `/kelas-yamaha/` |
| `/astra-daihatsu-motor-smk-mutu-gondanglegi/` | 2019-09-18 | digantikan `/kelas-daihatsu/` |
| `/samsung-tech-institute-smk-mutu-gondanglegi/` | 2019-09-18 | digantikan `/kelas-samsung/` |
| `/lembaga-sertifikasi-profesi-smk-mutu-gondanglegi/` | 2019-09-21 | LSP — ada isi |
| `/profil-smk-muhammadiyah-7-gondanglegi/` | 2024-07-11 | **ISI PROFIL PALING LENGKAP** |
| `/smk-muhammadiyah-7-gondanglegi-sambutan-kepala-sekolah-bahasa-indonesia/` | 2024-07-11 | **KOSONG** (judul saja) |
| `/bursa-kerja-khusus-bkk-smk-mutu-muhammadiyah-7-gondanglegi/` | 2024-10-18 | **KOSONG** (judul saja) |
| `/boarding-school-smk-muhammadiyah-7-gondanglegi/` | 2025-04-25 | **ISI LENGKAP** |
| `/internasional-class/` | 2025-05-09 | belum diverifikasi |
| `/elementor-9602/` | 2025-05-19 | sampah page-builder |

Plus `/perpustakaan/` + 7 halaman layanan perpustakaan (2024-12-03, tidak terarsip):
`/layanan-sirkulasi/` · `/layanan-referensi/` · `/silang-layan/` · `/layanan-baca-ditempat/` ·
`/layanan-penelusuran/` · `/layanan-pendidikan-pemustaka/` · `/layanan-bimbingan-literasi-informasi/`

### 1.6 Arsip pembelajaran daring COVID — 50 halaman

46 × `/materi-tugas-terstruktur-kelas-*/` (Maret 2020) ·
2 × `/link-remidial-pas-genap-2019-2020-kelas-*/` (Juni 2020) ·
2 × `/materi-webinar-fgm*/` (Oktober 2020)

### 1.7 Taksonomi pos — 8 kategori

`berita` · `berita-pendidikan-terkini` · `bkk` · `dakwah-singkat` · `ekstra-kulikuler` ·
`galeri-kegiatan` · `ppdb` · `prestasi` — base permalink `/smkmutu/`.
Volume pos: ribuan URL terarsip (2013–2026); mayoritas repost berita pendidikan nasional, bukan
kabar sekolah.

### 1.8 Custom post type staf — 13 profil

`/wps-members/` + Munali · Martono S.T. · Ahmad Muhtadi S.Pd. · Sunantri S.T. ·
Dian Ermayanti S.Pd. · Drs. Alip Supriyadi M.M. · M. Imam Ma'ruf S.Kep.Ners ·
Andri Fakhrurizal S.Kom. · Mohammad Ghozali S.Pd. · Silvia Rachman M.Pd. · Ari Damayanti S.E. ·
Termiantono Yogidarso S.Or. M.Pd. · Muhammad Amsori M.Pd.
**Jabatan masing-masing belum terverifikasi** (halaman `/wps-members/` tidak terarsip).

### 1.9 REKAP

| Jenis | Jumlah |
|---|---|
| Halaman WordPress (page-sitemap) | **158** |
| Kategori pos | 8 |
| Profil staf (CPT) | 13 |
| Pos | ribuan |
| **Total halaman lama** | **179 + arsip pos** |

---

## 2. HALAMAN RUSAK / KOSONG DI SITUS LAMA (temuan)

| Halaman | Masalah |
|---|---|
| `/profil-sekolah-smk-mutu-gondanglegi/` | **404** — padahal item menu utama "Profil Sekolah" |
| `/struktur-organisasi/` | **404** — padahal ada di menu |
| `/profile-smk-mutu/` | Halaman berisi **template toko online** (kategori "Fashion & Aksesoris", "Live Chat", "LACAK PESANAN"). Muncul 2× di menu |
| `/kepemimpinan/`, `/kelas-industri/`, `/kelas-ut/`, `/kelas-daihatsu/`, `/kelas-yamaha/`, `/excellence-class/`, `/pt-hpi/` | Template landing belum jadi, isi **"Lorem ipsum"** + testimoni fiktif ("Sophie Leonard, CEO shark") |
| `/smk-muhammadiyah-7-gondanglegi-sambutan-kepala-sekolah-bahasa-indonesia/` | Kosong — hanya judul + tombol share |
| `/bursa-kerja-khusus-bkk-smk-mutu-muhammadiyah-7-gondanglegi/` | Kosong — hanya judul |
| `/elementor-9602/` | Sampah page-builder, terindeks di sitemap |
| BKK & Perpustakaan | Bukan halaman sekolah — link keluar ke `wordpress.com` gratisan |

**Implikasi:** situs lama tidak punya konten untuk Kepemimpinan, Struktur Organisasi, Kelas
Industri, Sambutan, dan BKK. Konten itu harus diminta ke sekolah — **tidak boleh dikarang**.

---

## 3. HALAMAN YANG TIDAK PERNAH ADA DI SITUS LAMA

| Target navigasi | Status di situs lama |
|---|---|
| **Akreditasi** | Tidak ada halaman. Hanya kalimat di `/profil-smk-muhammadiyah-7-gondanglegi/`: "Semua kompetensi keahlian tersebut telah terakreditasi A dari Badan Akreditasi Nasional (BAN)." |
| **PKL** | Tidak ada halaman. Hanya pos (magang, rekrutmen, PT Liftech, dsb.) |
| **Alumni** | Tidak ada halaman. Hanya pos (`kisah-alumni-series-*`, `data-alumni-dan-siswa-bekerja-ke-jepang`) |
| **Kontak** | Tidak ada halaman. `/contact-info/` = **404**. Data kontak hanya di footer |
| **Pengumuman** | Tidak ada kategori terpisah; melebur di `berita` dan `ppdb` |
| **Guru & Tendik** | `/guru-karyawan/` ada di menu tapi tidak terarsip — isi tidak diketahui |

---

## 4. KONFLIK DATA — HARUS DIKONFIRMASI KE SEKOLAH

| # | Konflik | Sumber A | Sumber B | Rekomendasi |
|---|---|---|---|---|
| 1 | Jumlah jurusan | `/program-keahlian/` (2024-07): "**13** kompetensi keahlian" | Menu 2026 + landing: "Terdapat **14** pilihan konsentrasi keahlian" (14 link) | Pakai **14** (lebih baru; Mekatronika dibuat 2024-09-03). Repo sekarang baru 13 — **Mekatronika hilang** |
| 2 | Alamat Kampus II | Footer 2026: **Jl. Singajaya No.43** | Halaman PPDB: **Jl. Singajaya No. 30**; Profil: "Jalan Singajayan" | Tampilkan versi footer (paling baru). Tandai perlu konfirmasi |
| 3 | Nama jurusan MPK | Menu resmi: **Manajemen Perkantoran** | Slug: `administrasi-perkantoran`; tabel prestasi 2023: **OTKP** | Pakai "Manajemen Perkantoran" |
| 4 | Sertifikasi ISO | Misi resmi: "Sistem Manajemen Mutu **ISO 9001-2008**" | Landing: "Sertifikasi **ISO DQS 9001:2018**" | Kutip Misi apa adanya; klaim ISO terpisah pakai 9001:2018 |
| 5 | Nomor SK pendirian | "SK Mendiknas RI No **23428/MPK/74**, Tanggal **24/07/1994**" | — | Akhiran `/74` vs tahun 1994 janggal. Tulis apa adanya, tandai perlu konfirmasi |
| 6 | Jumlah siswa | "kurang lebih **2.300 siswa**" (arsip 2024) | — | Pakai + tahun data, jangan sebut "saat ini" |
| 7 | Nama jurusan DKV | Menu: **Desain Komunikasi Visual** | Slug `multimedia`; tabel prestasi: "DKV" | Pakai DKV |

Belum ditemukan pertentangan dengan Kemendikdasmen — data Dapodik/NPSN belum dibuka pada sprint ini.

---

## 5. MAPPING LAMA → BARU

### 5.1 Dipertahankan (halaman lama punya isi, dipindah apa adanya)

| Lama | Baru | Catatan |
|---|---|---|
| `/` | `/` | |
| `/profil-smk-muhammadiyah-7-gondanglegi/` | `/tentang/profil` | Sumber utama sejarah + fasilitas |
| `/visi-misi/` | `/tentang/visi-misi` | Visi, 5 Misi, 8 Tujuan — verbatim |
| `/program-keahlian/` | `/program/jurusan` | Narasi sejarah jurusan |
| 14 halaman jurusan | `/program/jurusan/[slug]` | |
| `/prestasi-nasional/` | `/program/prestasi` | Tabel data siswa |
| `/ppdb-smk-mutu-gondanglegi-2020-2021/` | `/spmb` | Gelombang, syarat, biaya, kontak panitia |
| `/form-ppdb-tahun-pelajaran-2026-2027/` | `/spmb/daftar` | |
| `/boarding-school-smk-muhammadiyah-7-gondanglegi/` | `/program/boarding-school` | Visi/Misi/Tujuan boarding |
| `/lembaga-sertifikasi-profesi-smk-mutu-gondanglegi/` | `/layanan/lsp` | LSP P1 |
| `/business-center-smk-mutu-gondanglegi/` | `/fasilitas#business-center` | |
| `/perpustakaan-smk-muhammadiyah-7-gondanglegi/` + `/perpustakaan/` + 7 layanan | `/layanan/perpustakaan` | Digabung |
| 27 halaman ekskul | `/program/ekstrakurikuler` (satu halaman, 26 entri) | |
| `/kelas-industri/` + 7 kelas | `/program/kelas-industri` | Isi lama Lorem ipsum → butuh konten baru |
| `/smkmutu/berita/` | `/berita` | |
| `/smkmutu/galeri-kegiatan/` | `/galeri` | |
| `/smkmutu/bkk/` | `/layanan/bkk` (feed) | |
| `/e-paper*/` (4) | `/e-magazine` | |
| Footer alamat/telp | `/kontak` + footer | |

### 5.2 Digabung

| Lama (banyak) | Baru (satu) |
|---|---|
| `/profil-sekolah-.../` (404) + `/profil-smk-muhammadiyah-7-.../` + `/profile-smk-mutu/` (rusak) + `/home/` | `/tentang/profil` |
| `/sambutan-kepala-sekolah/` + `/smk-...-sambutan-...-bahasa-indonesia/` + `/welcome-statement-kepala-sekolah/` | `/tentang/sambutan` |
| `/prestasi-internasional/` + `/prestasi-nasional/` + `/prestasi-reputasi-.../` + `/smkmutu/prestasi/` | `/program/prestasi` (filter tingkat) |
| `/perpustakaan/` + `/perpustakaan-smk-muhammadiyah-7-.../` + 7 `layanan-*` | `/layanan/perpustakaan` |
| `/yamaha-motor-institute-.../` + `/kelas-yamaha/` + `/teknik-bisnis-sepeda-motor/` | `/program/kelas-industri#yamaha` |
| `/astra-daihatsu-motor-.../` + `/kelas-daihatsu/` + `/teknik-kendaraan-ringan-dan-ototronik/` | `/program/kelas-industri#daihatsu` |
| `/samsung-tech-institute-.../` + `/kelas-samsung/` + `/teknik-komputer-jaringan-dan-telekomunikasi/` | `/program/kelas-industri#samsung` |
| `/kelas-ut/` + `/teknik-alat-berat/` | `/program/kelas-industri#united-tractors` |
| `/kelas-panasonic/` + `/teknik-instalasi-tenaga-listrik/` | `/program/kelas-industri#panasonic` |
| `/kelas-ikatan-dinas/` + `/pt-hpi/` | `/program/kelas-industri#ikatan-dinas` |
| `/excellence-class/` + `/ilc/` + `/internasional-class/` | `/program/kelas-industri#excellence` |
| `/farmasi/` + `/keperawatan/` (2019) | jurusan terkait |
| `/smkmutu/berita/` + `/smkmutu/berita-pendidikan-terkini/` + `/smkmutu/dakwah-singkat/` | `/berita` (satu arsip, berkategori) |

### 5.3 Dipindahkan (berpindah induk)

| Halaman | Dari | Ke |
|---|---|---|
| Jurusan / Konsentrasi Keahlian | sub-sub "Program > Konsentrasi Keahlian" | **Program > Jurusan** (naik satu tingkat) |
| Prestasi | menu top-level sendiri | **Program > Prestasi** |
| Fasilitas | menu top-level sendiri | **Tentang > Fasilitas** (link cepat dari beranda) |
| BKK | sub-item "Fasilitas", link eksternal | **Layanan > BKK** (halaman internal) |
| Perpustakaan | sub-item "Fasilitas", link eksternal | **Layanan > Perpustakaan** (halaman internal) |
| Sambutan Kepala Sekolah | sub "Profil Sekolah" | **Tentang > Sambutan Kepala Sekolah** |
| Boarding School | halaman yatim | **Program > Boarding School** |
| LSP | halaman yatim | **Layanan > LSP** |
| E-Magazine | menu top-level | **Layanan > E-Magazine** |
| Galeri Kegiatan | menu top-level | **Galeri** (top-level, tetap) |

### 5.4 Dihapus + alasan

| Halaman | Jml | Alasan hapus |
|---|---|---|
| `/materi-tugas-terstruktur-kelas-*/` | 46 | Materi daring Maret 2020, sudah tidak dipakai |
| `/link-remidial-pas-genap-2019-2020-*/` | 2 | Link remidial 2020, mati |
| `/materi-webinar-fgm*/` | 2 | Webinar Okt 2020, selesai |
| `/kelas-rsbi-smk-muhammadiyah-7-gondanglegi/` | 1 | RSBI dibubarkan Mahkamah Konstitusi 2013 — program tidak ada |
| `/kelas-entrepreneur-.../`, `/kelas-smk-4-tahun-.../` | 2 | 2019, tidak muncul di menu/program manapun sejak itu |
| `/insan-medika-institute-.../`, `/energi-alternatif-.../` | 2 | 2019, tidak ada jejak aktif |
| `/elementor-9602/` | 1 | Sampah page-builder |
| `/profile-smk-mutu/` | 1 | Isi = template toko online, bukan konten sekolah |
| `/home/` | 1 | Duplikat beranda |
| `/profil-sekolah-smk-mutu-gondanglegi/`, `/struktur-organisasi/`, `/contact-info/` | 3 | Sudah 404 di situs lama |
| `/farmasi/`, `/keperawatan/` (2019) | 2 | Duplikat halaman jurusan versi baru |
| `/en/` (Transposh) | 1 | Terjemahan mesin, kualitas tidak terkontrol |
| `/smkmutu/berita-pendidikan-terkini/` | 1 kategori | Isi = repost berita nasional (Detik/Kompas), bukan konten sekolah — arsip dipensiunkan, tidak dimigrasi |
| **Total** | **~65** | |

> Tidak ada halaman dihapus karena "jelek". Semua yang punya isi asli dipertahankan atau digabung.

### 5.5 Diganti nama

| Lama | Baru | Alasan |
|---|---|---|
| PPDB | **SPMB** | Nomenklatur nasional per 2025 |
| Konsentrasi Keahlian | **Jurusan** | Istilah yang dicari calon siswa |
| Guru & Karyawan | **Guru & Tendik** | Istilah baku Kemendikdasmen |
| Kepemimpinan | **Staf Kepemimpinan** | |
| Galeri Kegiatan | **Galeri** | |
| E-Magazine / E-Paper (4 nama) | **E-Magazine** | Satu nama |
| Visi Misi & Tujuan | **Visi & Misi** | Tujuan tetap di dalam halaman |

---

## 6. SITEMAP FINAL

```
/                                   Beranda
/tentang                            Tentang (hub)
  /tentang/profil                   Profil Sekolah
  /tentang/sambutan                 Sambutan Kepala Sekolah      [KONTEN PENDING]
  /tentang/visi-misi                Visi & Misi (+ Tujuan)
  /tentang/struktur-organisasi      Struktur Organisasi          [KONTEN PENDING]
  /tentang/kepemimpinan             Staf Kepemimpinan            [13 nama, jabatan PENDING]
  /tentang/guru-tendik              Guru & Tendik                [KONTEN PENDING]
  /tentang/akreditasi               Akreditasi                   [hanya "Terakreditasi A (BAN)"]
/program                            Program (hub)
  /program/jurusan                  Jurusan — 14
  /program/jurusan/[slug]           Detail jurusan (14 halaman)
  /program/kelas-industri           Kelas Industri — 7 mitra     [KONTEN PENDING]
  /program/boarding-school          Boarding School
  /program/ekstrakurikuler          Ekstrakurikuler — 27
  /program/prestasi                 Prestasi (Internasional + Nasional + Regional)
/layanan                            Layanan (hub)
  /layanan/bkk                      Bursa Kerja Khusus           [KONTEN PENDING]
  /layanan/pkl                      PKL                          [KONTEN PENDING]
  /layanan/perpustakaan             Perpustakaan (+ 7 layanan)
  /layanan/alumni                   Alumni                       [KONTEN PENDING]
  /layanan/lsp                      LSP P1
  /layanan/e-magazine               E-Magazine
/spmb                               SPMB (hub)
  /spmb/daftar                      Formulir pendaftaran
/fasilitas                          Fasilitas                    [KONTEN PENDING]
/berita                             Berita & Pengumuman
  /berita/[slug]                    Detail berita
/galeri                             Galeri Kegiatan
/kontak                             Kontak (Kampus I & II)
```

**32 rute** (belum termasuk 14 detail jurusan + detail berita).

---

## 7. NAVIGASI FINAL

```
Home
Tentang ▾    Profil Sekolah · Sambutan Kepala Sekolah · Visi & Misi ·
             Struktur Organisasi · Staf Kepemimpinan · Guru & Tendik · Akreditasi
Program ▾    Jurusan · Kelas Industri · Ekstrakurikuler · Prestasi
Layanan ▾    Bursa Kerja Khusus (BKK) · PKL · Perpustakaan · Alumni
SPMB         (tombol aksi)
```

Di luar menu utama (footer + kanal langsung, karena tidak ada di target navigasi tapi kontennya
nyata dan tetap dibutuhkan): **Fasilitas** · **Berita** · **Galeri** · **Kontak** ·
**Boarding School** · **LSP** · **E-Magazine**.

Footer:
- Kolom 1 — Tentang (7 link)
- Kolom 2 — Program (4 link) + Layanan (4 link)
- Kolom 3 — Berita · Galeri · Fasilitas · E-Magazine · Boarding School · LSP
- Kolom 4 — Kampus I & II (alamat lengkap), Telp (0341) 879370, email `info@smkmutumalang.sch.id`, WhatsApp

---

## 8. STATUS KONTEN & KEPUTUSAN RUTE

| Kategori | Halaman |
|---|---|
| **Konten lengkap dari situs lama** | Profil · Visi & Misi · Jurusan (14 nama + kode) · Prestasi (tabel) · SPMB · Boarding School · Ekstrakurikuler (27 nama) · **Fasilitas** (inventaris verbatim dari halaman profil) |
| **Sebagian** | Akreditasi (1 kalimat) · Staf Kepemimpinan (13 nama, jabatan kosong) · Perpustakaan (8 nama layanan, deskripsi kosong) · LSP · Kelas Industri (7 mitra, deskripsi kosong) |
| **Nol sumber — rute DITUNDA** | Sambutan Kepala Sekolah · Struktur Organisasi · Guru & Tendik · BKK · PKL · Alumni |

Aturan tetap: field tanpa sumber → **"Sedang diverifikasi"**, bukan karangan.

### Keputusan: enam rute ditunda

Keenam halaman di baris terakhir **tidak dibuat rutenya dan tidak dipasang di
navigasi** sampai sekolah mengirim materinya. Alasannya bukan malas — situs lama
benar-benar tidak punya konten apa pun untuk keenamnya (§2), sehingga membuat
rutenya sekarang hanya menghasilkan halaman kosong dan link mati di menu.

Menambahkan keenam rute nanti **bukan pelanggaran lock** — posisinya di hierarki
sudah ditetapkan di §6 dan §7, tinggal diaktifkan. Yang dikunci adalah struktur,
bukan urutan pengerjaan.

Kebutuhan data agar keenamnya bisa aktif:

| Halaman | Yang diminta ke sekolah |
|---|---|
| Sambutan Kepala Sekolah | Nama & jabatan kepala sekolah, teks sambutan, foto |
| Struktur Organisasi | Bagan organisasi terbaru |
| Guru & Tendik | Daftar guru & tenaga kependidikan + mata pelajaran/unit |
| BKK | Layanan BKK, alur penyaluran kerja, daftar mitra perekrut |
| PKL | Alur PKL, daftar DUDI mitra, jadwal per jurusan |
| Alumni | Data alumni, kisah lulusan, jalur ikatan alumni |
| Staf Kepemimpinan | Jabatan untuk 13 nama yang sudah ada |
| Detail 14 jurusan | Kompetensi, alat praktik, sertifikasi, profil kerja lulusan |

---

## 9. IMPLEMENTASI YANG SUDAH MASUK KODE

- `types/index.ts` — `Major` bertambah field `code`.
- `lib/data/majors.ts` — **14 jurusan** (Mekatronika ditambahkan), berkode, urutan
  mengikuti menu resmi sekolah.
- `lib/data/navigation.ts` — navigasi final (§7); enam item tertunda didokumentasikan
  di komentar file, bukan dihapus diam-diam. `searchIndex` kini menurunkan entri
  jurusan langsung dari `majors`.
- `lib/data/school-record.ts` — **file baru**: seluruh fakta hasil crawl dengan URL
  arsip per blok (identitas, kampus, fasilitas, visi-misi-tujuan, boarding, kelas
  industri, ekstrakurikuler, SPMB, roster kepemimpinan, layanan perpustakaan).
- PPDB → **SPMB** di seluruh teks antarmuka.
- **Klaim tanpa sumber dihapus**: tanggal "Gelombang 2 dibuka hingga 31 Agustus 2026"
  (announcement bar, hero, CTA banner, metadata `/admissions`) dan daftar syarat
  pendaftaran karangan. Diganti data resmi tahun ajaran 2025/2026 — lengkap dengan
  label tahunnya dan peringatan terbuka bahwa jadwal berjalan belum diumumkan.
- `SK Mendikbud` → `SK Mendiknas` agar cocok dengan teks sumber.
- Daftar jurusan (beranda + `/jurusan`) didesain ulang: baris berkode, bukan grid
  kartu identik.
