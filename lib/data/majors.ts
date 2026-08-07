import type { Major } from "@/types";

/**
 * Kompetensi keahlian (jurusan) — 14, locked by docs/IA_FINAL.md §1.3.
 *
 * Source: the school's own official site, archived by the Wayback Machine.
 * Two independent parts of the same site agree on 14:
 *   1. The navigation menu (snapshot 2026-02-02) carries 14 jurusan links.
 *   2. The site's landing template states "Terdapat 14 pilihan konsentrasi
 *      keahlian unggulan" above 14 cards labelled TKR, OTR, TAB, TSM, TITL,
 *      KPR, FAR, MPK, LPB, TKJ, DKV, KUL, PHT, MKT — the source of `code`.
 * The live site is behind a Cloudflare human-verification challenge this
 * project does not attempt to bypass; the archive is the closest primary
 * source reachable.
 *
 * Known contradiction, resolved in favour of the newer source: the prose on
 * /program-keahlian/ (archived 2024-07-20) says "13 kompetensi keahlian".
 * The missing one is Mekatronika, whose page was created 2024-09-03 —
 * after that prose was written. 14 wins; the prose is stale.
 *
 * This list REPLACES an earlier 10-item guess (Akuntansi dan Keuangan
 * Lembaga, Layanan Kesehatan, Multimedia, Otomatisasi dan Tata Kelola
 * Perkantoran, …) built from docs/CONTENT_STRATEGY.md §3, which flagged
 * itself as unconfirmed. Do not re-add those names without a source.
 *
 * Detail per jurusan (kompetensi, alat, sertifikasi, profil kerja) still
 * has no source at all — status stays "pending", rendered as an honest
 * placeholder. Do not fill `detail.value` without a source.
 */
const pendingDetail = {
  summary: "",
  competencies: [],
  tools: [],
  certifications: [],
  careerPaths: [],
  industryPartners: [],
};

function pending(note = "Kompetensi, alat, sertifikasi, dan mitra PKL belum dikonfirmasi sekolah.") {
  return {
    value: pendingDetail,
    verification: {
      status: "pending" as const,
      owner: "Waka Kurikulum",
      note,
    },
  };
}

/** Order follows the school's own "Konsentrasi Keahlian" menu, top to bottom. */
export const majors: Major[] = [
  {
    slug: "teknik-instalasi-tenaga-listrik",
    code: "TITL",
    name: "Teknik Instalasi Tenaga Listrik",
    icon: "lightbulb",
    detail: pending(),
  },
  {
    slug: "teknik-kendaraan-ringan",
    code: "TKR",
    name: "Teknik Kendaraan Ringan",
    icon: "bus",
    detail: pending(),
  },
  {
    slug: "mekatronika",
    code: "MKT",
    name: "Mekatronika",
    icon: "cog",
    detail: pending(),
  },
  {
    slug: "teknik-ototronik",
    code: "OTR",
    name: "Teknik Ototronik",
    icon: "sparkles",
    detail: pending(),
  },
  {
    slug: "farmasi-klinis-dan-komunitas",
    code: "FAR",
    name: "Farmasi Klinis dan Komunitas",
    icon: "flask",
    detail: pending(),
  },
  {
    slug: "manajemen-perkantoran",
    code: "MPK",
    name: "Manajemen Perkantoran",
    icon: "clipboard",
    detail: pending(
      "Kompetensi, alat, sertifikasi, dan mitra PKL belum dikonfirmasi sekolah. Catatan: tabel prestasi resmi sekolah (2023) masih menulis kelas ini sebagai \"OTKP\" (Otomatisasi dan Tata Kelola Perkantoran), dan URL halaman lamanya \"administrasi-perkantoran\" — tiga nama untuk satu jurusan. Nama menu terbaru dipakai; perlu dikonfirmasi sekolah."
    ),
  },
  {
    slug: "perhotelan",
    code: "PHT",
    name: "Perhotelan",
    icon: "bed",
    detail: pending(),
  },
  {
    slug: "teknik-komputer-jaringan-dan-telekomunikasi",
    code: "TKJ",
    name: "Teknik Komputer Jaringan dan Telekomunikasi",
    icon: "wifi",
    detail: pending(),
  },
  {
    slug: "teknik-sepeda-motor",
    code: "TSM",
    name: "Teknik Sepeda Motor",
    icon: "bus",
    detail: pending(),
  },
  {
    slug: "teknik-alat-berat",
    code: "TAB",
    name: "Teknik Alat Berat",
    icon: "building",
    detail: pending(),
  },
  {
    slug: "asisten-keperawatan",
    code: "KPR",
    name: "Asisten Keperawatan",
    icon: "heart-pulse",
    detail: pending(),
  },
  {
    slug: "desain-komunikasi-visual",
    code: "DKV",
    name: "Desain Komunikasi Visual",
    icon: "palette",
    detail: pending(
      "Kompetensi, alat, sertifikasi, dan mitra PKL belum dikonfirmasi sekolah. Catatan: URL halaman lama jurusan ini \"multimedia\" — nama lamanya sebelum berganti ke DKV."
    ),
  },
  {
    slug: "layanan-perbankan",
    code: "LPB",
    name: "Layanan Perbankan",
    icon: "landmark",
    detail: pending(),
  },
  {
    slug: "kuliner",
    code: "KUL",
    name: "Kuliner",
    icon: "utensils",
    detail: pending(),
  },
];
