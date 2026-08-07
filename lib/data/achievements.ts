import type { Achievement } from "@/types";

/**
 * NOTE (P0A, 26 Jul 2026): previously eight fabricated achievements
 * (invented student names, invented competitions). Replaced with real,
 * publicly reported achievements — see docs/CONTENT_STRATEGY.md §3 for
 * sources. Do not add entries without a source.
 *
 * Three entries added this sprint from the school's own published news
 * archive (read via web.archive.org — the live site is behind a Cloudflare
 * check this project does not attempt to bypass): the M-Turbo robotics
 * team's Thailand and Korea results, and the ME Awards 4th consecutive
 * general-championship win.
 */
export const achievements: Achievement[] = [
  {
    title: "Medali Emas — International Islamic School Robotic Olympiad (IISRO)",
    student: "Tim Robotik SMK Mutu",
    level: "Robotik",
    year: "2013",
    scope: "Internasional",
    icon: "trophy",
  },
  {
    title: "Medali Perak — Special Olympics World Summer Games Berlin (Tenis Meja)",
    student: "Perwakilan siswa SMK Mutu",
    level: "Tenis Meja",
    year: "2023",
    scope: "Internasional",
    icon: "medal",
  },
  {
    title: "Juara Sayembara Logo — LKS SMK Tingkat Nasional",
    student: "Fairuz Zava Al Fathir (DKV)",
    level: "Desain Komunikasi Visual",
    year: "2024",
    scope: "Nasional",
    icon: "palette",
  },
  {
    title: "Juara 4 Kategori — ME Confest (Pionering, PBB, Semaphore, Pensi)",
    student: "Hizbul Wathan \"Naratama\" SMK Mutu",
    level: "Hizbul Wathan",
    year: "2025",
    scope: "Nasional",
    icon: "medal",
  },
  {
    title: "Penghargaan SMK Unggul Utama",
    student: "Penghargaan tingkat institusi",
    level: "Sekolah",
    year: "2024",
    scope: "Nasional",
    icon: "badge-check",
  },
  {
    title: "Borong Medali di Asia Junior Robot Contest (AJR) Thailand",
    student: "Tim Robotik M-Turbo SMK Mutu",
    level: "Robotik",
    year: "2019",
    scope: "Internasional",
    icon: "trophy",
  },
  {
    title: "Harumkan Indonesia di Kompetisi Robotik Korea",
    student: "Tim Robotik M-Turbo SMK Mutu",
    level: "Robotik",
    year: "2020",
    scope: "Internasional",
    icon: "trophy",
  },
  {
    title: "Juara Umum ME Awards — 4 Kali Berturut-turut",
    student: "Penghargaan tingkat institusi",
    level: "Sekolah",
    year: "2022",
    scope: "Nasional",
    icon: "medal",
  },
];
