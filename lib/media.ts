/**
 * REGISTRY ASET FOTO — bukan konten sekolah.
 *
 * File ini hanya mendaftar berkas gambar: jalur, dimensi asli, dan teks alt.
 * Tidak ada fakta sekolah di sini; fakta tetap di school-record.ts.
 *
 * Asal aset: seluruh foto di bawah adalah foto resmi SMK Muhammadiyah 7
 * Gondanglegi yang diambil dari situs sekolah sendiri (wp-content/uploads),
 * dipulihkan lewat arsip Internet Archive karena situs live diblokir
 * Cloudflare. Nama berkas aslinya deskriptif, jadi isi tiap foto diketahui
 * pasti — bukan tebakan.
 *
 * `width`/`height` adalah dimensi asli hasil pengukuran, wajib diisi supaya
 * next/image tidak menyebabkan layout shift. Rasio dicantumkan karena
 * komposisi halaman dirancang MENGIKUTI proporsi foto ini, bukan sebaliknya.
 */

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** 3:2 — kuda beban. Foto dokumenter kegiatan dan praktik. */
export const photos = {
  /** Upacara di depan The Titanium Building. Sirip emas gedung, bendera di
   *  poros tengah, barisan siswa memenuhi sepertiga bawah bingkai. Foto
   *  identitas sekolah — dipakai sebagai focal point beranda. */
  campusCeremony: {
    src: "/media/kampus-titanium-upacara.jpg",
    width: 1024,
    height: 684,
    alt: "Upacara siswa SMK Mutu di halaman The Titanium Building, Kampus II",
  },
  /** The Titanium Building, panorama 1.92:1. */
  titanium: {
    src: "/media/kampus-titanium.jpg",
    width: 1024,
    height: 532,
    alt: "The Titanium Building tujuh lantai di Kampus II SMK Mutu",
  },
  /** Siswa berjalan di koridor berdinding bata, gedung berlatar. */
  studentsCorridor: {
    src: "/media/siswa-koridor-kampus.jpg",
    width: 1024,
    height: 683,
    alt: "Siswa SMK Mutu berjalan bersama di koridor kampus",
  },
  /** Instruktur mendampingi dua siswa membongkar ruang mesin. */
  practiceTkr: {
    src: "/media/praktik-teknik-kendaraan-ringan.jpg",
    width: 1024,
    height: 683,
    alt: "Instruktur mendampingi siswa Teknik Kendaraan Ringan bekerja pada ruang mesin mobil",
  },
  practiceTkrAlt: {
    src: "/media/praktik-tkr-2.jpg",
    width: 1024,
    height: 683,
    alt: "Praktik siswa Teknik Kendaraan Ringan di bengkel sekolah",
  },
  /** Panorama 2.34:1 — siswa berhelm putih melintas di depan alat berat. */
  practiceTab: {
    src: "/media/praktik-teknik-alat-berat.jpg",
    width: 1024,
    height: 438,
    alt: "Siswa Teknik Alat Berat berhelm putih melintas di depan unit alat berat",
  },
  achievements: {
    src: "/media/prestasi-siswa.jpg",
    width: 1024,
    height: 682,
    alt: "Siswa SMK Mutu bersama piala dan penghargaan",
  },
  robotThailand: {
    src: "/media/robotik-ajr-thailand.jpg",
    width: 1024,
    height: 824,
    alt: "Tim robotik SMK Mutu di Asian Junior Robot Contest, Thailand",
  },
  literacyOjk: {
    src: "/media/juara-literasi-ojk.jpg",
    width: 800,
    height: 500,
    alt: "Siswa SMK Mutu juara lomba literasi keuangan OJK",
  },
  /**
   * KOREKSI ALT (sprint produksi): teks lama berbunyi "Alumni terbaik SMK
   * Mutu dari berbagai jurusan" — itu disimpulkan dari nama berkas
   * `alumni-terbaik.jpg`, bukan dari isi fotonya. Setelah berkasnya dibuka:
   * isinya SATU pemuda berdiri di kawasan pertokoan di Jepang (papan nama
   * Mitsukoshi dan MUFG Bank terbaca). Bukan foto grup, bukan "berbagai
   * jurusan". Alt yang lama menyesatkan pembaca layar.
   *
   * Foto ini kemungkinan besar milik cerita "Lulusan SMK Mutu melanjutkan
   * studi/kerja di Jepang" (industry.ts, 2020), tapi kaitan itu BELUM
   * terkonfirmasi — jadi alt hanya menyebut yang benar-benar terlihat.
   */
  alumniJapan: {
    src: "/media/alumni-terbaik.jpg",
    width: 789,
    height: 586,
    alt: "Alumni SMK Mutu berdiri di kawasan pertokoan di Jepang",
  },
  /** Pemuda berseragam TNI AL, baret biru, emblem DENMATA. Sesuai catatan
   *  lulusan "Sulianto, teknisi KRI" (industry.ts, 2020). */
  alumniSulianto: {
    src: "/media/alumni-sulianto.jpg",
    width: 568,
    height: 486,
    alt: "Sulianto, alumni SMK Mutu, mengenakan seragam TNI Angkatan Laut",
  },
  /**
   * Keterangan foto ini TERCETAK di dalam gambarnya sendiri — jadi ia
   * terverifikasi dari sumber resmi sekolah tanpa perlu rujukan lain:
   * "Alisya Hanum Pertiwi, Karyawan Terbaik PT Jabil Enterprise Penang,
   * Malaysia", memegang piagam Jabil Penang bertanggal November 2019
   * bertuliskan "Lean Top Performing Workcell".
   */
  alumniMalaysia: {
    src: "/media/alumni-karyawan-terbaik-malaysia.jpg",
    width: 1024,
    height: 554,
    alt: "Alisya Hanum Pertiwi, alumni SMK Mutu, karyawan terbaik di PT Jabil Enterprise Penang, Malaysia",
  },
  /** Robot rakitan siswa: roda mecanum, kontroler National Instruments. */
  studentRobot: {
    src: "/media/robot-siswa.png",
    width: 800,
    height: 450,
    alt: "Robot rakitan siswa SMK Mutu dengan roda mecanum dan kontroler National Instruments",
  },
  /** Dokumentasi LKS SMK Tingkat Kabupaten Malang, bidang Auto Body Repair. */
  lksBodyRepair: {
    src: "/media/lks-body-repair.png",
    width: 640,
    height: 442,
    alt: "Siswa SMK Mutu mengerjakan bidang lomba Auto Body Repair di LKS SMK Tingkat Kabupaten Malang",
  },
  /** Foto udara seluruh kampus: Titanium Building dari atas, sawah dan
   *  pegunungan di latar, gedung Samsung Tech Institute berpapan nama di
   *  kanan. Kandidat hero terkuat di seluruh arsip. Belum dipakai. */
  campusAerial: {
    src: "/media/kampus-aerial-samsung-tech.jpg",
    width: 1280,
    height: 724,
    alt: "Foto udara kampus SMK Mutu: The Titanium Building dan gedung Samsung Tech Institute",
  },
  /** Juara MAVEC 2026 (Malang Vocational English Competition): Champion,
   *  1st dan 2nd Runner-Up. Prestasi ini BELUM tercatat di achievements.ts. */
  mavec2026: {
    src: "/media/juara-mavec-2026.jpg",
    width: 2048,
    height: 2048,
    alt: "Tiga siswa SMK Mutu pemenang MAVEC 2026 membawa piala dan piagam",
  },
  /** Penyerahan penghargaan di aula sekolah, latar spanduk resmi. */
  awardCeremony: {
    src: "/media/penyerahan-penghargaan-aula.jpg",
    width: 1024,
    height: 768,
    alt: "Penyerahan penghargaan kepada siswa di aula SMK Mutu",
  },
  campusMood: {
    src: "/media/kampus-suasana.jpg",
    width: 670,
    height: 365,
    alt: "Suasana kampus SMK Muhammadiyah 7 Gondanglegi",
  },
} satisfies Record<string, Photo>;

