import type { TimelineItem } from "@/types";

/**
 * NOTE (P0A, 26 Jul 2026): replaced a seven-entry fabricated timeline
 * (which contradicted the verified 1994 founding date) with three verified
 * milestones. See docs/CONTENT_STRATEGY.md §3.
 */
export const historyTimeline: TimelineItem[] = [
  {
    year: "1994",
    title: "Pendirian Sekolah",
    description:
      "SMK Muhammadiyah 7 Gondanglegi didirikan atas prakarsa Pimpinan Cabang Muhammadiyah Gondanglegi, disahkan SK Mendiknas RI No. 23428/MPK/74 tanggal 24 Juli 1994.",
  },
  {
    year: "2018",
    title: "Boarding School Dibuka",
    description:
      "Program Boarding School dibuka untuk menjawab kebutuhan siswa yang ingin tinggal di asrama selama masa studi.",
  },
  {
    year: "2024",
    title: "Penghargaan SMK Unggul Utama",
    description:
      "Sekolah menerima penghargaan SMK Unggul Utama dari Muhammadiyah, capaian tertinggi setelah Unggul Madya dan Unggul Pratama.",
  },
];
