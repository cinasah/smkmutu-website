import type { Leader, Teacher, Testimonial } from "@/types";

export const teachers: Teacher[] = [
  {
    name: "Dr. Farhan Alamsyah, M.Pd.",
    role: "Guru Fisika & Pembina Olimpiade",
    credential: "Doktor Pendidikan Fisika, pembina 12 medali OSN",
    quote: "Fisika bukan rumus untuk dihafal, tapi cara membaca keagungan semesta.",
    image: {
      alt: "Potret guru fisika pria tersenyum di depan laboratorium",
      prompt:
        "Professional warm portrait of a friendly Indonesian male physics teacher in his 40s wearing smart casual shirt, standing in a modern lab softly blurred behind, genuine smile, soft window light, editorial headshot, 3:4",
      tone: "blue",
      icon: "flask",
    },
  },
  {
    name: "Ustazah Nadia Rahmi, Lc.",
    role: "Kepala Program Tahfizh",
    credential: "Lulusan Universitas Al-Azhar, hafizhah 30 juz",
    quote: "Setiap anak punya kecepatan hafalannya sendiri. Tugas kami menemani dengan sabar.",
    image: {
      alt: "Potret ustazah muda tersenyum ramah",
      prompt:
        "Warm professional portrait of a young Indonesian female teacher wearing an elegant neutral hijab, kind confident smile, softly blurred library background, natural window light, editorial headshot, 3:4",
      tone: "sand",
      icon: "moon",
    },
  },
  {
    name: "Emily Hartono, M.A.",
    role: "Koordinator Program Internasional",
    credential: "Master TESOL University of Melbourne, examiner Cambridge",
    quote: "Bahasa adalah paspor pertama anak-anak kita menuju panggung dunia.",
    image: {
      alt: "Potret koordinator program internasional wanita",
      prompt:
        "Professional portrait of a cheerful Indonesian-Australian female educator in her 30s wearing a blazer, modern bright classroom bokeh background, approachable smile, editorial headshot, 3:4",
      tone: "sky",
      icon: "globe",
    },
  },
  {
    name: "Rizky Mahendra, S.Kom.",
    role: "Guru Informatika & Robotik",
    credential: "Mentor juara kompetisi robotik Asia 2025",
    quote: "Di kelas kami, gagal itu data — kita perbaiki, lalu coba lagi.",
    image: {
      alt: "Potret guru robotik pria muda dengan robot di tangan",
      prompt:
        "Energetic portrait of a young Indonesian male computer science teacher holding a small student-built robot, modern makerspace blurred behind, friendly grin, soft studio-like light, 3:4",
      tone: "blue",
      icon: "rocket",
    },
  },
  {
    name: "Dewi Kartika, M.Psi.",
    role: "Konselor & Kepala Wellness",
    credential: "Psikolog pendidikan berlisensi, 15 tahun pengalaman",
    quote: "Anak yang merasa aman dan diterima akan berani bermimpi besar.",
    image: {
      alt: "Potret konselor sekolah wanita yang hangat",
      prompt:
        "Gentle professional portrait of an Indonesian female school counselor in her 40s with warm empathetic expression, cozy counseling room with plants blurred behind, soft natural light, 3:4",
      tone: "gold",
      icon: "heart",
    },
  },
  {
    name: "Coach Bagas Prasetyo",
    role: "Kepala Pembinaan Olahraga",
    credential: "Pelatih panahan berlisensi nasional, mantan atlet PON",
    quote: "Disiplin di lapangan hari ini adalah karakter di kehidupan esok.",
    image: {
      alt: "Potret pelatih olahraga pria di lapangan",
      prompt:
        "Dynamic portrait of a fit Indonesian male sports coach in his 30s wearing a navy tracksuit holding a bow, green archery field blurred behind, confident warm smile, golden hour light, 3:4",
      tone: "gold",
      icon: "dumbbell",
    },
  },
];

