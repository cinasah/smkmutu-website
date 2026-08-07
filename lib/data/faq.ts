import type { FaqItem } from "@/types";

/**
 * NOTE (P0A, 26 Jul 2026): removed literal "[CONTOH — mohon konfirmasi]"
 * strings that were rendering to users (and into FAQPage JSON-LD). Answers
 * now state uncertainty in plain language instead. See
 * docs/CONTENT_STRATEGY.md §2.
 */
export const faqs: FaqItem[] = [
  {
    question: "Apa jalur pendidikan yang tersedia di SMK Mutu?",
    answer:
      "SMK Muhammadiyah 7 Gondanglegi adalah sekolah menengah kejuruan (SMK) tiga tahun. Tersedia juga Boarding School bagi siswa yang tinggal di asrama, berjalan sejak 2018.",
    category: "Umum",
  },
  {
    question: "Kurikulum apa yang digunakan?",
    answer:
      "SMK Muhammadiyah 7 Gondanglegi menggunakan Kurikulum Merdeka dengan konsentrasi keahlian pada kelas 10 hingga 12, dipadukan pembinaan keislaman.",
    category: "Umum",
  },
  {
    question: "Apa saja konsentrasi keahlian yang tersedia?",
    answer:
      "Empat belas konsentrasi keahlian di bidang otomotif, alat berat, kelistrikan, mekatronika, teknologi informasi, kesehatan, bisnis-manajemen, dan pariwisata. Daftar lengkapnya ada di halaman Jurusan. Nomenklatur dapat berubah tiap tahun ajaran — hubungi tim SPMB untuk konfirmasi tahun berjalan.",
    category: "Umum",
  },
  {
    question: "Apakah semua siswa tinggal di asrama?",
    answer:
      "Tidak. Boarding School adalah pilihan, bukan kewajiban — program ini dibuka pada 2018 untuk memenuhi permintaan wali murid dari luar Malang Raya. Ketentuan lengkapnya sedang kami konfirmasi ke pihak sekolah.",
    category: "Asrama",
  },
  {
    question: "Bagaimana pengawasan dan komunikasi anak dengan orang tua di asrama?",
    answer:
      "Rincian jadwal komunikasi dan kunjungan asrama sedang kami konfirmasi ke pihak sekolah. Silakan tanyakan langsung ke tim SPMB.",
    category: "Asrama",
  },
  {
    question: "Kapan pendaftaran siswa baru dibuka?",
    answer:
      "Jadwal dan gelombang SPMB diumumkan tiap tahun ajaran. Silakan hubungi panitia SPMB untuk jadwal terbaru.",
    category: "Pendaftaran",
  },
  {
    question: "Apa saja tahapan seleksi masuk?",
    answer:
      "Rincian tahapan seleksi resmi sedang kami konfirmasi ke panitia SPMB. Silakan hubungi tim SPMB untuk informasi terbaru.",
    category: "Pendaftaran",
  },
  {
    question: "Apakah tersedia beasiswa?",
    answer:
      "Program beasiswa sekolah belum kami konfirmasi. Situs resmi sekolah belum pernah menerbitkan daftar beasiswa, jadi kami tidak menampilkan nama program atau besaran potongan biaya apa pun. Silakan tanyakan langsung ke panitia SPMB.",
    category: "Biaya",
  },
  {
    question: "Berapa kisaran biaya pendidikan?",
    answer:
      "Rincian biaya berbeda tiap jalur dan diperbarui setiap tahun ajaran. Silakan hubungi tim SPMB kami melalui WhatsApp untuk simulasi biaya lengkap.",
    category: "Biaya",
  },
  {
    question: "Bagaimana dengan layanan kesehatan siswa?",
    answer:
      "Rincian fasilitas dan layanan kesehatan siswa sedang kami konfirmasi ke pihak sekolah.",
    category: "Umum",
  },
  {
    question: "Apakah sekolah menerima siswa pindahan?",
    answer:
      "Kebijakan siswa pindahan sedang kami konfirmasi ke pihak sekolah. Silakan konsultasikan dengan tim SPMB terlebih dahulu.",
    category: "Pendaftaran",
  },
];