/**
 * Video profil resmi di kanal YouTube sekolah (@smkmutuofficial).
 * Ditemukan sebagai embed di halaman-halaman situs lama.
 */
export const videos = [
  { id: "hCSVNpXHLmc", title: "Profil SMK Muhammadiyah 7 Gondanglegi" },
  { id: "qyMK1xQjW9g", title: "Profile SMK COE" },
  { id: "bE09enVXlHw", title: "New Profile SMK Mutu Gondanglegi" },
  { id: "iQuychtG0I4", title: "Keperawatan SMK Mutu Gondanglegi" },
  { id: "3yiSpCXrydk", title: "Lab Farmasi SMK Mutu Gondanglegi" },
  { id: "dJ50Zl2kWyA", title: "Lab OTKP SMK Mutu Gondanglegi" },
  { id: "M9NiCygzq1s", title: "Love Cafe SMK Mutu" },
] as const;

/**
 * LOGO MITRA & LEMBAGA — hanya yang kemitraannya terverifikasi dari
 * pemberitaan resmi sekolah (lihat lib/data/industry.ts untuk sumbernya).
 *
 * `mark` = lambang siap tempel di kanvas putih.
 * `flat` = berkas JPG berlatar putih, jadi ia HARUS diletakkan di atas
 * bidang putih; jangan taruh di band gelap sebelum di-cutout.
 *
 * Catatan jujur: berkas Samsung adalah logo pra-2015. Dipakai apa adanya
 * karena itu yang tersedia; ganti begitu versi terkini diterima.
 */
