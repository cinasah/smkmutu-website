import type {
  Achievement,
  AdmissionStep,
  EventItem,
  FaqItem,
  GalleryItem,
  ScheduleItem,
  Scholarship,
  TimelineItem,
  ValueItem,
} from "@/types";

export const events: EventItem[] = [
  {
    title: "Open House & Campus Tour PPDB 2026/2027",
    date: "2026-08-01",
    time: "08.00 – 12.00 WIB",
    location: "Aula Utama & Kampus SMK Mutu",
    description:
      "Kenali kurikulum, asrama, dan fasilitas SMK Mutu secara langsung. Terbuka untuk seluruh keluarga calon siswa, gratis dengan pendaftaran.",
    category: "PPDB",
  },
  {
    title: "SMK Mutu Science & Innovation Fair",
    date: "2026-08-15",
    time: "09.00 – 15.00 WIB",
    location: "Gedung Sains Terpadu",
    description:
      "Pameran karya riset dan inovasi siswa lintas jenjang, terbuka untuk umum dan sekolah mitra.",
    category: "Akademik",
  },
  {
    title: "Tes Seleksi PPDB Gelombang 2",
    date: "2026-09-05",
    time: "07.30 – 12.00 WIB",
    location: "Kampus SMK Mutu & Daring",
    description:
      "Asesmen akademik, wawancara siswa, dan wawancara orang tua untuk pendaftar gelombang 2.",
    category: "PPDB",
  },
  {
    title: "SMK Mutu Interschool Debate Championship",
    date: "2026-09-19",
    time: "08.00 – 17.00 WIB",
    location: "Learning Commons",
    description:
      "Kompetisi debat bahasa Inggris antar-SMP/SMA se-Jawa Timur memperebutkan piala bergilir SMK Mutu.",
    category: "Kompetisi",
  },
  {
    title: "Family Day & Pentas Akhir Semester",
    date: "2026-12-12",
    time: "08.00 – 14.00 WIB",
    location: "Amfiteater Kampus",
    description:
      "Hari keluarga dengan pentas seni siswa, bazar wirausaha, dan penerimaan rapor semester ganjil.",
    category: "Keluarga",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Apa saja jenjang pendidikan yang tersedia?",
    answer:
      "Pondok Pesantren Entrepreneur Muhammadiyah (PEM) Gondanglegi menaungi program enam tahun: tiga tahun di SMP Muhammadiyah 9 Gondanglegi, dilanjutkan tiga tahun di SMK Muhammadiyah 7 Gondanglegi.",
    category: "Umum",
  },
  {
    question: "Kurikulum apa yang digunakan?",
    answer:
      "SMK Muhammadiyah 7 Gondanglegi menggunakan Kurikulum Merdeka (IKM) dengan konsentrasi keahlian pada kelas 10 hingga 12, dipadukan pendidikan kepesantrenan PEM: tahfizh, kajian keislaman, dan pembinaan karakter.",
    category: "Umum",
  },
  {
    question: "Apa saja konsentrasi keahlian yang tersedia di SMK?",
    answer:
      "SMK Mutu membuka konsentrasi keahlian di bidang otomotif (kendaraan ringan, sepeda motor, alat berat, ototronik), ketenagalistrikan, teknik jaringan komputer dan telekomunikasi, desain komunikasi visual, layanan kesehatan dan kefarmasian, manajemen perkantoran, akuntansi dan perbankan, perhotelan, serta kuliner. [CONTOH — mohon konfirmasi daftar jurusan yang dibuka tahun ajaran ini.]",
    category: "Umum",
  },
  {
    question: "Apakah semua siswa tinggal di asrama?",
    answer:
      "[CONTOH — perlu konfirmasi sekolah.] Santri PEM tinggal di asrama dan didampingi musyrif/musyrifah selama masa studi. Ketentuan bagi siswa SMK non-asrama silakan dikonfirmasi ke panitia PPDB.",
    category: "Asrama",
  },
  {
    question: "Bagaimana pengawasan dan komunikasi anak dengan orang tua di asrama?",
    answer:
      "[CONTOH] Santri didampingi musyrif/musyrifah selama di asrama. Ketentuan jadwal komunikasi dan penjengukan mengikuti aturan pondok yang berlaku.",
    category: "Asrama",
  },
  {
    question: "Kapan pendaftaran siswa baru dibuka?",
    answer:
      "[CONTOH] Jadwal dan gelombang PPDB diumumkan tiap tahun ajaran. Silakan hubungi panitia PPDB untuk jadwal terbaru.",
    category: "Pendaftaran",
  },
  {
    question: "Apa saja tahapan seleksi masuk?",
    answer:
      "[CONTOH] Tahapan seleksi meliputi pendaftaran, tes baca Al-Qur'an, wawancara calon siswa dan orang tua, serta pemilihan konsentrasi keahlian. Rincian resmi menunggu konfirmasi panitia PPDB.",
    category: "Pendaftaran",
  },
  {
    question: "Apakah tersedia beasiswa?",
    answer:
      "[CONTOH] Informasi jalur beasiswa yang tersedia beserta cakupannya menunggu konfirmasi sekolah. Silakan tanyakan langsung ke panitia PPDB.",
    category: "Biaya",
  },
  {
    question: "Berapa kisaran biaya pendidikan di SMK Mutu?",
    answer:
      "Rincian biaya berbeda tiap jenjang dan diperbarui setiap tahun ajaran. Silakan unduh brosur biaya terbaru pada halaman Pendaftaran atau hubungi tim PPDB kami melalui WhatsApp untuk simulasi biaya lengkap.",
    category: "Biaya",
  },
  {
    question: "Bagaimana dengan layanan kesehatan siswa?",
    answer:
      "[CONTOH] Layanan kesehatan siswa dikoordinasikan sekolah bersama pondok. Rincian fasilitas dan mitra rujukan menunggu konfirmasi sekolah.",
    category: "Umum",
  },
  {
    question: "Apakah sekolah menerima siswa pindahan?",
    answer:
      "Kami menerima siswa pindahan pada semester tertentu selama kuota tersedia. Prosesnya sama dengan seleksi reguler ditambah penyetaraan akademik. Silakan konsultasikan dengan tim PPDB terlebih dahulu.",
    category: "Pendaftaran",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Medali Emas — Asia Youth Robotics Championship",
    student: "Tim SORT-IKA (SMA)",
    level: "SMA",
    year: "2026",
    scope: "Internasional",
    icon: "trophy",
  },
  {
    title: "Medali Emas OSN Matematika",
    student: "Kirana Salsabila",
    level: "SMP",
    year: "2026",
    scope: "Nasional",
    icon: "medal",
  },
  {
    title: "Juara 1 National Schools Debating Championship",
    student: "Tim Debat SMK Mutu",
    level: "SMA",
    year: "2025",
    scope: "Nasional",
    icon: "mic",
  },
  {
    title: "Best Delegate — Asia-Pacific Model United Nations",
    student: "Muhammad Raihan",
    level: "SMA",
    year: "2025",
    scope: "Internasional",
    icon: "globe",
  },
  {
    title: "Medali Perak OSN IPA",
    student: "Naufal Abrisam",
    level: "SD",
    year: "2025",
    scope: "Nasional",
    icon: "medal",
  },
  {
    title: "Juara Umum Kejurprov Panahan Pelajar",
    student: "Kontingen Panahan SMK Mutu",
    level: "SMP–SMA",
    year: "2025",
    scope: "Provinsi",
    icon: "target",
  },
  {
    title: "Gold Award — International Youth Art Competition",
    student: "Alya Ramadhani",
    level: "SMP",
    year: "2024",
    scope: "Internasional",
    icon: "palette",
  },
  {
    title: "Juara 1 Musabaqah Hifzhil Qur'an Pelajar Nasional",
    student: "Hafizh Abdurrahman",
    level: "SMA",
    year: "2024",
    scope: "Nasional",
    icon: "moon",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Upacara pagi di lapangan utama",
    category: "Kampus",
    wide: true,
    image: {
      alt: "Upacara bendera pagi di lapangan utama kampus",
      prompt:
        "Wide aerial view of a neat morning flag ceremony on a green school field, hundreds of students in navy-and-white uniforms in perfect rows, modern campus buildings and hills behind, soft morning light, 16:9",
      tone: "blue",
      icon: "sun",
      label: "Upacara Pagi",
    },
  },
  {
    title: "Eksperimen kimia kelas X",
    category: "Akademik",
    image: {
      alt: "Siswa melakukan eksperimen kimia di laboratorium",
      prompt:
        "Close-up of Indonesian students in safety goggles observing a colorful chemistry reaction in glass beakers, modern lab, shallow depth of field, vivid educational photography, 1:1",
      tone: "sky",
      icon: "flask",
      label: "Lab Kimia",
    },
  },
  {
    title: "Latihan orkestra sekolah",
    category: "Seni",
    image: {
      alt: "Orkestra siswa berlatih di studio musik",
      prompt:
        "School orchestra of Indonesian students rehearsing with violins and cellos in a warm wooden music studio, conductor mid-gesture, golden practice-room lighting, 1:1",
      tone: "gold",
      icon: "music",
      label: "Orkestra",
    },
  },
  {
    title: "Final liga futsal antar-asrama",
    category: "Olahraga",
    image: {
      alt: "Pertandingan futsal antar asrama di GOR",
      prompt:
        "Action shot of an exciting student futsal match in an indoor sports hall, player striking the ball, teammates cheering from the bench, dynamic motion blur, sports photography, 1:1",
      tone: "blue",
      icon: "dumbbell",
      label: "Liga Futsal",
    },
  },
  {
    title: "Halaqah sore di taman masjid",
    category: "Asrama",
    image: {
      alt: "Siswa mengikuti halaqah sore di taman masjid",
      prompt:
        "Peaceful circle of students studying together on green grass near a modern mosque at golden hour, mentor teaching gently, long soft shadows, serene documentary photo, 1:1",
      tone: "sand",
      icon: "moon",
      label: "Halaqah Sore",
    },
  },
  {
    title: "Ekspedisi kepemimpinan ke Bromo",
    category: "Kegiatan",
    wide: true,
    image: {
      alt: "Siswa mendaki bukit saat ekspedisi kepemimpinan",
      prompt:
        "Epic wide shot of a line of Indonesian students hiking a grassy volcanic ridge at sunrise with mist in the valleys, backpacks and flags, adventurous inspiring mood, 16:9",
      tone: "night",
      icon: "compass",
      label: "Ekspedisi Bromo",
    },
  },
  {
    title: "Presentasi proyek riset SMP",
    category: "Akademik",
    image: {
      alt: "Siswa mempresentasikan poster riset",
      prompt:
        "Junior-high student proudly explaining a research poster to visitors at a school science fair, colorful booths behind, bright exhibition hall, candid photo, 1:1",
      tone: "sky",
      icon: "lightbulb",
      label: "Pameran Riset",
    },
  },
  {
    title: "Memasak bersama di dining hall",
    category: "Asrama",
    image: {
      alt: "Siswa mengikuti kelas memasak di dapur sekolah",
      prompt:
        "Cheerful cooking class of students in aprons preparing healthy Indonesian food with a chef instructor in a clean commercial school kitchen, steam and warm light, 1:1",
      tone: "gold",
      icon: "utensils",
      label: "Cooking Class",
    },
  },
  {
    title: "Perayaan wisuda kelas XII",
    category: "Kampus",
    image: {
      alt: "Wisudawan melempar toga di halaman kampus",
      prompt:
        "Joyful graduating students in navy gowns throwing caps into the air on a green campus lawn, modern school building behind, blue sky with soft clouds, celebratory wide shot, 1:1",
      tone: "blue",
      icon: "graduation",
      label: "Wisuda",
    },
  },
  {
    title: "Kelas melukis di studio seni",
    category: "Seni",
    image: {
      alt: "Siswa melukis di studio seni yang terang",
      prompt:
        "Focused students painting on easels in a bright art studio with big windows, colorful palettes and canvases, creative joyful atmosphere, 1:1",
      tone: "gold",
      icon: "palette",
      label: "Studio Seni",
    },
  },
  {
    title: "Renang pagi di kolam kampus",
    category: "Olahraga",
    image: {
      alt: "Latihan renang pagi siswa di kolam sekolah",
      prompt:
        "Morning swim training in a clean semi-olympic school pool, swimmers mid-stroke creating splashes, lane ropes, fresh blue tones, energetic sports photo, 1:1",
      tone: "sky",
      icon: "dumbbell",
      label: "Kolam Renang",
    },
  },
  {
    title: "Malam keakraban asrama",
    category: "Kegiatan",
    image: {
      alt: "Siswa berkumpul di api unggun malam keakraban",
      prompt:
        "Warm night bonfire gathering of boarding students sitting in a circle with acoustic guitar, string lights between trees, genuine laughter, cozy night photography, 1:1",
      tone: "night",
      icon: "sparkles",
      label: "Malam Keakraban",
    },
  },
];

