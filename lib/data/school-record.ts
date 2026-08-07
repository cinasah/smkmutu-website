/**
 * Fakta sekolah yang diambil langsung dari situs resmi SMK Mutu.
 *
 * Situs live (smkmutumalang.sch.id) mengembalikan HTTP 403 di balik
 * human-verification Cloudflare, yang tidak di-bypass proyek ini. Semua isi
 * file ini berasal dari salinan arsip Internet Archive — sumber sah, bukan
 * bypass. Setiap blok mencantumkan URL + timestamp snapshot-nya.
 *
 * ATURAN: jangan menambah, menghaluskan, atau melengkapi angka/nama di file
 * ini tanpa sumber baru. Data yang belum ada sumbernya tidak ditulis di sini
 * sama sekali — halaman yang membutuhkannya menampilkan status terbuka.
 *
 * Pemetaan lengkap situs lama → situs baru: docs/IA_FINAL.md
 */

export interface SourcedText {
  text: string;
  source: string;
}

const ARCHIVE = "https://web.archive.org/web";

/* ------------------------------------------------------------------ *
 * Identitas & sejarah
 * Sumber: /profil-smk-muhammadiyah-7-gondanglegi/ (snapshot 2024-04-18)
 * ------------------------------------------------------------------ */

export const foundingSource = `${ARCHIVE}/20240418072335/https://www.smkmutumalang.sch.id/profil-smk-muhammadiyah-7-gondanglegi/`;

export const founding = {
  year: 1994,
  initiator:
    "Tokoh dan Pimpinan Cabang Muhammadiyah Gondanglegi, Kabupaten Malang",
  decree: "SK Mendiknas RI No. 23428/MPK/74, tanggal 24 Juli 1994",
  nss: "324051815015",
  source: foundingSource,
  /**
   * Kejanggalan yang sengaja tidak diperbaiki diam-diam: nomor SK berakhiran
   * "/74" sementara tanggalnya 1994. Ditulis persis seperti di situs sekolah;
   * perlu konfirmasi. Lihat docs/IA_FINAL.md §4 konflik #5.
   */
  decreeNeedsConfirmation: true,
} as const;

/** Urutan pembukaan kompetensi keahlian, verbatim dari halaman profil. */
export const majorTimeline: { year: number; opened: string[] }[] = [
  { year: 1994, opened: ["Teknik Kendaraan Ringan", "Teknik Instalasi Tenaga Listrik"] },
  { year: 2008, opened: ["Perbankan", "Teknik Komputer & Jaringan"] },
  { year: 2009, opened: ["Teknik Sepeda Motor"] },
  { year: 2012, opened: ["Farmasi"] },
  {
    year: 2014,
    opened: ["Keperawatan", "Perhotelan", "Administrasi Perkantoran", "Teknik Ototronik"],
  },
];

export const accreditation: SourcedText = {
  text: "Semua kompetensi keahlian tersebut telah terakreditasi A dari Badan Akreditasi Nasional (BAN).",
  source: foundingSource,
};

/* ------------------------------------------------------------------ *
 * Kampus
 * Alamat: footer situs (snapshot 2026-02-02)
 * Luas & peruntukan: halaman profil (snapshot 2024-04-18)
 * ------------------------------------------------------------------ */

export const campuses = [
  {
    name: "Kampus I",
    address:
      "Jl. KH. Ahmad Dahlan No. 20, Dusun Krajan, Putat Kidul, Kec. Gondanglegi, Kabupaten Malang, Jawa Timur 65174",
    areaSqm: 13000,
    role: "Ruang Praktik Siswa (RPS). Berdiri Graha Teknologi 4 lantai.",
  },
  {
    name: "Kampus II",
    address:
      "Jl. Singajaya No. 43, Dusun Krajan, Putat Kidul, Kec. Gondanglegi, Kabupaten Malang, Jawa Timur 65174",
    areaSqm: 10000,
    role: "Pelayanan publik dan ruang teori. Berdiri The Titanium Building 7 lantai.",
  },
] as const;

/**
 * Alamat Kampus II punya tiga versi di situs lama: footer menulis "No. 43",
 * halaman PPDB menulis "No. 30", halaman profil menulis "Singajayan".
 * Yang dipakai di atas adalah versi footer (paling baru, 2026).
 * Lihat docs/IA_FINAL.md §4 konflik #2.
 */
