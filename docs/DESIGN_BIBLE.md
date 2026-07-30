# DESIGN_BIBLE.md — Konstitusi desain

Dokumen ini menjelaskan **kenapa**. Setiap dokumen spesialis lain
(`COLOR_SYSTEM`, `TYPOGRAPHY_GUIDE`, `MOTION_SYSTEM`, `COMPONENT_SYSTEM`,
`UX_GUIDELINES`) menjelaskan **bagaimana**, dan tunduk pada dokumen ini.

Jika sebuah aturan spesialis bertentangan dengan prinsip di sini, prinsip di sini
menang dan aturan itu harus diperbaiki.

---

## 1. Pernyataan posisi

> **SMK Mutu bukan sekolah yang berusaha terlihat mahal. SMK Mutu adalah sekolah
> yang membuktikan bahwa lulusannya bekerja.**

Situs ini punya satu pekerjaan: membuat orang tua di Malang Selatan yakin bahwa
menyekolahkan anaknya di SMK Mutu adalah keputusan ekonomi dan moral yang benar —
lalu memudahkan mereka mendaftar.

Semua keputusan estetika adalah turunan dari pekerjaan itu. Tidak ada keindahan
yang berdiri sendiri di proyek ini.

---

## 2. Tiga penonton, satu situs

Desain harus melayani tiga orang yang berbeda tanpa mengkhianati satu pun.

**Bu Sri, 42, ibu calon siswa.** Ponsel Android Rp2 juta, jaringan 4G tidak
stabil, membuka situs jam 9 malam setelah anaknya tidur. Ia mencari: berapa
biayanya, jurusan apa yang ada, apakah lulusannya benar-benar kerja, dan apakah
sekolah ini menjaga agama anaknya. Ia tidak akan men-scroll 16 section. Ia tidak
peduli animasi.

**Rafi, 15, calon siswa.** Membandingkan tiga SMK di Instagram dan Google. Ia
ingin melihat apakah tempat ini terlihat seru dan apakah ia bisa membayangkan
dirinya di sana. Ia bereaksi terhadap wajah teman sebaya dan hal-hal yang terlihat
nyata, bukan terhadap stok foto.

**Pak Budi, 48, manajer HRD di kawasan industri Malang/Pasuruan.** Mencari SMK
untuk kerja sama PKL dan rekrutmen. Ia butuh: kompetensi apa yang diajarkan,
sertifikasi apa yang dipegang lulusan, siapa yang harus dihubungi, dan apakah
sekolah ini terorganisasi. Ia akan menilai profesionalisme sekolah dari situsnya
dalam 20 detik.

**Konsekuensi desain yang tidak bisa ditawar:**

- Bu Sri berarti **mobile-first bukan slogan** dan **performa adalah fitur
  aksesibilitas**, bukan optimasi. Lihat `PERFORMANCE_RULES.md`.
- Rafi berarti **fotografi dokumenter siswa nyata**, bukan render dan bukan
  gradien. Lihat `PHOTOGRAPHY_GUIDE.md`.
- Pak Budi berarti **jalur audiens ketiga yang saat ini tidak ada**: Kerja Sama
  Industri, BKK, dan data kompetensi yang bisa dibaca cepat.

Build saat ini dirancang untuk penonton keempat yang tidak ada: orang tua urban
kaya yang mencari *boarding school* internasional.

---

## 3. Enam prinsip

Prinsip P1–P6 diturunkan di `BENCHMARK_ANALYSIS.md` §5 dan berlaku penuh di sini.
Ringkas: **bukti sebelum kata sifat · struktur mengikuti keputusan pengunjung ·
manusia sebelum gedung · kurangi kosakata · umur panjang mengalahkan tren ·
kendala nyata adalah kendala desain.**

Tiga prinsip tambahan yang khusus untuk proyek ini:

**P7 — Kejujuran adalah fitur desain.**
Ketidakpastian ditampilkan, bukan disembunyikan di balik bahasa pemasaran.
"Kuota per jurusan sedang difinalisasi, hubungi panitia PPDB" lebih membangun
kepercayaan daripada angka yang dikarang. Konsekuensi teknisnya: layer data punya
konsep verifikasi kelas satu (`CONTENT_STRATEGY.md` §2), dan komponen tahu
bagaimana merender data yang belum terverifikasi tanpa berbohong.

**P8 — Situs ini harus bisa dirawat oleh guru, bukan hanya oleh tim lomba.**
Setelah 17 Oktober 2026 tim lomba bubar. Setiap abstraksi pintar yang tidak bisa
dijelaskan dalam dua menit kepada guru TJKT adalah utang yang akan gagal dibayar.
Ini alasan kuat untuk menolak kompleksitas — bukan alasan estetika, alasan
operasional.

**P9 — Setiap piksel harus bisa dipertanggungjawabkan ke satu kategori penilaian.**
Performa (40%), Kreativitas & Inovasi (25%), Copywriting & Business Digital (20%),
Presentasi (15%). Jika sebuah pekerjaan tidak memperkuat salah satunya dan juga
tidak melayani ketiga penonton di §2, pekerjaan itu tidak dikerjakan sekarang.

---

## 4. Karakter visual yang dituju

Kata-kata yang harus terasa saat orang membuka situs ini:

