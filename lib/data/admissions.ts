import type { AdmissionStep } from "@/types";

/** Generic SPMB flow — standard process description, not year-specific. */
export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: "Pendaftaran",
    description:
      "Isi formulir pendaftaran dan lengkapi dokumen yang diminta panitia SPMB.",
    icon: "clipboard",
  },
  {
    step: 2,
    title: "Asesmen & Wawancara",
    description:
      "Mengikuti asesmen dan wawancara sesuai ketentuan panitia SPMB tahun berjalan.",
    icon: "pen",
  },
  {
    step: 3,
    title: "Wawancara Orang Tua",
    description:
      "Dialog kesiapan dan komitmen bersama tim sekolah untuk memastikan kesamaan harapan.",
    icon: "users",
  },
  {
    step: 4,
    title: "Pengumuman & Daftar Ulang",
    description:
      "Hasil seleksi diumumkan panitia SPMB. Siswa diterima melakukan daftar ulang sesuai jadwal.",
    icon: "badge-check",
  },
];
