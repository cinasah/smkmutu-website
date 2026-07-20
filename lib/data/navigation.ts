import type { NavItem, NavLink } from "@/types";

export const navigation: NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Tentang",
    columns: [
      {
        title: "Profil Sekolah",
        links: [
          {
            label: "Tentang SMK Mutu",
            href: "/about",
            description: "Sejarah, visi, misi, dan nilai kami",
            icon: "landmark",
          },
          {
            label: "Pimpinan Sekolah",
            href: "/about/leadership",
            description: "Tim kepemimpinan dan pengasuh",
            icon: "users",
          },
          {
            label: "Fasilitas Kampus",
            href: "/facilities",
            description: "Kampus hijau 12 hektar yang lengkap",
            icon: "building",
          },
        ],
      },
      {
        title: "Pencapaian",
        links: [
          {
            label: "Prestasi",
            href: "/achievements",
            description: "Torehan siswa di kancah nasional & dunia",
            icon: "trophy",
          },
          {
            label: "Galeri",
            href: "/gallery",
            description: "Potret kehidupan kampus kami",
            icon: "camera",
          },
        ],
      },
    ],
    featured: {
      title: "Kunjungi Kampus Kami",
      description:
        "Rasakan langsung suasana belajar di SMK Mutu melalui program kunjungan sekolah.",
      href: "/contact",
      cta: "Jadwalkan Kunjungan",
    },
  },
  {
    label: "Akademik",
    columns: [
      {
        title: "Jenjang Pendidikan",
        links: [
          {
            label: "PEM Gondanglegi",
            href: "/academics/pem",
            description: "Pondok pesantren entrepreneur, program 6 tahun",
            icon: "backpack",
          },
          {
            label: "SMP Muhammadiyah 9",
            href: "/academics/smp",
            description: "Jenjang SMP di dalam PEM (usia 12–15)",
            icon: "book",
          },
          {
            label: "SMK Muhammadiyah 7",
            href: "/academics/smk",
            description: "Kompetensi keahlian kejuruan (usia 15–18)",
            icon: "graduation",
          },
        ],
      },
      {
        title: "Kurikulum & Program",
        links: [
          {
            label: "Kurikulum",
            href: "/academics",
            description: "Integrasi kurikulum nasional & internasional",
            icon: "compass",
          },
          {
            label: "Program Unggulan",
            href: "/academics/programs",
            description: "Tahfizh, STEM, bahasa, dan kepemimpinan",
            icon: "sparkles",
          },
          {
            label: "Program Internasional",
            href: "/academics/international",
            description: "Kelas global & pertukaran pelajar",
            icon: "globe",
          },
        ],
      },
    ],
    featured: {
      title: "Program Beasiswa",
      description:
        "Beasiswa hingga 100% bagi siswa berprestasi akademik, tahfizh, seni, dan olahraga.",
      href: "/scholarships",
      cta: "Lihat Beasiswa",
    },
  },
  { label: "Kehidupan Siswa", href: "/student-life" },
  {
    label: "Informasi",
    columns: [
      {
        title: "Kabar Terbaru",
        links: [
          {
            label: "Berita",
            href: "/news",
            description: "Kabar dan cerita dari kampus",
            icon: "newspaper",
          },
          {
            label: "Agenda",
            href: "/events",
            description: "Kegiatan dan acara mendatang",
            icon: "calendar-days",
          },
        ],
      },
      {
        title: "Bantuan",
        links: [
          {
            label: "Tanya Jawab (FAQ)",
            href: "/faq",
            description: "Jawaban atas pertanyaan umum",
            icon: "lightbulb",
          },
          {
            label: "Beasiswa",
            href: "/scholarships",
            description: "Jalur beasiswa dan afirmasi",
            icon: "hand-coins",
          },
          {
            label: "Hubungi Kami",
            href: "/contact",
            description: "Alamat, telepon, dan formulir kontak",
            icon: "phone",
          },
        ],
      },
    ],
    featured: {
      title: "PPDB 2026/2027 Dibuka",
      description:
        "Gelombang 2 pendaftaran siswa baru dibuka hingga 31 Agustus 2026. Kuota terbatas.",
      href: "/admissions",
      cta: "Daftar Sekarang",
    },
  },
  { label: "Kontak", href: "/contact" },
];

/** Flat index of all pages — used by the search palette. */
export const searchIndex: NavLink[] = [
  { label: "Beranda", href: "/", description: "Halaman utama" },
  { label: "Tentang SMK Mutu", href: "/about", description: "Sejarah, visi, misi, nilai, sambutan kepala sekolah" },
  { label: "Pimpinan Sekolah", href: "/about/leadership", description: "Struktur kepemimpinan" },
  { label: "Fasilitas Kampus", href: "/facilities", description: "Asrama, laboratorium, perpustakaan, sport center" },
  { label: "Kurikulum", href: "/academics", description: "Kurikulum nasional dan internasional" },
  { label: "PEM Gondanglegi", href: "/academics/pem", description: "Pondok pesantren entrepreneur" },
  { label: "SMP Muhammadiyah 9", href: "/academics/smp", description: "Jenjang SMP di dalam PEM" },
  { label: "SMK Muhammadiyah 7", href: "/academics/smk", description: "Jenjang SMK kejuruan" },
  { label: "Program Unggulan", href: "/academics/programs", description: "Tahfizh, STEM, bahasa, kepemimpinan" },
  { label: "Program Internasional", href: "/academics/international", description: "Kelas global, pertukaran pelajar" },
  { label: "Kehidupan Siswa", href: "/student-life", description: "Asrama, ekstrakurikuler, keseharian" },
  { label: "Pendaftaran (PPDB)", href: "/admissions", description: "Alur, syarat, jadwal, dan formulir pendaftaran" },
  { label: "Beasiswa", href: "/scholarships", description: "Beasiswa prestasi, tahfizh, talenta, afirmasi" },
  { label: "Prestasi", href: "/achievements", description: "Prestasi siswa nasional dan internasional" },
  { label: "Galeri", href: "/gallery", description: "Foto kegiatan dan kampus" },
  { label: "Berita", href: "/news", description: "Berita dan artikel terbaru" },
  { label: "Agenda", href: "/events", description: "Kalender kegiatan sekolah" },
  { label: "FAQ", href: "/faq", description: "Pertanyaan yang sering diajukan" },
  { label: "Kontak", href: "/contact", description: "Alamat, telepon, email, peta lokasi" },
];
