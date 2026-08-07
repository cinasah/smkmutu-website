# UX_GUIDELINES.md — Perilaku antarmuka

Pemilik tunggal untuk **navigasi, arsitektur informasi, form, dan state**.
Bentuk visual komponen ada di `COMPONENT_SYSTEM.md`; syarat aksesibilitas ada di
`ACCESSIBILITY.md`.

---

## 1. Arsitektur informasi

### Masalah IA saat ini

Navigasi sekarang menyajikan **"Boarding School"** dan **"SMK Muhammadiyah 7"**
sebagai dua *jenjang pendidikan* sejajar (`lib/data/navigation.ts:61-76`).
Ini salah secara faktual dan membingungkan: boarding adalah pilihan akomodasi di
dalam SMK, bukan jenjang.

Lebih serius, **tidak ada halaman "Jurusan"** — keputusan terbesar yang diambil
calon siswa SMK, dan item yang secara eksplisit diminta brief lomba.

### Struktur yang direkomendasikan

Navigasi diorganisasi menurut **keputusan pengunjung**, bukan struktur organisasi
sekolah.

```
Beranda
Jurusan            → 10 kompetensi keahlian, dikelompokkan 3 bidang
                     (setiap jurusan punya halaman sendiri)
Profil             → Tentang · Visi & Misi · Pimpinan · Fasilitas · Prestasi
Kehidupan Siswa    → Keseharian · Boarding School · Ekstrakurikuler · Galeri
PPDB               → Alur & Syarat · Jadwal · Biaya · Formulir · FAQ
Industri & Karier  → Kerja Sama Industri · PKL · BKK (Bursa Kerja) · Lulusan
Produk Sekolah     → Unit produksi / BLUD
Kabar              → Berita · Agenda
Kontak
```

Delapan item tingkat atas. Tiga di antaranya (Industri & Karier, Produk Sekolah,
PPDB sebagai bagian penuh) tidak ada sekarang dan merupakan deliverable lomba.

### Aturan IA

- **Maksimal 8 item tingkat atas**, maksimal 2 tingkat kedalaman.
- **Setiap item nav mengarah ke halaman nyata.** Tidak ada yang hanya membuka menu.
  Saat ini "Tentang", "Akademik", dan "Informasi" hanya pemicu dropdown — di
  mobile mereka menjadi akordeon tanpa tujuan.
- **Label memakai kata pengunjung**, bukan kata sekolah. "Jurusan" bukan
  "Kompetensi Keahlian" di nav (nama resmi dipakai di dalam halaman).
- **Tidak ada kontrol yang tidak berfungsi.** Language switcher "English — SEGERA"
  (`navbar.tsx:284-289`) harus dihapus sampai i18n benar-benar ada.

---

## 2. Navigasi

### Desktop

- Mega menu **hanya untuk item dengan >4 anak**. Sisanya dropdown sederhana atau
  tautan langsung.
- **Buka dengan klik, bukan hover.** Hover-to-open saat ini
  (`navbar.tsx:104-105`) tidak punya niat/delay — menyapu mouse melintasi nav
  membuka dan menutup panel beruntun. Klik juga menyamakan perilaku desktop
  dan sentuh.
- Tutup pada: Escape, klik di luar, **focusout**, dan perpindahan rute.
  `focusout` tidak ditangani sekarang — menu tetap terbuka saat pengguna keyboard
  keluar dari panel.
- Panel butuh `id`, dan tombol pemicu butuh `aria-controls` yang menunjuknya.

### Mobile

Ini kegagalan terbesar navigasi saat ini. Drawer mobile
(`navbar.tsx:402`) memakai `columns.flatMap(...)` sehingga **judul kolom dan
deskripsi link dibuang**. Pengguna mobile — mayoritas orang tua di Malang —
mendapat navigasi yang jauh lebih miskin.

Aturan:
- **Paritas informasi.** Drawer mempertahankan judul kelompok dan deskripsi.
- Breakpoint drawer turun dari `xl` (1280 px) ke `lg` (1024 px) — tablet saat ini
  mendapat mega menu yang terlalu sempit.