**Terampil · Terorganisasi · Membumi · Berwibawa · Hangat**

Kata-kata yang harus **tidak** terasa:

~~Mewah · Eksklusif · Futuristik · Playful · Korporat~~

Terjemahannya ke keputusan konkret:

| Terasa | Karena | Bukan karena |
| --- | --- | --- |
| **Terampil** | Foto tangan yang bekerja, alat nyata, hasil karya siswa | Ikon dan ilustrasi |
| **Terorganisasi** | Grid konsisten, tabel data yang rapi, informasi lengkap | Animasi halus |
| **Membumi** | Bahasa Indonesia langsung, nama tempat nyata, wajah lokal | Istilah Inggris |
| **Berwibawa** | Tipografi disiplin, ruang putih, tidak berteriak | Gradien dan bayangan |
| **Hangat** | Warna hangat pada aksen, foto candid, nada bicara manusia | Emoji dan warna pastel |

### Anti-pola yang secara eksplisit dilarang

Berikut ini ada di build saat ini dan harus hilang. Alasannya bukan selera —
semuanya melanggar P4, P5, atau P6.

1. **Glassmorphism** pada elemen `fixed`/scroll. Mahal di GPU (P6), sangat khas
   2021 (P5).
2. **Blob gradien blur** sebagai dekorasi latar. Tidak membawa informasi (P1),
   generik (§5).
3. **Underline SVG tulis tangan** di bawah judul.
4. **Angka besar yang menghitung naik** untuk data yang tidak diverifikasi (P1, P7).
5. **Kartu identik dengan `hover:-translate-y`** untuk semua jenis konten (P4).
6. **Section bergaris putih/abu bergantian** sebagai pengganti hierarki nyata.
7. **Animasi infinite** lebih dari satu di seluruh situs (P6).
8. **Istilah Inggris untuk hal berbahasa Indonesia**: "Learning Commons",
   "Sport Center", "Global Classroom".

---

## 5. Bagaimana kita menghindari terlihat dihasilkan AI

Ini kekhawatiran yang sah dan spesifik — dan build saat ini memang terlihat begitu.
Diagnosisnya lengkap di `UI_AUDIT.md` §3. Penawarnya ada empat, dan semuanya
tentang **kekhususan**:

1. **Kekhususan konten.** "Bengkel Teknik Kendaraan Ringan dengan 6 unit engine
   stand dan 2 car lift" mengalahkan "Fasilitas modern dan lengkap". Detail yang
   tidak bisa dikarang adalah bukti bahwa manusia yang tahu tempat itu menulisnya.

2. **Kekhususan visual.** Foto satu bengkel nyata di Gondanglegi, dengan
   pencahayaan aslinya dan dindingnya yang sebenarnya, tidak dapat dihasilkan oleh
   siapa pun yang tidak ada di sana. Gradien dapat.

3. **Asimetri yang disengaja.** Situs yang dihasilkan mesin simetris dan seragam:
   grid 3 kolom, kartu sama tinggi, spacing sama di mana-mana. Komposisi manusia
   memberi bobot berbeda pada hal berbeda. Satu prestasi utama boleh mengambil
   setengah layar; delapan lainnya boleh menjadi daftar teks.

4. **Ketidaksempurnaan yang jujur.** Menampilkan "Data akreditasi per jurusan
   sedang diperbarui" adalah sinyal manusia. Situs yang setiap slotnya terisi rapi
   dengan konten yang sama panjangnya adalah sinyal template.

---

## 6. Hierarki keputusan

Ketika dua kebutuhan bertabrakan, urutan ini menyelesaikannya:

```
1. Kebenaran faktual        ─ tidak pernah dikompromikan
2. Aksesibilitas & keamanan ─ dikompromikan hanya dengan alasan tertulis
3. Performa                 ─ 40% nilai final; menang atas estetika
4. Kejelasan & kegunaan     ─ menang atas orisinalitas
5. Orisinalitas visual      ─ menang atas kenyamanan implementasi
6. Kecepatan implementasi   ─ terakhir
```

Contoh penerapan: hero video kampus akan meningkatkan orisinalitas (5) tetapi
merusak performa (3). Ditolak. Foto hero AVIF 80 KB dengan `priority` menang di
kedua sumbu.

Contoh kedua: memperbaiki kontras eyebrow dari 2,97:1 ke 4,88:1 sedikit mengubah
nuansa emas yang "hangat". Aksesibilitas (2) menang atas estetika (5). Tidak ada
diskusi.

---

## 7. Bagaimana dokumen ini dipakai dalam review

Setiap perubahan desain dinilai dengan lima pertanyaan. Jawaban "tidak" pada
salah satu adalah alasan cukup untuk menolak:

1. Klaim apa yang dibuat perubahan ini, dan siapa yang bisa memverifikasinya? (P1, P7)
2. Keputusan penonton mana yang dibantu — Bu Sri, Rafi, atau Pak Budi? (§2)
3. Apakah ini menambah kosakata visual baru? Jika ya, kosakata apa yang dihapus
   sebagai gantinya? (P4)
4. Berapa biayanya dalam KB dan milidetik di Android kelas menengah? (P6, §6)
5. Apakah ini masih benar pada 2029, dan bisakah guru sekolah merawatnya? (P5, P8)