export const leaders: Leader[] = [
  {
    name: "Prof. Dr. H. Mahmud Arifin, M.Ed.",
    role: "Ketua Dewan Pembina",
    bio: "Guru besar pendidikan dengan pengalaman 30 tahun membangun institusi pendidikan berkarakter di Indonesia.",
    image: {
      alt: "Potret ketua dewan pembina",
      prompt:
        "Dignified portrait of a senior Indonesian male professor in his 60s wearing a dark suit and black peci, wise gentle smile, neutral studio background with soft light, formal editorial headshot, 3:4",
      tone: "blue",
      icon: "landmark",
    },
  },
  {
    name: "Dr. Ratna Kusumawardani, M.Pd.",
    role: "Direktur Pendidikan",
    bio: "Doktor manajemen pendidikan, arsitek kurikulum terintegrasi SMK Mutu dan penggerak budaya belajar sepanjang hayat.",
    image: {
      alt: "Potret direktur pendidikan wanita",
      prompt:
        "Confident professional portrait of an Indonesian female education director in her 50s wearing an elegant navy hijab and blazer, modern office bokeh, assured warm expression, 3:4",
      tone: "blue",
      icon: "compass",
    },
  },
  {
    name: "H. Yusuf Ramadhan, Lc., M.A.",
    role: "Kepala Pengasuhan & Keasramaan",
    bio: "Alumnus Madinah yang merancang sistem pengasuhan berbasis keteladanan dan kedekatan personal di seluruh asrama.",
    image: {
      alt: "Potret kepala pengasuhan asrama",
      prompt:
        "Warm portrait of an Indonesian male religious educator in his 40s wearing a neat white shirt and peci, kind fatherly smile, campus courtyard softly blurred, golden light, 3:4",
      tone: "sand",
      icon: "moon",
    },
  },
  {
    name: "Sari Wulandari, M.Pd.",
    role: "Kepala SD",
    bio: "Praktisi pendidikan dasar yang percaya bahwa rasa ingin tahu anak adalah kurikulum paling berharga.",
    image: {
      alt: "Potret kepala sekolah dasar wanita",
      prompt:
        "Cheerful portrait of an Indonesian female elementary principal in her 40s in a pastel hijab, colorful classroom bokeh behind, nurturing smile, bright natural light, 3:4",
      tone: "gold",
      icon: "backpack",
    },
  },
  {
    name: "Drs. Hendra Wijaya, M.Si.",
    role: "Kepala SMP",
    bio: "Pendidik sains berpengalaman 25 tahun yang membina budaya riset dan kompetisi di jenjang menengah pertama.",
    image: {
      alt: "Potret kepala SMP pria",
      prompt:
        "Professional portrait of an Indonesian male middle-school principal in his 50s wearing glasses and a grey batik shirt, school corridor bokeh, composed friendly look, 3:4",
      tone: "sky",
      icon: "book",
    },
  },
  {
    name: "Dr. Amalia Fitri, M.Sc.",
    role: "Kepala SMA",
    bio: "Doktor kimia lulusan Jepang yang memimpin program persiapan universitas dan jalur internasional jenjang SMA.",
    image: {
      alt: "Potret kepala SMA wanita",
      prompt:
        "Sharp professional portrait of an Indonesian female high-school principal in her 40s wearing a maroon hijab and dark blazer, modern library background softly blurred, intelligent warm gaze, 3:4",
      tone: "blue",
      icon: "graduation",
    },
  },
];

