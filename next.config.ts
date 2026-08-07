import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /academics/smk implied "SMK" was a level alongside "Boarding School",
      // as if they were two different schools. Renamed to /academics/reguler
      // — both are tracks (jalur) within the one SMK. See docs/UI_AUDIT.md.
      {
        source: "/academics/smk",
        destination: "/academics/reguler",
        permanent: true,
      },
      // Jurusan names corrected against the school's official site (see
      // lib/data/majors.ts) — same major, official name.
      {
        source: "/jurusan/perbankan-dan-keuangan-mikro",
        destination: "/jurusan/layanan-perbankan",
        permanent: true,
      },
      {
        source: "/jurusan/manajemen-perkantoran-dan-layanan-bisnis",
        destination: "/jurusan/manajemen-perkantoran",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