export const campusAddressNeedsConfirmation = true;

export const totalAreaSqm = 23000;
export const targetAreaSqm = 40000;

/* ------------------------------------------------------------------ *
 * Fasilitas — inventaris verbatim dari halaman profil
 * ------------------------------------------------------------------ */

export const facilityInventory = {
  source: foundingSource,
  campusI: {
    building: "Graha Teknologi (4 lantai)",
    spaces: [
      "Bengkel Engine",
      "Bengkel Chasis",
      "Bengkel Kelistrikan Otomotif",
      "Bengkel Pengelasan",
      "Bengkel Kerja Bangku",
      "Lab. Elektronika",
      "Lab. Ototronik",
      "Lab. Instalasi Tenaga Listrik",
      "Lab. TKJ",
      "Lab. Perbankan",
      "Lab. Peracikan Obat",
      "Lab. Kimia",
      "Lab. Apotik",
      "Lab. Keperawatan",
      "Lab. Perhotelan",
      "Lab. Administrasi Perkantoran",
    ],
  },
  campusII: {
    building: "The Titanium Building (7 lantai)",
    spaces: [
      "Pusat layanan siswa",
      "IT Center",
      "Business Center",
      "Educantin",
      "Ruang pamer produk",
      "Ruang guru",
      "Ruang waka dan staf",
      "Ruang kepala sekolah",
      "Ruang Tata Usaha",
      "Perpustakaan",
      "Digital Library",
      "Meeting room",
      "Auditorium kapasitas 650 orang",
    ],
  },
} as const;

/* ------------------------------------------------------------------ *
 * Visi, Misi, Tujuan
 * Sumber: /visi-misi/ (snapshot 2024-09-16) — verbatim
 * ------------------------------------------------------------------ */

export const visionMissionSource = `${ARCHIVE}/20240916123651/https://www.smkmutumalang.sch.id/visi-misi/`;

export const vision =
  "Menjadi sekolah yang Islami, Unggul, Profesional, Entrepreneur dan Bertaraf Internasional.";

export const mission = [
  "Melaksanakan pendidikan berdasarkan Iman, Islam dan Ihsan.",
  "Menyelenggarakan pendidikan unggul di bidang Iptek berbasis ICT.",
  "Mencetak lulusan yang kompeten di bidangnya.",
  "Membekali lulusan berwawasan entrepreneur.",
  "Menerapkan Sistem Manajemen Mutu ISO 9001-2008 menuju Sekolah Bertaraf Internasional.",
];

export const objectives = [
  "Menghasilkan lulusan yang berakhlak mulia.",
  "Melaksanakan proses belajar mengajar berbasis ICT.",
  "Menghasilkan lulusan yang kompeten di bidangnya.",
  "Menghasilkan lulusan yang berjiwa entrepreneur.",
  "Menyiapkan lulusan yang profesional, disiplin dan beretos kerja tinggi.",
  "Memberikan layanan pendidikan dan pelatihan yang prima.",
  "Memberikan jaminan mutu pendidikan dan pelatihan.",
  "Meningkatkan kesejahteraan warga sekolah.",
];

/* ------------------------------------------------------------------ *
 * Boarding School
 * Sumber: /boarding-school-smk-muhammadiyah-7-gondanglegi/ (snapshot 2024-08-08)
 * ------------------------------------------------------------------ */

export const boarding = {
  source: `${ARCHIVE}/20240808201014/https://www.smkmutumalang.sch.id/boarding-school-smk-muhammadiyah-7-gondanglegi/`,
  since: 2018,
  areaSqm: 15000,
  distanceFromCampus: "300 meter dari kampus SMK Mutu",
  intake: "Peserta didik putra dan putri",
  caretakers:
    "Diasuh oleh Ustad dan Ustadzah yang berpengalaman dalam pengelolaan Pondok Pesantren.",
  reason:
    "Dikembangkan untuk memenuhi permintaan wali murid terhadap asrama siswa, seiring tingginya animo masyarakat dari luar Malang Raya.",
  vision:
    "Menjadi lembaga pendidikan yang mencetak kader muslim yang sebenar-benarnya.",
  mission: [
    "Menanamkan nilai-nilai aqidah, ibadah dan akhlaq berdasarkan Al-Qur'an dan As-Sunnah.",
    "Membekali peserta didik dengan life skill sesuai dengan kompetensi keahliannya masing-masing.",
    "Menerapkan sistem pendidikan yang integral dan seimbang.",
  ],
  objectives: [
    "Peserta didik fasih baca tulis Al-Qur'an.",
    "Peserta didik hafidz Al-Qur'an minimal 3 juz.",
    "Peserta didik cakap berkomunikasi Bahasa Arab dan Bahasa Inggris.",
    "Peserta didik mampu berpidato dengan baik.",
    "Berakhlaqul karimah.",
  ],
} as const;

