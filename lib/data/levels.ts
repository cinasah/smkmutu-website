import type { LevelInfo } from "@/types";

export const levels: LevelInfo[] = [
  {
    slug: "pem",
    short: "PEM",
    name: "Pondok Pesantren Entrepreneur Muhammadiyah",
    ages: "Program 6 tahun",
    tagline: "Rumah Tumbuh Santri Pengusaha",
    description:
      "PEM Gondanglegi adalah pesantren yang memadukan pendidikan formal dan kepesantrenan dalam satu program enam tahun: tiga tahun di SMP Muhammadiyah 9 dan tiga tahun di SMK Muhammadiyah 7. Santri dibina dalam tahfidz, bahasa Arab dan Inggris, serta jiwa wirausaha di lingkungan asrama seluas 1,6 hektar.",
    highlights: [
      {
        title: "Program Enam Tahun",
        description: "Tiga tahun SMP Muhammadiyah 9 dilanjutkan tiga tahun SMK Muhammadiyah 7.",
        icon: "compass",
      },
      {
        title: "Tahfidz Al-Qur'an",
        description: "Setoran hafalan harian dengan pendampingan musyrif/musyrifah.",
        icon: "book",
      },
      {
        title: "Pendidikan Entrepreneur",
        description: "Santri dilatih berwirausaha melalui unit usaha dan praktik nyata pondok.",
        icon: "lightbulb",
      },
      {
        title: "Lingkungan Dua Bahasa",
        description: "Bahasa Arab dan Inggris dibiasakan dalam keseharian asrama.",
        icon: "languages",
      },
    ],
    curriculum: [
      "Pendidikan formal SMP dan SMK berkurikulum nasional",
      "Kepesantrenan: tahfidz, kajian kitab, dan pembinaan adab",
      "Bahasa Arab dan Inggris sebagai bahasa keseharian",
      "Program kewirausahaan berbasis unit usaha pondok",
    ],
    image: {
      alt: "Santri PEM Gondanglegi mengaji bersama di masjid pondok",
      prompt:
        "Indonesian boarding-school santri in white koko shirts and peci reciting Qur'an together on the carpeted floor of a bright mosque, ustadz mentoring beside them, warm morning light through tall windows, candid documentary photography, 4:3",
      tone: "gold",
      icon: "backpack",
      label: "PEM Gondanglegi",
    },
  },
  {
    slug: "smp",
    short: "SMP",
    name: "SMP Muhammadiyah 9 Gondanglegi",
    ages: "Usia 12–15 tahun",
    tagline: "Masa Emas Eksplorasi & Kemandirian",
    description:
      "SMP Muhammadiyah 9 Gondanglegi adalah jenjang formal pertama di dalam PEM. Siswa mulai tinggal di asrama dan belajar mengelola diri. Kurikulum dirancang menantang namun suportif: riset muda, kompetisi, organisasi, dan mentoring pribadi membantu remaja menemukan kekuatan dirinya dan tumbuh menjadi pribadi yang percaya diri.",
    highlights: [
      {
        title: "Boarding Pertama yang Hangat",
        description: "Transisi asrama didampingi musyrif dengan program adaptasi 90 hari.",
        icon: "bed",
      },
      {
        title: "Riset Muda",
        description: "Setiap siswa menuntaskan satu proyek riset per tahun hingga pameran karya.",
        icon: "flask",
      },
      {
        title: "Klub Kompetisi",
        description: "Pembinaan olimpiade sains, matematika, dan debat sejak kelas 7.",
        icon: "trophy",
      },
      {
        title: "Leadership Camp",
        description: "Latihan kepemimpinan berjenjang melalui organisasi siswa dan ekspedisi alam.",
        icon: "compass",
      },
    ],
    curriculum: [
      "Kurikulum Merdeka dengan penguatan projek profil pelajar",
      "Tahfizh dengan setoran harian personal",
      "Bahasa Inggris & Arab aktif dalam kehidupan asrama",
      "Program digital: coding, desain, dan literasi media",
    ],
    image: {
      alt: "Siswa SMP presentasi proyek riset di kelas modern",
      prompt:
        "Confident Indonesian junior-high students presenting a science research poster in a modern bright classroom, classmates listening attentively, teacher smiling at the side, navy and gold uniform accents, natural window light, editorial photography, 4:3",
      tone: "sky",
      icon: "book",
      label: "SMP Muhammadiyah 9",
    },
  },
  {
    slug: "smk",
    short: "SMK",
    name: "SMK Muhammadiyah 7 Gondanglegi",
    ages: "Usia 15–18 tahun",
    tagline: "Siap Kerja, Siap Kuliah, Siap Wirausaha",
    description:
      "SMK Muhammadiyah 7 Gondanglegi membekali siswa dengan kompetensi keahlian terapan yang diakui industri. Berdiri sejak 1994 dan terakreditasi A, SMK Mutu membuka belasan konsentrasi keahlian dari bidang teknologi, otomotif, kesehatan, bisnis, hingga perhotelan dan kuliner.",
    highlights: [
      {
        title: "Belasan Konsentrasi Keahlian",
        description: "Otomotif, ketenagalistrikan, TJKT, DKV, kesehatan, bisnis, perhotelan, dan kuliner.",
        icon: "graduation",
      },
      {
        title: "Praktik Kerja Lapangan",
        description: "Siswa magang di dunia usaha dan industri sebagai bagian dari kurikulum.",
        icon: "handshake",
      },
      {
        title: "Bengkel & Lab Kejuruan",
        description: "Pembelajaran berbasis praktik di bengkel dan laboratorium tiap program keahlian.",
        icon: "flask",
      },
      {
        title: "Jiwa Wirausaha",
        description: "Penguatan kewirausahaan sejalan dengan pembinaan entrepreneur di PEM.",
        icon: "lightbulb",
      },
    ],
    curriculum: [
      "Kurikulum Merdeka (IKM) dengan konsentrasi keahlian kelas 10–12",
      "Praktik Kerja Lapangan bersama mitra dunia usaha dan industri",
      "Tahfizh dan kajian keislaman sebagai penguat karakter",
      "Kelas kewirausahaan dengan praktik unit usaha siswa",
    ],
    image: {
      alt: "Siswa SMK praktik di bengkel kejuruan bersama guru",
      prompt:
        "Indonesian vocational high school students in grey work coveralls practising on an engine bay in a bright, well-equipped school workshop, instructor guiding them, tools neatly racked on the wall, natural daylight, editorial documentary photography, 4:3",
      tone: "blue",
      icon: "graduation",
      label: "SMK Muhammadiyah 7",
    },
  },
];

export function getLevel(slug: string): LevelInfo | undefined {
  return levels.find((l) => l.slug === slug);
}