export const principal = {
  name: "Dr. Ratna Kusumawardani, M.Pd.",
  role: "Direktur Pendidikan SMK Muhammadiyah 7 Gondanglegi",
  message: [
    "Assalamu'alaikum warahmatullahi wabarakatuh. Selamat datang di keluarga besar SMK Muhammadiyah 7 Gondanglegi.",
    "Kami percaya setiap anak lahir membawa cahayanya sendiri. Tugas pendidikan bukan menyeragamkan, melainkan menumbuhkan — memberi ruang bagi ilmu, iman, dan karakter untuk berkembang bersama. Di kampus hijau ini, anak-anak belajar mencintai ilmu, menghormati sesama, dan berani bermimpi melampaui batas negerinya.",
    "Melalui kurikulum terintegrasi, pengasuhan yang hangat, dan lingkungan berbahasa internasional, kami menyiapkan generasi yang teguh akarnya dan tinggi jangkauannya. Kami mengundang Ayah dan Bunda untuk berkunjung, merasakan langsung denyut kehidupan SMK Mutu, dan menjadikan kampus ini rumah kedua bagi putra-putri tercinta.",
  ],
  image: {
    alt: "Direktur Pendidikan SMK Mutu menyambut siswa di halaman kampus",
    prompt:
      "Elegant environmental portrait of an Indonesian female education director in a navy hijab greeting students on a beautiful green campus walkway, morning golden light, candid warm leadership moment, editorial photography, 3:4",
    tone: "gold" as const,
    icon: "heart" as const,
    label: "Sambutan Direktur",
  },
};

export const testimonials: Testimonial[] = [
  {
    name: "Ibu Anindya Paramita",
    relation: "Orang tua siswa SMP",
    quote:
      "Anak saya yang dulu pemalu kini berani memimpin presentasi dan rapi ibadahnya. Laporan perkembangan dari musyrif setiap pekan membuat kami tenang meski berjauhan.",
    image: {
      alt: "Potret ibu wali murid tersenyum",
      prompt:
        "Natural portrait of an Indonesian mother in her 40s wearing a soft-toned hijab, gentle grateful smile, home interior bokeh, warm daylight, documentary headshot, 1:1",
      tone: "gold",
      icon: "heart",
    },
  },
  {
    name: "Raffi Ananda",
    relation: "Alumni 2023 — Kedokteran UGM",
    quote:
      "Budaya belajar dan mentoring di SMK Mutu membuat saya terbiasa disiplin sejak SMA. Masuk kedokteran terasa berat, tapi fondasinya sudah dibangun di sini.",
    image: {
      alt: "Potret alumni pria muda berjas almamater",
      prompt:
        "Bright portrait of a young Indonesian male university student in a varsity jacket on a campus background, optimistic confident smile, crisp daylight, 1:1",
      tone: "blue",
      icon: "graduation",
    },
  },
  {
    name: "Bapak Surya Dharma",
    relation: "Orang tua siswa SD & SMA",
    quote:
      "Dua anak kami bersekolah di SMK Mutu. Yang paling kami syukuri adalah adabnya — kepada orang tua, guru, bahkan kepada petugas kebersihan sekolah.",
    image: {
      alt: "Potret ayah wali murid",
      prompt:
        "Warm portrait of an Indonesian father in his 40s wearing a batik shirt, proud gentle expression, living room softly blurred, natural window light, 1:1",
      tone: "sky",
      icon: "users",
    },
  },
  {
    name: "Salsabila Zahra",
    relation: "Alumni 2024 — Monash University",
    quote:
      "Program internasional dan pembimbing universitas benar-benar menyiapkan saya: dari IELTS, esai, sampai wawancara beasiswa. Sekarang saya kuliah di Australia dengan beasiswa penuh.",
    image: {
      alt: "Potret alumni wanita di kampus luar negeri",
      prompt:
        "Joyful portrait of a young Indonesian female student in a modest outfit and hijab on a modern australian university campus, autumn trees behind, genuine laugh, 1:1",
      tone: "gold",
      icon: "globe",
    },
  },
  {
    name: "Ibu Melati Hasanah",
    relation: "Orang tua siswa SD",
    quote:
      "Setiap pulang, cerita anak saya selalu tentang eksperimen seru dan gurunya yang sabar. Ia berangkat sekolah dengan gembira — itu segalanya bagi kami.",
    image: {
      alt: "Potret ibu muda wali murid SD",
      prompt:
        "Candid portrait of a young Indonesian mother smiling warmly while holding her child's drawing, bright home setting, soft morning light, 1:1",
      tone: "sand",
      icon: "sun",
    },
  },
];
