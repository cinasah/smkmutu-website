import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/media";
import { founding } from "@/lib/data/school-record";
import { majors } from "@/lib/data/majors";
import { heroFacts } from "@/lib/data/home";

/**
 * SECTION 1 — HERO. Rebuilt against `_design_import/Home.dc.html`.
 *
 * Real departure from the old editorial hero (design.md, now superseded for
 * the homepage — see the note at the top of that file): text sits ON the
 * photo again, under a navy gradient scrim, matching the client's new
 * navy/gold direction.
 *
 * Copy decisions, corrected 30 Jul 2026 after a client review caught two
 * mistakes in the previous pass (one real, one not):
 *
 * - Eyebrow — CORRECT, kept as-is. Design reads "SPMB 2026/2027 · Gelombang
 *   1 dibuka sampai 30 September", a specific wave + cutoff date.
 *   `lib/data/school-record.ts` only sources a 2025/2026 cycle (Gelombang II
 *   ended 13 Jul 2025), nothing for 2026/2027 — no wave number, no deadline.
 *   Asserting a live "open until" date with nothing behind it is exactly the
 *   fabrication CLAUDE.md prohibits, so this stays evergreen: founding year
 *   + location, both sourced.
 * - H1 — WAS WRONG, fixed here. The previous pass rejected the design's h1
 *   ("Sekolah kejuruan rujukan nasional di Malang Selatan") as unsourced and
 *   swapped in `site.tagline` instead. That was a mistake: `lib/data/home.ts`
 *   already carries this exact designation —
 *   `heroFacts.find(f => f.title === "SMK Rujukan Nasional")`, sourced
 *   "Status resmi Kemendikbud" — and `lib/data/industry.ts` corroborates it
 *   independently (a 2017 recruitment post notes the school held
 *   "status SMK Rujukan Nasional" at the time). The h1 below is wired to
 *   that fact: if it's ever removed from `heroFacts` (e.g. a future content
 *   audit decides it's stale), the h1 automatically falls back to the
 *   generic tagline instead of silently keeping an orphaned claim.
 * - Subhead — partially wrong, fixed here. "14 konsentrasi keahlian
 *   terakreditasi A" and "kelas industri bersama mitra nasional" check out
 *   (`majors.length`, `school-record.ts` accreditation + industryClasses).
 *   "pembinaan akhlak yang berjalan setiap hari" does not: no file sources a
 *   daily frequency for religious coaching — `lib/data/schedule.ts` was
 *   deliberately emptied for exactly this reason (no source for a daily
 *   boarding schedule). Reworded to the general, sourced claim (vision/
 *   mission/objectives all name akhlak formation) without the invented
 *   "every day" cadence.
 */
export function Hero() {
  const nationalReferenceFact = heroFacts.find(
    (f) => f.title === "SMK Rujukan Nasional"
  );

  return (
    <section className="relative flex min-h-[min(86vh,780px)] items-end overflow-hidden pt-20 md:pt-21">
      <Image
        src={photos.campusAerial.src}
        alt={photos.campusAerial.alt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(16,26,69,.94)_0%,rgba(16,26,69,.82)_42%,rgba(16,26,69,.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(16,26,69,.55)_0%,rgba(16,26,69,0)_45%)]" />

      <div className="container-hp relative w-full py-16 md:py-24">
        <div className="max-w-xl text-white">
          <div className="eyebrow-hp flex items-center gap-2.5 text-champagne">
            <span className="size-1.5 shrink-0 rounded-full bg-champagne" aria-hidden="true" />
            Gondanglegi · Kabupaten Malang · Sejak {founding.year}
          </div>
          <h1 className="font-display mt-6 text-[34px] leading-[1.08] font-medium tracking-[-0.01em] sm:text-[46px] md:text-[56px]">
            {nationalReferenceFact
              ? "Sekolah kejuruan rujukan nasional di Malang Selatan"
              : "Religius, Unggul, dan Terampil."}
          </h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/80 md:text-[19px]">
            {majors.length} konsentrasi keahlian terakreditasi A, kelas
            industri bersama mitra nasional, dan pembinaan akhlak berbasis
            nilai-nilai keislaman.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/admissions"
              className="rounded-full bg-white px-7 py-4 text-[15px] font-extrabold text-navy-900 transition-colors duration-150 hover:bg-champagne"
            >
              Daftar SPMB
            </Link>
            <Link
              href="/jurusan"
              className="rounded-full border-[1.5px] border-white/40 px-7 py-4 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-white/14"
            >
              Jelajahi {majors.length} jurusan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
