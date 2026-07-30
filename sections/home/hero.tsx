import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/media";
import { founding } from "@/lib/data/school-record";
import { majors } from "@/lib/data/majors";

/**
 * SECTION 1 — HERO. Rebuilt against `_design_import/Home.dc.html`.
 *
 * Real departure from the old editorial hero (design.md, now superseded for
 * the homepage — see the note at the top of that file): text sits ON the
 * photo again, under a navy gradient scrim, matching the client's new
 * navy/gold direction.
 *
 * Copy changes from the design file, and why:
 * - Design's eyebrow reads "SPMB 2026/2027 · Gelombang 1 dibuka sampai 30
 *   September" — a specific wave + cutoff date. `lib/data/school-record.ts`
 *   only has a sourced cycle for 2025/2026 (Gelombang II ended 13 Jul
 *   2025), nothing for 2026/2027. Asserting a live "open until" date with no
 *   source behind it is exactly the fabrication CLAUDE.md prohibits, so the
 *   eyebrow uses only what's verified: founding year + location.
 * - Design's h1 "Sekolah kejuruan rujukan nasional di Malang Selatan"
 *   asserts a "national reference school" title. That specific title
 *   ("SMK Rujukan Nasional") appears in the design's OWN embedded fake
 *   achievements list (Home Masthead.dc.html script), not in
 *   `lib/data/achievements.ts` — it was deliberately left out of that file
 *   when fabricated entries were purged (see that file's header note).
 *   Replaced with `site.tagline`, which already carries a verified source.
 * - Lead paragraph keeps the design's structure but only the parts with a
 *   source: major count (dynamic, not hardcoded "14"), accreditation, and
 *   industry classes are all backed by `lib/data/*.ts`.
 */
export function Hero() {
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
            Religius, Unggul, dan Terampil.
          </h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/80 md:text-[19px]">
            {majors.length} konsentrasi keahlian terakreditasi A, kelas
            industri bersama mitra nasional, dan pembiasaan ibadah setiap
            hari.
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
