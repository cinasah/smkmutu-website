import type { ImageSpec, Pillar, Stat } from "@/types";

export const heroImage: ImageSpec = {
  alt: "Suasana pagi kampus SMK Muhammadiyah 7 Gondanglegi",
  prompt:
    "Cinematic wide photograph of a modern Islamic vocational high school (SMK) campus in Gondanglegi, Malang, at golden hour morning, students in grey-and-navy vocational uniforms walking along tidy paths, workshop and classroom buildings with green trees, soft morning light, ultra-realistic, 16:9",
  tone: "blue",
  icon: "school",
  label: "Kampus SMK Mutu",
};

export const heroFloatingCards = [
  {
    icon: "badge-check",
    title: "Akreditasi A (Unggul)",
    subtitle: "BAN-S/M Nasional",
  },
  {
    icon: "globe",
    title: "Kurikulum Internasional",
    subtitle: "Cambridge Framework",
  },
  {
    icon: "trophy",
    title: "40+ Prestasi / Tahun",
    subtitle: "Nasional & Internasional",
  },
] as const;

export const stats: Stat[] = [
  { value: 1250, suffix: "+", label: "Siswa Aktif dari 27 Provinsi", icon: "users" },
  { value: 135, suffix: "+", label: "Pendidik & Pengasuh Profesional", icon: "user-check" },
  { value: 98, suffix: "%", label: "Alumni Diterima di PTN & Kampus Dunia", icon: "graduation" },
  { value: 12, suffix: " Ha", label: "Kampus Hijau Terpadu", icon: "leaf" },
];

export const pillars: Pillar[] = [
  {
    title: "Kurikulum Terintegrasi",
    description:
      "Kurikulum Merdeka dipadukan dengan kerangka Cambridge sehingga siswa siap bersaing di tingkat nasional maupun global tanpa kehilangan jati diri.",
    icon: "compass",
  },
  {
    title: "Pendidikan Karakter",
    description:
      "Pembiasaan ibadah, adab, dan kepemimpinan setiap hari di asrama membentuk pribadi yang jujur, tangguh, dan peduli sesama.",
    icon: "heart",
  },
  {
    title: "Kelas Kecil & Personal",
    description:
      "Rasio 1 guru untuk 15 siswa memastikan setiap anak dikenal, didampingi, dan berkembang sesuai potensinya masing-masing.",
    icon: "users",
  },
  {
    title: "Ekosistem Bilingual",
    description:
      "Bahasa Inggris dan Arab digunakan dalam keseharian kampus, didukung native mentor dan program persiapan sertifikasi internasional.",
    icon: "languages",
  },
  {
    title: "Pengasuhan Asrama Hangat",
    description:
      "Setiap 12 siswa didampingi satu musyrif/musyrifah yang berperan sebagai kakak, mentor, sekaligus teladan selama 24 jam.",
    icon: "moon",
  },
  {
    title: "Jaringan Global",
    description:
      "Kemitraan dengan sekolah dan universitas di Asia, Australia, dan Eropa membuka peluang pertukaran pelajar dan studi lanjut.",
    icon: "globe",
  },
];

export const internationalImage: ImageSpec = {
  alt: "Siswa program internasional berdiskusi dengan mentor asing",
  prompt:
    "Bright modern classroom scene, diverse group of Indonesian high-school students in navy blazers collaborating with a friendly international mentor around a table with laptops and world map, large windows with campus greenery outside, natural light, candid documentary style, 4:3",
  tone: "sky",
  icon: "globe",
  label: "Global Classroom",
};

export const campusTourImage: ImageSpec = {
  alt: "Keluarga mengikuti tur kampus bersama pemandu sekolah",
  prompt:
    "Warm afternoon photograph of an Indonesian family with two children being guided across a beautiful modern school courtyard by a smiling teacher-guide, manicured tropical gardens, contemporary architecture with wooden shading fins, golden hour glow, shallow depth of field, 16:9",
  tone: "gold",
  icon: "map-pin",
  label: "Campus Tour Sabtu",
};