- CTA "Daftar PPDB" **selalu terlihat**, tidak `hidden sm:block`
  (`navbar.tsx:295`).
- Target sentuh ≥44×44 px.
- Drawer mengunci scroll body (`useLockBody` sudah ada — benar) dan mengembalikan
  fokus ke tombol hamburger saat ditutup.

### Header

- `.glass` pada header `fixed` diganti **latar solid** saat scroll.
  `backdrop-filter` pada elemen selebar viewport yang selalu ada adalah salah satu
  penyebab jank paling umum di Android (`UI_AUDIT.md` §5.2).
- Tinggi header + announcement bar (≈118 px) dikompensasi dengan
  `scroll-margin-top: 8rem` pada target anchor (`COLOR_SYSTEM.md` §5).
- Announcement bar harus **dapat ditutup**, dan pilihannya diingat. Bar yang tidak
  bisa ditutup memakan ruang vertikal permanen di mobile.

---

## 3. Pencarian

Pencarian saat ini (`navbar.tsx:419-477`) memfilter 18 entri statis. Itu sah untuk
situs sekecil ini dan tidak perlu diganti mesin pencari. Perbaikan yang dibutuhkan:

- Pintasan `Ctrl/⌘ + K`, ditampilkan sebagai petunjuk di dalam input.
- Navigasi hasil dengan `↑` `↓` `Enter`; `Escape` menutup.
- `role="combobox"` + `aria-expanded` + `aria-activedescendant` pada input, hasil
  sebagai `role="listbox"`/`option`.
- Umumkan jumlah hasil lewat `aria-live="polite"`: "7 hasil ditemukan".
- Perluas indeks agar mencakup **10 halaman jurusan** dan berita.

---

## 4. Formulir

### Prinsip

Form PPDB adalah halaman terpenting di situs ini secara komersial. Ia meminta data
pribadi anak di bawah umur dan saat ini **membuangnya**
(`admission-form.tsx:24-28`) sambil menjanjikan "Tim PPDB akan menghubungi Anda
dalam 1×24 jam". Ini harus diperbaiki sebelum apa pun yang lain.

### Aturan

1. **Label selalu terlihat.** Placeholder bukan label — ia hilang saat mengetik.
   Implementasi `field.tsx` saat ini sudah memakai label eksplisit — pertahankan.
2. **Tandai yang opsional, bukan yang wajib**, bila mayoritas wajib. Mengurangi
   kebisingan visual tanda bintang.
3. **Validasi saat blur, bukan saat mengetik.** Validasi per-ketikan menghukum
   pengguna yang belum selesai. React Hook Form: `mode: "onTouched"`.
4. **Pesan error spesifik dan menyembuhkan.**
   ❌ "Format tidak valid"
   ✅ "Nomor WhatsApp diawali 08 atau +62, tanpa spasi"
5. **Satu kolom.** Grid 2 kolom saat ini (`admission-form.tsx:53,69,90,107`)
   memaksa mata melompat zig-zag; di mobile ia runtuh jadi satu kolom, jadi tidak
   ada yang hilang dengan menyederhanakannya.
6. **`autocomplete` yang benar** pada setiap field. Sudah ada untuk name/email/tel
   — tambahkan untuk sisanya.
7. **`inputmode="numeric"`** pada nomor telepon agar keypad ponsel benar.
8. **Simpan draf ke `sessionStorage`.** Orang tua mengisi form ini di ponsel sambil
   melakukan hal lain; kehilangan isian karena telepon masuk adalah kegagalan nyata.
9. **Jangan pernah menonaktifkan tombol submit.** Biarkan aktif; saat ditekan,
   fokuskan ke error pertama. Tombol nonaktif tidak menjelaskan apa yang kurang.
10. **Konfirmasi harus punya isi**: nomor referensi, ringkasan yang dikirim,
    langkah berikutnya dengan tanggal, dan cara menghubungi jika tidak ada kabar.
11. **Kirim tanda terima email/WhatsApp.** Tanpa ini, pengguna tidak punya bukti.

