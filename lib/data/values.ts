import type { ValueItem } from "@/types";

/**
 * DISELARASKAN (content sweep). Versi lama berisi lima nilai generik
 * ("Integritas", "Keunggulan", "Kolaborasi") dengan kalimat motivasi yang
 * bisa ditempel ke sekolah mana pun — persis pola yang harus hilang.
 *
 * Penggantinya bukan karangan baru: empat kata pertama Visi resmi sekolah —
 * Islami, Unggul, Profesional, Entrepreneur — dijelaskan memakai kalimat
 * Misi dan Tujuan resminya sendiri. Sumber: school-record.ts (Visi, Misi,
 * Tujuan; arsip /visi-misi/).
 *
 * Kata kelima Visi, "Bertaraf Internasional", sengaja tidak dijadikan nilai
 * tersendiri: kata itu terikat pada Misi ke-5 tentang Sistem Manajemen Mutu
 * ISO, bukan klaim status sekolah internasional. Menampilkannya sebagai
 * nilai akan menghidupkan lagi identitas international school yang justru
 * sedang dibersihkan dari proyek ini.
 */
export const values: ValueItem[] = [
  {
    title: "Islami",
    description:
      "Pendidikan dilaksanakan berdasarkan Iman, Islam, dan Ihsan — diukur dari lulusan yang berakhlak mulia.",
    icon: "moon",
  },
  {
    title: "Unggul",
    description:
      "Menyelenggarakan pendidikan unggul di bidang Iptek berbasis ICT, dengan proses belajar mengajar yang juga berbasis ICT.",
    icon: "star",
  },
  {
    title: "Profesional",
    description:
      "Mencetak lulusan yang kompeten di bidangnya: profesional, disiplin, dan beretos kerja tinggi.",
    icon: "badge-check",
  },
  {
    title: "Entrepreneur",
    description:
      "Membekali lulusan berwawasan entrepreneur — berjiwa pencipta peluang, bukan sekadar pencari kerja.",
    icon: "lightbulb",
  },
];