/** Daerah asal siswa, verbatim dari halaman profil dan boarding. */
export const studentOrigins = [
  "Lumajang",
  "Pasuruan",
  "Blitar",
  "Surabaya",
  "Probolinggo",
  "Bali",
  "Jawa Barat",
  "Jawa Tengah",
  "Jakarta",
  "Samarinda",
  "Banjarmasin",
  "Pontianak",
  "Lampung",
  "Bengkulu",
  "Manokwari, Papua",
];

/* ------------------------------------------------------------------ *
 * Kelas Industri
 * Sumber: menu resmi (snapshot 2026-02-02). Halaman detail tiap kelas di
 * situs lama masih berisi teks "Lorem ipsum" — tidak ada deskripsi asli
 * yang bisa dimigrasi, jadi `description` sengaja kosong.
 * ------------------------------------------------------------------ */

export const industryClassSource = `${ARCHIVE}/20260202231123/https://www.smkmutumalang.sch.id/`;

export const industryClasses: {
  partner: string;
  majors: string[];
}[] = [
  { partner: "United Tractors", majors: ["Teknik Alat Berat"] },
  { partner: "Daihatsu", majors: ["Teknik Kendaraan Ringan", "Teknik Ototronik"] },
  { partner: "Yamaha", majors: ["Teknik Sepeda Motor"] },
  {
    partner: "Samsung",
    majors: ["Teknik Komputer Jaringan dan Telekomunikasi"],
  },
  { partner: "Panasonic", majors: ["Teknik Instalasi Tenaga Listrik"] },
  { partner: "Kelas Ikatan Dinas (PT HPI)", majors: [] },
  { partner: "Excellence Class (ILC)", majors: [] },
];

/* ------------------------------------------------------------------ *
 * Ekstrakurikuler — 26, verbatim dari menu resmi (snapshot 2026-02-02)
 * ------------------------------------------------------------------ */

export const extracurriculars: { group: string; items: string[] }[] = [
  {
    group: "Bela Diri",
    items: ["Shorinji Kempo", "Taekwondo", "Kick Boxing", "Muaythai", "Tapak Suci"],
  },
  {
    group: "Olahraga",
    items: [
      "Bola Basket",
      "Sepak Bola",
      "Bola Voli",
      "Futsal",
      "Bulu Tangkis",
      "Tenis Meja",
      "Hockey",
      "Woodball",
      "Panahan",
    ],
  },
  {
    group: "Keislaman & Kepanduan",
    items: ["Hizbul Wathan", "Tahfidz Qur'an", "Tilawah Qur'an", "Bahasa Arab"],
  },
  {
    group: "Seni & Media",
    items: ["Seni Tari", "Seni Musik & Paduan Suara", "Photo/Videography"],
  },
  {
    group: "Teknologi & Kejuruan",
    items: ["Robotic", "Mutu Otomotif Club TKR", "Mutu Otomotif Club TAB"],
  },
  {
    group: "Kepemimpinan & Sosial",
    items: ["Ketarunaan", "Palang Merah Remaja", "Kewirausahaan"],
  },
];

/**
 * Dihitung dari `extracurriculars`, bukan angka mati: komentar di atas dan
 * beberapa dokumen lama menyebut "26 ekstrakurikuler", tapi menjumlah
 * seluruh `items` di atas menghasilkan 27. Dokumennya yang basi, bukan
 * daftarnya — satu sumber ini dipakai di mana pun angkanya ditampilkan
 * (navigasi, section beranda) supaya tidak ada dua angka berbeda di situs
 * yang sama.
 */
export const extracurricularTotal = extracurriculars.reduce(
  (sum, g) => sum + g.items.length,
  0
);

/* ------------------------------------------------------------------ *
 * SPMB (dulu PPDB)
 * Sumber: /ppdb-smk-mutu-gondanglegi-2020-2021/ (snapshot 2024-10-16).
 * Angka & tanggal di bawah adalah untuk TAHUN AJARAN 2025/2026 — itu
 * versi terakhir yang terarsip. Jangan naikkan tahunnya tanpa sumber baru.
 * ------------------------------------------------------------------ */