export const galleryCategories = [
  "Semua",
  "Kampus",
  "Akademik",
  "Asrama",
  "Seni",
  "Olahraga",
  "Kegiatan",
] as const;

export const values: ValueItem[] = [
  {
    title: "Iman & Akhlak",
    description:
      "Keimanan yang hidup dalam ibadah dan akhlak mulia menjadi kompas setiap langkah warga sekolah.",
    icon: "moon",
  },
  {
    title: "Integritas",
    description:
      "Jujur pada diri, amanah pada tugas — kami menjunjung kebenaran bahkan saat tak ada yang melihat.",
    icon: "shield",
  },
  {
    title: "Keunggulan",
    description:
      "Standar tinggi dalam belajar, berkarya, dan melayani; hal baik dikerjakan dengan sungguh-sungguh.",
    icon: "star",
  },
  {
    title: "Kolaborasi",
    description:
      "Kami tumbuh bersama — antar siswa, guru, orang tua, dan mitra — karena karya besar tak lahir sendirian.",
    icon: "handshake",
  },
  {
    title: "Kepedulian Global",
    description:
      "Berpikir mendunia, berakar budaya, dan tergerak memberi manfaat bagi sesama dan lingkungan.",
    icon: "globe",
  },
];

export const historyTimeline: TimelineItem[] = [
  {
    year: "2009",
    title: "Peletakan Batu Pertama",
    description:
      "Perguruan Muhammadiyah Gondanglegi mendirikan sekolah di lereng hijau Malang dengan 3 ruang kelas dan 42 siswa SMP perintis.",
  },
  {
    year: "2012",
    title: "Angkatan Pertama & Asrama Putri",
    description:
      "Kelulusan perdana dengan hasil ujian 10 besar kabupaten; asrama putri dan masjid kampus mulai dibangun.",
  },
  {
    year: "2015",
    title: "Pembukaan Jenjang SMA",
    description:
      "jenjang SMA dibuka menjawab permintaan orang tua; laboratorium sains terpadu dan perpustakaan dua lantai diresmikan.",
  },
  {
    year: "2018",
    title: "Akreditasi A & Jenjang SD",
    description:
      "Seluruh jenjang meraih Akreditasi A (Unggul). jenjang SD hadir dengan konsep fullday school berbasis proyek.",
  },
  {
    year: "2021",
    title: "Kelas Internasional Perdana",
    description:
      "Kerangka Cambridge diadopsi penuh; siswa SMK Mutu mulai menorehkan prestasi di kompetisi internasional.",
  },
  {
    year: "2024",
    title: "Kampus Hijau 12 Hektar",
    description:
      "Perluasan kampus rampung: sport center, amfiteater, kebun edukasi, dan asrama baru berkapasitas 1.500 siswa.",
  },
  {
    year: "2026",
    title: "Menuju Sekolah Kelas Dunia",
    description:
      "Kemitraan universitas lima benua dan 1.250 siswa dari 27 provinsi menandai babak baru SMK Mutu sebagai sekolah rujukan nasional.",
  },
];

