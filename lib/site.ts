/**
 * Single source of truth for the school's identity.
 * Change values here to rebrand the entire website.
 */
export const site = {
  name: "SMK Muhammadiyah 7 Gondanglegi",
  shortName: "SMK Mutu",
  initials: "M",
  tagline: "Religius, Unggul, dan Terampil",
  description:
    "SMK Muhammadiyah 7 Gondanglegi (SMK Mutu) adalah sekolah menengah kejuruan Islami di Gondanglegi, Kabupaten Malang, yang memadukan pendidikan karakter, kompetensi keahlian bersertifikat, dan jiwa wirausaha untuk mencetak lulusan yang religius, unggul, dan siap kerja.",
  // Data terverifikasi dari sumber resmi Kemendikdasmen (NPSN 20517758).
  url: "https://www.smkmutumalang.sch.id",
  npsn: "20517758",
  locale: "id_ID",
  address: {
    street: "Jl. KH. Ahmad Dahlan No. 20, Putat Kidul",
    city: "Gondanglegi, Kabupaten Malang",
    province: "Jawa Timur",
    postal: "65174",
  },
  // Content sweep — dikoreksi terhadap situs resmi sekolah (arsip 2026-02-02):
  // telepon sebelumnya tertulis (0341) 879751; footer situs sekolah dan
  // halaman PPDB-nya sama-sama menulis (0341) 879370.
  phone: "(0341) 879370",
  // Cocok dengan nomor panitia pendaftaran Kampus II di halaman PPDB resmi.
  whatsapp: "0813-3471-4894",
  email: "info@smkmutumalang.sch.id",
  // Content sweep — dikoreksi terhadap tautan sosial di footer situs resmi.
  // Tiga dari empat handle sebelumnya salah: youtube dan tiktok ditulis
  // @smkmutumalang (asli: @smkmutuofficial), facebook ditulis smkmutumalang
  // (asli: smkmuh7gdl). Akun yang salah di JSON-LD `sameAs` mengarahkan
  // Google ke profil pihak lain.
  social: {
    instagram: "https://www.instagram.com/smkmutumalang",
    youtube: "https://www.youtube.com/@smkmutuofficial",
    facebook: "https://www.facebook.com/smkmuh7gdl",
    tiktok: "https://www.tiktok.com/@smkmutuofficial",
  },
  founded: 1994,
  accreditation: "Terakreditasi A — BAN-S/M",
} as const;
