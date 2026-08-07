import type { Program } from "@/types";
import { industryClasses } from "@/lib/data/school-record";

/**
 * DIGANTI (content sweep). File ini sebelumnya berisi enam "program
 * unggulan" bergaya template sekolah — Tahfizh & Karakter Qur'ani, STEM &
 * Riset Muda, Program Bahasa, Kepemimpinan & Kewirausahaan, Seni & Budaya,
 * Olahraga Prestasi — beserta paragraf deskripsi dan bullet pencapaian yang
 * seluruhnya karangan. Situs lama SMK Mutu tidak punya kategori "program
 * unggulan" sama sekali.
 *
 * Yang benar-benar ada di menu "Program" situs lama: Konsentrasi Keahlian
 * (lihat majors.ts), Kelas Industri, dan Ekstrakurikuler. Halaman
 * /academics/programs sekarang menampilkan Kelas Industri — satu-satunya
 * dari ketiganya yang belum punya halaman sendiri.
 *
 * Deskripsi tiap kelas industri sengaja KOSONG: halaman detail tiap kelas di
 * situs lama (/kelas-ut/, /kelas-daihatsu/, /kelas-yamaha/, /kelas-samsung/,
 * /kelas-panasonic/, /excellence-class/, /pt-hpi/) semuanya masih berisi
 * teks "Lorem ipsum" — tidak ada satu kalimat asli yang bisa dimigrasi.
 * Yang diketahui pasti hanya nama mitra dan jurusan yang ditautkan padanya.
 * Jangan mengarang deskripsi kemitraan.
 */
export const programs: Program[] = industryClasses.map((industryClass) => ({
  title: industryClass.partner,
  description: "",
  icon: "handshake" as const,
  points: industryClass.majors,
  image: {
    alt: `Kelas industri kerja sama ${industryClass.partner}`,
    prompt: "",
    tone: "blue" as const,
    icon: "handshake" as const,
    label: industryClass.partner,
  },
}));