export const admissionSource = `${ARCHIVE}/20241016020604/https://www.smkmutumalang.sch.id/ppdb-smk-mutu-gondanglegi-2020-2021/`;

export const admission = {
  academicYear: "2025/2026",
  source: admissionSource,
  waves: [
    { name: "Gelombang I", period: "1 Oktober 2024 s.d. 31 Januari 2025" },
    { name: "Gelombang II", period: "1 Februari 2025 s.d. 13 Juli 2025" },
  ],
  requirements: [
    "Fotokopi Kartu Keluarga atau rapor semester V SMP/MTs; fotokopi ijazah menyusul.",
    "Uang pendaftaran Rp200.000 (kompetensi Keperawatan dan Farmasi Rp300.000).",
    "Pas foto hitam putih 3×4 sebanyak 3 lembar.",
    "Siswa datang sendiri dan berpakaian rapi, atau mendaftar online lewat website sekolah.",
  ],
  registrationDeskContacts: [
    {
      campus: "Kampus I",
      address: "Jl. KH. Ahmad Dahlan No. 20, Gondanglegi, Malang",
      phone: "(0341) 879 370",
      whatsapp: "085 102 473 715",
    },
    {
      campus: "Kampus II — The Titanium Building",
      address: "Jl. Singajaya, Gondanglegi, Malang",
      phone: "(0341) 879 370",
      whatsapp: "081 334 714 894",
    },
  ],
  email: "info@smkmutumalang.sch.id",
  notes: [
    "Uang daftar ulang mencakup seragam (olahraga, kemeja, celana, wearpack atau OJT sesuai program, topi, dasi, atribut, dan tas MASTASIBA).",
    "Termasuk kegiatan siswa satu tahun: kalender, kegiatan ISMUBA, intra dan ekstrakurikuler, dana sosial, asuransi siswa, MASTASIBA, majalah sekolah, dan kartu pelajar.",
    "Pengembangan pendidikan dipakai untuk laboratorium dan bengkel, bahan dan alat praktik, perpustakaan, riset sains dan teknologi, serta sarana penunjang pembelajaran.",
    "Siswa yang lulus seleksi Kelas Industri dikenakan tambahan SPP Rp50.000 per bulan.",
    "Uang daftar ulang yang sudah dibayarkan tidak dapat diminta kembali bila mengundurkan diri.",
  ],
} as const;

/* ------------------------------------------------------------------ *
 * Staf kepemimpinan — 13 nama
 * Sumber: wps-team-members-sitemap.xml (snapshot 2026-01-27).
 * Halaman profil tiap orang TIDAK terarsip, jadi jabatan belum diketahui.
 * Jangan menebak jabatan siapa pun.
 * ------------------------------------------------------------------ */

export const leadershipRosterSource = `${ARCHIVE}/2026/https://www.smkmutumalang.sch.id/wps-team-members-sitemap.xml`;

export const leadershipRoster: string[] = [
  "Munali",
  "Martono, S.T.",
  "Ahmad Muhtadi, S.Pd.",
  "Sunantri, S.T.",
  "Dian Ermayanti, S.Pd.",
  "Drs. Alip Supriyadi, M.M.",
  "M. Imam Ma'ruf, S.Kep., Ners.",
  "Andri Fakhrurizal, S.Kom.",
  "Mohammad Ghozali, S.Pd.",
  "Silvia Rachman, M.Pd.",
  "Ari Damayanti, S.E.",
  "Termiantono Yogidarso, S.Or., M.Pd.",
  "Muhammad Amsori, M.Pd.",
];

/* ------------------------------------------------------------------ *
 * Perpustakaan — 8 layanan
 * Sumber: page-sitemap.xml (snapshot 2026-01-27). Halaman tiap layanan
 * tidak terarsip, jadi hanya nama layanan yang diketahui.
 * ------------------------------------------------------------------ */

export const libraryServices: string[] = [
  "Layanan Sirkulasi",
  "Layanan Referensi",
  "Silang Layan",
  "Layanan Baca di Tempat",
  "Layanan Penelusuran",
  "Layanan Pendidikan Pemustaka",
  "Layanan Bimbingan Literasi Informasi",
];
