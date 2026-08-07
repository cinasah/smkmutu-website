import {
  boarding,
  extracurricularTotal,
  industryClasses,
} from "@/lib/data/school-record";
import { site } from "@/lib/site";

/**
 * SECTION 6 — KENAPA SMK MUTU. New in this redesign (Home.dc.html): four
 * cards, one filled navy + three outlined.
 *
 * Design's four cards are Kelas Industri / Kelas Entrepreneur / Boarding &
 * Tahfidz / Talent Day. "Kelas Entrepreneur" (a specific 1+4+1-semester
 * rotation) and "Talent Day" (a named Saturday ritual) appear nowhere in
 * `lib/data/school-record.ts` — no source backs either claim, so neither is
 * reproduced here (see CLAUDE.md on not rendering unsourced claims as
 * fact). Replaced with two cards that ARE sourced: Ekstrakurikuler (real,
 * dynamic count) and Akreditasi & Uji Kompetensi (site.accreditation).
 */
const cards = [
  {
    n: "01",
    title: "Kelas Industri",
    body: `Kurikulum nasional plus kelas kerja sama dengan ${industryClasses.length} mitra industri, dari rekrutmen siswa sampai uji kompetensi.`,
    dark: true,
  },
  {
    n: "02",
    title: "Boarding & Tahfidz",
    body: `${boarding.caretakers} Berjalan sejak ${boarding.since}.`,
    dark: false,
  },
  {
    n: "03",
    title: "Ekstrakurikuler",
    body: `${extracurricularTotal} kegiatan pilihan: bela diri, olahraga, keislaman, seni, dan teknologi.`,
    dark: false,
  },
  {
    n: "04",
    title: "Akreditasi & Sertifikasi",
    body: `${site.accreditation}. Uji kompetensi kelas industri berjalan bersama mitra dan lembaga sertifikasi.`,
    dark: false,
  },
] as const;

export function WhyMutu() {
  return (
    <section className="pad-normal">
      <div className="reveal container-hp">
        <p className="eyebrow-hp text-gold-600">Kenapa SMK Mutu</p>
        <h2 className="font-sans mt-3.5 max-w-2xl text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-primary-800 md:text-[36px]">
          Empat hal yang membentuk cara kami mendidik
        </h2>

        <div className="mt-9 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c.n}
              className={
                c.dark
                  ? "flex min-h-58 flex-col justify-between rounded-2xl bg-primary-800 p-7 text-white"
                  : "flex min-h-58 flex-col justify-between rounded-2xl border border-line bg-white p-7"
              }
            >
              <div
                className={
                  c.dark
                    ? "text-[13px] font-bold tracking-[0.2em] text-gold-300"
                    : "text-[13px] font-bold tracking-[0.2em] text-gold-600"
                }
              >
                {c.n}
              </div>
              <div>
                <div className="text-[19px] font-extrabold">{c.title}</div>
                <p
                  className={
                    c.dark
                      ? "mt-2 text-[14.5px] leading-relaxed text-white/80"
                      : "mt-2 text-[14.5px] leading-relaxed text-slate-blue"
                  }
                >
                  {c.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