export interface Logo {
  src: string;
  name: string;
  flat?: boolean;
  /**
   * Tinggi render dalam px, disetel per berkas supaya seluruh baris logo
   * sejajar pada CAP HEIGHT OPTIS — bukan pada bounding box. Menyamakan
   * bounding box adalah kesalahan yang membuat lambang padat terlihat
   * raksasa dan wordmark panjang terlihat kerdil.
   *
   * Angka diturunkan dari rasio asli tiap berkas (diukur, bukan dikira):
   * daihatsu 6,44 · panasonic 6,54 · samsung 6,53 · yamaha 3,82 ·
   * united-tractors 2,29.
   *
   * CATATAN ASET: `united-tractors.png` semula kanvas 600×600 dengan isi
   * hanya menempati bbox (30,182)–(570,418) — 39% tinggi kanvas. Akibatnya
   * `height: 30px` merender lambangnya setinggi ±12px dan ia nyaris hilang
   * di baris logo. Berkas sudah dipangkas ke bbox isinya (540×236, 19 KB).
   * Kalau menambah logo raster baru, PANGKAS DULU ke bbox — jangan
   * mengompensasi lewat CSS.
   */
  opticalHeight: number;
  /**
   * Rasio lebar/tinggi berkas ASLI, diukur. Dipakai untuk menghitung atribut
   * `width` next/image (`opticalHeight * ratio`) supaya rasio yang
   * dideklarasikan cocok dengan bitmap yang dimuat — kalau tidak, browser
   * menyediakan kotak dengan proporsi salah dan lambang tampil gepeng atau
   * kerdil. Jangan menebak angka ini; ukur berkasnya.
   */
  ratio: number;
  /**
   * Varian "reversed" siap pakai untuk band gelap, kalau berkas utamanya
   * tidak bisa dimonokromkan lewat CSS.
   *
   * Filter `brightness(0) invert(1)` hanya aman untuk lambang yang seluruh
   * detailnya dibentuk oleh ALPHA (wordmark: Daihatsu, Yamaha, Samsung,
   * Panasonic). Untuk lambang yang detailnya dibentuk oleh WARNA, filter itu
   * meratakan semuanya jadi putih dan merusak marknya — logo United Tractors
   * (cakram hitam dengan huruf "ut" kuning DI DALAMNYA, bukan dilubangi)
   * berubah jadi lingkaran putih polos. Karena itu ia punya berkas mono
   * tersendiri: hitam→putih, kuning→transparan, sehingga huruf "ut"
   * dilubangi betulan dan warna band tembus. Itu perlakuan reversed yang
   * sebenarnya, bukan tambalan CSS.
   */
  monoSrc?: string;
  /** Kunci `partner` di `industryClasses` (school-record.ts) yang dirujuk. */
  partner: string;
}

/**
 * Urutan mengikuti `industryClasses` di school-record.ts. Dua mitra kelas
 * industri di sana — "Kelas Ikatan Dinas (PT HPI)" dan "Excellence Class
 * (ILC)" — sengaja tidak punya entri: tidak ada lambang resmi yang bisa
 * diverifikasi. Keduanya dirender sebagai wordmark tipografis di baris yang
 * sama. Lihat docs/ART_DIRECTION.md §2.6.
 */
