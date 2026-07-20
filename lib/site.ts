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
  phone: "(0341) 879751",
  // TODO: konfirmasi nomor WhatsApp & email resmi sekolah sebelum publikasi.
  whatsapp: "0813-3471-4894",
  email: "info@smkmutumalang.sch.id",
  admissionEmail: "ppdb@smkmutumalang.sch.id",
  hours: "Senin – Sabtu, 07.00 – 15.30 WIB",
  social: {
    instagram: "https://instagram.com/smkmutumalang",
    youtube: "https://youtube.com/@smkmutumalang",
    facebook: "https://facebook.com/smkmutumalang",
    tiktok: "https://tiktok.com/@smkmutumalang",
  },
  founded: 1994,
  accreditation: "Terakreditasi A — BAN-S/M",
} as const;
