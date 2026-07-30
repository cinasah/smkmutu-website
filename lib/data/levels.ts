import type { LevelInfo } from "@/types";
import { boarding } from "@/lib/data/school-record";

/**
 * Content sweep — dua perubahan.
 *
 * 1. "Jalur Reguler" DIHAPUS. Situs resmi sekolah tidak punya halaman, menu,
 *    maupun istilah "jalur reguler"; itu bingkai buatan yang lahir dari
 *    template sekolah berasrama, di mana asrama jadi identitas utama dan
 *    sisanya jadi "reguler". SMK Mutu adalah SMK; Boarding School satu
 *    program di dalamnya, bukan sumbu yang membelah seluruh sekolah.
 *    Deskripsinya juga sudah usang — masih menulis "daftar resmi sedang
 *    kami konfirmasi" padahal 14 jurusan sudah terkonfirmasi di majors.ts.
 *
 * 2. Boarding School DITULIS ULANG dari school-record.ts. Versi lama memuat
 *    klaim tanpa sumber: "pendampingan musyrif/musyrifah selama 24 jam",
 *    "kajian kitab", "unit usaha", "Bahasa Arab dan Inggris dibiasakan dalam
 *    keseharian". Sumber sekolah menyebut kecakapan dua bahasa sebagai
 *    TUJUAN yang ingin dicapai, bukan praktik yang sudah berjalan — beda
 *    yang tidak boleh dikaburkan.
 */
export const levels: LevelInfo[] = [
  {
    slug: "boarding",
    short: "Boarding",
    name: "Boarding School",
    ages: boarding.intake,
    tagline: "Mencetak Kader Muslim yang Sebenar-benarnya",
    description: `${boarding.reason} Berjalan sejak ${boarding.since}, menempati lahan ${boarding.areaSqm.toLocaleString("id-ID")} m², ${boarding.distanceFromCampus}. ${boarding.caretakers}`,
    highlights: boarding.mission.map((item, index) => ({
      title: ["Aqidah, Ibadah, Akhlaq", "Life Skill", "Pendidikan Seimbang"][index] ?? "Misi",
      description: item,
      icon: (["moon", "lightbulb", "compass"] as const)[index] ?? "compass",
    })),
    curriculum: [...boarding.objectives],
    image: {
      alt: "Kegiatan siswa di asrama SMK Mutu Boarding School",
      prompt: "",
      tone: "gold",
      icon: "backpack",
      label: "Boarding School",
    },
  },
];

export function getLevel(slug: string): LevelInfo | undefined {
  return levels.find((l) => l.slug === slug);
}