export const industryLogos: Logo[] = [
  {
    src: "/logo/united-tractors.png",
    monoSrc: "/logo/united-tractors-mono.png",
    name: "United Tractors",
    partner: "United Tractors",
    opticalHeight: 38,
    ratio: 2.29,
  },
  {
    src: "/logo/daihatsu.svg",
    name: "Daihatsu",
    partner: "Daihatsu",
    opticalHeight: 22,
    ratio: 6.44,
  },
  {
    src: "/logo/yamaha.svg",
    name: "Yamaha",
    partner: "Yamaha",
    opticalHeight: 26,
    ratio: 3.82,
  },
  {
    src: "/logo/samsung.svg",
    name: "Samsung",
    partner: "Samsung",
    opticalHeight: 22,
    ratio: 6.53,
  },
  {
    src: "/logo/panasonic.svg",
    name: "Panasonic",
    partner: "Panasonic",
    opticalHeight: 20,
    ratio: 6.54,
  },
  // PT Hartono Plantation Indonesia (HPI) — sprint redesign beranda: lambang
  // resmi "HPI agro" akhirnya tersedia (bundel desain 30 Jul 2026), jadi
  // TODO lama di sini (tidak ada versi resmi transparan yang bisa
  // diverifikasi) sudah selesai. Berkas 400×140, isi mengisi ±80% tinggi
  // kanvas (diperiksa visual, bukan bbox presisi karena sumbernya PNG
  // datar tanpa alpha bbox yang bisa dihitung) — opticalHeight diset
  // proporsional terhadap lambang lain di baris yang sama, bukan disamakan
  // ke tinggi kanvas mentah.
  {
    src: "/logo/hpi-agro.png",
    name: "HPI Agro",
    partner: "Kelas Ikatan Dinas (PT HPI)",
    opticalHeight: 30,
    ratio: 2.857,
  },
];

/**
 * Lambang mitra yang HANYA tercatat sebagai catatan historis di
 * `industryMentions` (industry.ts) — rekrutmen/PKL/kuliah tamu yang
 * diberitakan sekolah pada tahun tertentu, BUKAN kelas industri kurikuler
 * yang berjalan sekarang (itu `industryLogos` di atas). `partner` di sini
 * cocok persis dengan `company` di industryMentions untuk keperluan join.
 *
 * Sumber berkas: bundel desain 30 Jul 2026 (_design_import/logos), semua
 * 400×140. Dipakai di strip "Mitra industri & institusi" (marquee.tsx) —
 * bukan di tabel `industry.tsx`, supaya tabel itu tetap murni teks
 * (perlakuan tipografis sudah cukup untuk catatan historis).
 *
 * Enam lambang lain dari bundel desain (BRI, BNI, BSI, Indiratex Spindo,
 * LX International, OS Selnajaya) SENGAJA tidak dipasang: tidak ada
 * satu baris pun tentang mereka di industry.ts atau school-record.ts.
 * Home.dc.html menampilkannya sebagai "mitra", tapi itu klaim baru yang
 * tidak bersumber — bukan sekadar riwayat lama. Jangan tambahkan tanpa
 * sumber baru (lihat CLAUDE.md §"jangan mengarang fakta").
 */
export const industryMentionLogos: Logo[] = [
  {
    src: "/logo/trakindo.png",
    name: "Trakindo",
    partner: "PT Trakindo Utama",
    opticalHeight: 30,
    ratio: 2.857,
  },
  {
    src: "/logo/liftech.png",
    name: "Liftech",
    partner: "PT Liftech Jakarta",
    opticalHeight: 30,
    ratio: 2.857,
  },
  {
    src: "/logo/yazaki.png",
    name: "Yazaki",
    partner: "PT Jatim Autocomp Indonesia",
    opticalHeight: 30,
    ratio: 2.857,
  },
  {
    src: "/logo/behaestex.png",
    name: "Behaestex",
    partner: "PT Behaestex",
    opticalHeight: 30,
    ratio: 2.857,
  },
  {
    src: "/logo/indomaret.png",
    name: "Indomaret",
    partner: "PT Indomarco Prismatama",
    opticalHeight: 30,
    ratio: 2.857,
  },
];

export const institutionLogos: Logo[] = [
  {
    src: "/logo/ban-pdm.png",
    name: "BAN-S/M",
    partner: "",
    opticalHeight: 34,
    ratio: 1.39,
  },
  {
    src: "/logo/bnsp.png",
    name: "BNSP",
    partner: "",
    opticalHeight: 22,
    ratio: 2.64,
  },
  {
    src: "/logo/kemendikbud.webp",
    name: "Kemendikbud",
    partner: "",
    opticalHeight: 34,
    ratio: 1.0,
  },
  {
    src: "/logo/muhammadiyah.svg",
    name: "Muhammadiyah",
    partner: "",
    opticalHeight: 38,
    ratio: 1.0,
  },
];
