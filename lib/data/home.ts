import type { ImageSpec } from "@/types";

export const heroImage: ImageSpec = {
  alt: "Suasana kampus SMK Muhammadiyah 7 Gondanglegi",
  prompt:
    "Cinematic wide photograph of a modern Islamic vocational high school (SMK) campus in Gondanglegi, Malang, at golden hour morning, students in grey-and-navy vocational uniforms walking along tidy paths, workshop and classroom buildings with green trees, soft morning light, ultra-realistic, 16:9",
  tone: "blue",
  icon: "school",
  label: "Kampus SMK Mutu",
};

/**
 * NOTE (P0A, 26 Jul 2026): previously "Kurikulum Internasional — Cambridge
 * Framework" and "40+ Prestasi / Tahun" were unverified and removed. Only
 * verified facts (see docs/BRAND_GUIDE.md §1) appear here.
 * Renamed from `heroFloatingCards` (Sprint 1) — no longer rendered as
 * floating glass cards over an image; now a static fact row, visible on
 * every breakpoint. Same data, honest presentation.
 */
export const heroFacts = [
  {
    icon: "badge-check",
    title: "Akreditasi A",
    subtitle: "BAN-S/M Nasional",
  },
  {
    icon: "school",
    title: "Berdiri Sejak 1994",
    subtitle: "SK Mendiknas RI No. 23428/MPK/74",
  },
  {
    // Content sweep: menggantikan "Kompetensi Keahlian Bersertifikat / Siap
    // kerja setelah lulus" — janji hasil tanpa sumber. Diganti angka nyata
    // dari menu resmi sekolah dan dua kampus yang memang ada.
    icon: "graduation",
    title: "14 Konsentrasi Keahlian",
    subtitle: "Dari Teknik Alat Berat sampai Kuliner",
  },
  {
    icon: "medal",
    title: "SMK Rujukan Nasional",
    subtitle: "Status resmi Kemendikbud",
  },
] as const;