export const dailySchedule: ScheduleItem[] = [
  { time: "03.45", activity: "Bangun, qiyamullail & persiapan Subuh", icon: "moon" },
  { time: "04.30", activity: "Shalat Subuh berjamaah & tahfizh pagi", icon: "sun" },
  { time: "06.00", activity: "Sarapan, mandi & persiapan sekolah", icon: "utensils" },
  { time: "07.15", activity: "Kegiatan belajar mengajar sesi pagi", icon: "book" },
  { time: "12.15", activity: "Shalat Zhuhur, makan siang & istirahat", icon: "clock" },
  { time: "13.30", activity: "KBM sesi siang / praktikum / klub akademik", icon: "flask" },
  { time: "15.30", activity: "Shalat Ashar & ekstrakurikuler pilihan", icon: "dumbbell" },
  { time: "18.00", activity: "Shalat Maghrib, tilawah & makan malam", icon: "moon" },
  { time: "19.30", activity: "Belajar mandiri terbimbing (prep time)", icon: "pen" },
  { time: "21.30", activity: "Persiapan tidur & lampu padam", icon: "bed" },
];

export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: "Pendaftaran Daring",
    description:
      "Isi formulir pendaftaran, unggah dokumen (rapor, akta, KK, pas foto), dan lakukan pembayaran biaya pendaftaran.",
    icon: "clipboard",
  },
  {
    step: 2,
    title: "Asesmen Akademik",
    description:
      "Tes matematika, literasi, dan bahasa Inggris — dapat diikuti luring di kampus atau daring terproktor.",
    icon: "pen",
  },
  {
    step: 3,
    title: "Tes Al-Qur'an & Wawancara Siswa",
    description:
      "Asesmen baca Al-Qur'an sesuai jenjang serta wawancara motivasi dan kesiapan berasrama.",
    icon: "mic",
  },
  {
    step: 4,
    title: "Wawancara Orang Tua",
    description:
      "Dialog visi pendidikan keluarga bersama tim pengasuhan untuk memastikan kesamaan harapan.",
    icon: "users",
  },
  {
    step: 5,
    title: "Pengumuman & Daftar Ulang",
    description:
      "Hasil seleksi diumumkan maksimal 14 hari kerja. Siswa diterima melakukan daftar ulang dan bergabung di program matrikulasi.",
    icon: "badge-check",
  },
];

