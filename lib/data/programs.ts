import type { Program } from "@/types";

export const programs: Program[] = [
  {
    title: "Tahfizh & Karakter Qur'ani",
    description:
      "Program penghafalan Al-Qur'an dengan metode talaqqi personal, dipadukan pembinaan adab dan keteladanan agar hafalan tumbuh bersama akhlak.",
    icon: "moon",
    points: [
      "Target bertahap: juz 30 (SD), 5 juz (SMP), 10 juz (SMA)",
      "Setoran harian dengan musyrif hafizh bersanad",
      "Wisuda tahfizh dan apresiasi keluarga setiap tahun",
    ],
    image: {
      alt: "Siswa menghafal Al-Qur'an di ruang belajar yang tenang",
      prompt:
        "Serene morning scene of Indonesian students memorizing the Quran in a beautiful minimalist prayer hall with warm wooden lattice screens, soft god-rays through tall windows, peaceful atmosphere, documentary style, 4:3",
      tone: "sand",
      icon: "moon",
      label: "Program Tahfizh",
    },
  },
  {
    title: "STEM & Riset Muda",
    description:
      "Laboratorium terpadu, mentor riset, dan kurikulum berpikir komputasional menyiapkan ilmuwan dan inovator masa depan sejak dini.",
    icon: "flask",
    points: [
      "Proyek riset tahunan hingga pameran & kompetisi",
      "Klub robotik, coding, dan sains data",
      "Kemitraan laboratorium dengan universitas mitra",
    ],
    image: {
      alt: "Siswa merakit robot di laboratorium STEM",
      prompt:
        "Focused Indonesian students assembling a line-following robot at a clean modern STEM lab bench with 3D printers in the background, blue accent lighting, bright and inspiring, editorial technology photography, 4:3",
      tone: "blue",
      icon: "flask",
      label: "STEM Lab",
    },
  },
  {
    title: "Global Language Program",
    description:
      "Tiga bahasa asing — Inggris, Arab, dan Mandarin — diajarkan secara imersif dengan native mentor dan target sertifikasi internasional.",
    icon: "languages",
    points: [
      "English & Arabic day dalam kehidupan asrama",
      "Persiapan IELTS, TOEFL, dan HSK",
      "Lomba debat dan pidato tingkat nasional",
    ],
    image: {
      alt: "Kelas percakapan bahasa bersama native mentor",
      prompt:
        "Lively language classroom with Indonesian students practicing conversation with a native English mentor, colorful flag garlands, students laughing naturally, bright airy room with plants, candid photo, 4:3",
      tone: "sky",
      icon: "languages",
      label: "Language Center",
    },
  },
  {
    title: "Leadership & Entrepreneurship",
    description:
      "Organisasi siswa, ekspedisi alam, dan inkubator bisnis melatih keberanian memimpin, mengambil keputusan, dan menciptakan solusi.",
    icon: "rocket",
    points: [
      "Student council dengan mentoring alumni",
      "Ekspedisi kepemimpinan lintas gunung & budaya",
      "Demo day bisnis siswa di hadapan investor tamu",
    ],
    image: {
      alt: "Siswa memimpin diskusi kelompok di aula terbuka",
      prompt:
        "Charismatic Indonesian teenage student leading a team discussion on an open-air amphitheater on a green campus, teammates seated on wooden steps with notebooks, late afternoon warm light, inspiring leadership mood, 4:3",
      tone: "gold",
      icon: "rocket",
      label: "Leadership Program",
    },
  },
  {
    title: "Seni & Budaya Nusantara",
    description:
      "Studio seni, sanggar tari, dan orkestra sekolah menjaga akar budaya sekaligus mengasah kreativitas hingga panggung internasional.",
    icon: "palette",
    points: [
      "Sanggar tari tradisi & modern",
      "Orkestra, paduan suara, dan seni rupa",
      "Pentas budaya tahunan SMK Mutu Culture Night",
    ],
    image: {
      alt: "Penampilan tari tradisional siswa di panggung sekolah",
      prompt:
        "Spectacular stage performance of Indonesian traditional saman-style dance by uniformed students under warm golden stage lights, dynamic synchronized pose, audience silhouettes, professional event photography, 4:3",
      tone: "night",
      icon: "palette",
      label: "Culture Night",
    },
  },
  {
    title: "Olahraga Prestasi",
    description:
      "Sport center standar nasional dengan pelatih berlisensi membina atlet pelajar di cabang panahan, futsal, basket, renang, dan pencak silat.",
    icon: "dumbbell",
    points: [
      "Seleksi dan pembinaan atlet berjenjang",
      "Liga internal antar-asrama setiap semester",
      "Jalur beasiswa talenta olahraga",
    ],
    image: {
      alt: "Latihan panahan siswa di lapangan sekolah",
      prompt:
        "Indonesian student athletes practicing archery on a manicured green field at golden hour, coach observing form, mountains in the far background, crisp sports photography with shallow depth of field, 4:3",
      tone: "gold",
      icon: "dumbbell",
      label: "Sport Center",
    },
  },
];
