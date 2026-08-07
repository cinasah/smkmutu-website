/**
 * Industry mentions and graduate-outcome events — migrated this sprint from
 * the school's own published news archive, read via the Wayback Machine
 * (web.archive.org captures of smkmutumalang.sch.id post titles/URLs, 2016–2022;
 * the live site is behind a Cloudflare check this project does not attempt
 * to bypass, so the archive is the closest primary source currently
 * reachable). Every company name below is quoted from a real, dated post
 * title on the school's own domain — none is inferred or invented.
 *
 * Honesty constraint: these are historical mentions, not a confirmed list
 * of *currently active* partnerships. Do not present them as "our current
 * partners" — the section that renders this says so explicitly. If a
 * relationship has ended or changed, this file will be wrong until someone
 * reconfirms with the school; do not silently delete entries to make that
 * problem invisible — update the note instead.
 */
export interface IndustryMention {
  company: string;
  relationship: string;
  year: string;
  detail: string;
}

export const industryMentions: IndustryMention[] = [
  {
    company: "PT United Tractors (UT School)",
    relationship: "Rekrutmen",
    year: "2022",
    detail: "SMK Mutu melaksanakan rekrutmen pekerja di UT School.",
  },
  {
    company: "PT Trakindo Utama",
    relationship: "Rekrutmen",
    year: "2021",
    detail: "PT Trakindo membuka rekrutmen siswa SMK Muhammadiyah 7 Gondanglegi.",
  },
  {
    company: "PT Liftech Jakarta",
    relationship: "Magang (PKL)",
    year: "2021",
    detail: "SMK Mutu memberangkatkan siswa magang di PT Liftech Jakarta.",
  },
  {
    company: "Yamaha",
    relationship: "Kuliah tamu",
    year: "2019",
    detail: "Kuliah tamu teknologi industri menghadirkan praktisi Yamaha.",
  },
  {
    company: "PT Indomarco Prismatama",
    relationship: "Rekrutmen",
    year: "2023 (dilaporkan)",
    detail: "200 pelamar tercatat dalam pemberitaan terkait popularitas SMK Mutu di PT Indomarco Prismatama.",
  },
  {
    company: "PT Jatim Autocomp Indonesia",
    relationship: "Rekrutmen",
    year: "2017",
    detail: "PT Jatim Autocomp Indonesia tertarik merekrut ratusan siswa, saat sekolah berstatus SMK Rujukan Nasional.",
  },
  {
    company: "PT Behaestex",
    relationship: "Rekrutmen alumni",
    year: "2016",
    detail: "SMK Mutu menggandeng PT Behaestex untuk merekrut alumni yang belum bekerja.",
  },
  {
    company: "Samsung",
    relationship: "Fasilitas pembelajaran",
    year: "2020",
    detail: "Samsung Technology Institute Building menjadi pusat pembelajaran jarak jauh (PJJ) sekolah.",
  },
];

export interface GraduateOutcome {
  headline: string;
  year: string;
  detail: string;
}

export const graduateOutcomes: GraduateOutcome[] = [
  {
    headline: "66 siswa-alumni mengikuti psikotes dan interview kerja PT MSM",
    year: "2024 (dilaporkan)",
    detail: "Seleksi kerja untuk siswa dan alumni SMK Mutu Gondanglegi.",
  },
  {
    headline: "Lulusan SMK Mutu bekerja sebagai teknisi di KRI (TNI AL)",
    year: "2020",
    detail: "Kisah alumni: Sulianto, teknisi KRI.",
  },
  {
    headline: "Lulusan SMK Mutu bekerja sebagai teknisi di ULP",
    year: "2020",
    detail: "Kisah alumni: Erwin Setiawan, teknisi ULP.",
  },
  {
    headline: "Lulusan SMK Mutu melanjutkan studi/kerja di Jepang",
    year: "2020",
    detail: "Kisah alumni yang berangkat ke Jepang setelah lulus.",
  },
  {
    headline: "Lulusan SMK Mutu menjadi karyawan terbaik di Malaysia",
    year: "2019",
    detail: "Kisah alumni yang bekerja dan berprestasi di Malaysia.",
  },
];