export const scholarships: Scholarship[] = [
  {
    title: "Beasiswa Prestasi Akademik",
    coverage: "Hingga 100% biaya pendidikan",
    description:
      "Bagi peraih medali OSN/olimpiade internasional atau peringkat teratas asesmen masuk SMK Mutu.",
    criteria: [
      "Medali kompetisi sains nasional/internasional, atau",
      "Nilai asesmen masuk pada 5% teratas",
      "Wawancara komitmen belajar",
    ],
    icon: "medal",
  },
  {
    title: "Beasiswa Tahfizh",
    coverage: "Hingga 100% biaya pendidikan",
    description:
      "Apresiasi bagi penghafal Al-Qur'an dengan bacaan mutqin yang siap menjadi teladan di asrama.",
    criteria: [
      "Hafalan minimal 10 juz (SMP) / 15 juz (SMA)",
      "Lulus tasmi' dan uji tajwid",
      "Rekomendasi guru/ustadz pembimbing",
    ],
    icon: "moon",
  },
  {
    title: "Beasiswa Talenta Seni & Olahraga",
    coverage: "Hingga 75% biaya pendidikan",
    description:
      "Untuk atlet dan seniman muda berprestasi minimal tingkat provinsi yang ingin terus berkembang.",
    criteria: [
      "Juara 1–3 kejuaraan tingkat provinsi/nasional",
      "Uji praktik bersama pelatih/pembina",
      "Komitmen membela sekolah dalam kompetisi",
    ],
    icon: "trophy",
  },
  {
    title: "Beasiswa Afirmasi",
    coverage: "Hingga 100% biaya pendidikan + asrama",
    description:
      "Membuka pintu bagi putra-putri terbaik dari keluarga prasejahtera dan daerah 3T di seluruh Indonesia.",
    criteria: [
      "Surat keterangan tidak mampu / dokumen pendukung",
      "Potensi akademik dan karakter melalui seleksi khusus",
      "Prioritas bagi daerah 3T dan yatim/piatu",
    ],
    icon: "heart",
  },
];