### Privasi

Wajib sebelum form aktif:
- Halaman kebijakan privasi sungguhan. Saat ini `footer.tsx:151` menautkan
  "Kebijakan Privasi" ke `/faq` — menyesatkan.
- Pernyataan eksplisit: data apa yang dikumpulkan, untuk apa, disimpan berapa lama,
  siapa yang bisa mengakses.
- Checkbox persetujuan tidak boleh tercentang otomatis.
- HTTPS wajib; transport dan penyimpanan terenkripsi.

---

## 5. State

Setiap tampilan data harus mendefinisikan lima state. Situs saat ini hanya punya
satu (`loading.tsx` hanya di `/news`, tidak ada `error.tsx` sama sekali).

| State | Aturan |
| --- | --- |
| **Loading** | Skeleton yang meniru tata letak akhir, bukan spinner. Muncul hanya jika >300 ms. |
| **Kosong** | Jelaskan kenapa kosong dan apa yang bisa dilakukan. "Belum ada lowongan aktif. Berlangganan agar dapat kabar." |
| **Error** | Bahasa manusia + tindakan pemulihan + jalur kontak. Jangan pernah menampilkan kode error mentah. |
| **Sebagian** | Jika satu bagian gagal, sisanya tetap tampil. Halaman jurusan tidak boleh mati karena widget berita gagal. |
| **Terisi** | Normal. |

Tambahkan `error.tsx` di root dan pada rute yang mengambil data eksternal.

---

## 6. Perilaku responsif

Breakpoint mengikuti default Tailwind. Aturan:

- **Rancang pada 360 px dulu.** Bukan 375. Banyak Android di Indonesia 360 px.
- **Tidak ada konten yang hilang di mobile.** Yang boleh berubah hanyalah tata
  letak dan progressive disclosure. Pelanggaran saat ini: proof chip hero
  (`hero.tsx:139` `hidden lg:block`) dan CTA pendaftaran (`navbar.tsx:295`).
- **Tidak ada informasi yang hanya muncul saat hover.** Sentuh tidak punya hover.
  Pelanggaran: kutipan guru (`cards.tsx:122`) dan deskripsi fasilitas
  (`cards.tsx:192`).
- Tabel data (jadwal PPDB, daftar lowongan) memakai `overflow-x: auto` dengan
  petunjuk visual, bukan memaksa layout runtuh.
- Uji pada 360×640, 390×844, 768×1024, 1280×800, 1920×1080.

---

## 7. Chatbot

Deliverable wajib lomba. Aturan perilaku (bentuk & pemuatan:
`HOMEPAGE_STRATEGY.md` §4):

- **Jangan pernah membuka sendiri.** Panel yang membuka otomatis adalah pola iklan
  dan langsung merusak kepercayaan.
- Ruang lingkup dibatasi konten situs. Ketika tidak tahu, katakan tidak tahu dan
  berikan nomor WhatsApp PPDB — jangan menebak biaya pendidikan.
- Tampilkan penafian bahwa ini asisten otomatis pada pesan pertama.
- Simpan riwayat dalam sesi saja; jangan minta data pribadi lewat chat.
- Rate limit di server. Chatbot yang dapat dipanggil tanpa batas adalah vektor
  biaya dan beban saat stress test.

---

## 8. Heuristik keputusan

Ketika ragu:

1. **Apakah ini mengurangi pertanyaan yang harus ditanyakan orang tua lewat
   telepon?** Jika ya, kerjakan.
2. **Apakah ini bekerja tanpa JavaScript?** Konten inti (jurusan, PPDB, kontak)
   harus terbaca meski JS gagal.
3. **Apakah ini bekerja dengan satu tangan di ponsel?** Kontrol utama di jangkauan
   ibu jari.
4. **Apakah ini bekerja bagi orang yang tidak akrab dengan web?** Tidak ada gestur
   tersembunyi, tidak ada ikon tanpa label.
5. **Apakah ini bekerja pada Fast 3G?** Jika butuh koneksi bagus, itu bukan fitur —
   itu penghalang.
