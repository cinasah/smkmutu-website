import Image from "next/image";
import Link from "next/link";
import { majors } from "@/lib/data/majors";
import { facilityInventory, majorTimeline } from "@/lib/data/school-record";
import { photos } from "@/lib/media";

/**
 * SECTION 4 — TENTANG SEKOLAH. Rebuilt against Home.dc.html's "About" split
 * (photo + floating fact card on the left, copy on the right).
 *
 * The opening line ("dua kompetensi keahlian pada 1994… kini {n} konsentrasi
 * keahlian di dua kampus") checks out against `majorTimeline[0]`, which
 * lists exactly two majors opened in 1994 — so the design's own sentence
 * survives the cross-check unchanged, just with the major count made
 * dynamic instead of a hardcoded "14".
 *
 * Photo: design uses a tall (1000×1200) portrait crop. Every real campus
 * photo in `lib/media.ts` is landscape (documented repeatedly elsewhere in
 * this codebase — e.g. outcomes.tsx's TODO about alumni photos all being
 * landscape). Forcing a tall crop here would cut into the building the same
 * way a forced 4:5 crop would cut off a person's head, so this section uses
 * a 4:3 frame instead of fighting the source photo.
 */
export function About() {
  const firstYear = majorTimeline[0];

  return (
    <section className="pad-tight">
      <div className="reveal container-hp grid gap-12 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-16">
        <div className="relative">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-r-[20px]">
            <Image
              src={photos.titanium.src}
              alt={photos.titanium.alt}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-3 -bottom-6 w-[min(230px,68%)] rounded-2xl border border-line bg-white p-5 shadow-[0_20px_44px_-20px_rgba(16,26,69,0.3)]">
            <div className="eyebrow-hp text-[13px] text-gold-600">The Titanium</div>
            <div className="mt-1.5 text-[15px] leading-snug font-semibold text-slate-blue">
              Gedung {facilityInventory.campusII.building.match(/\((.+)\)/)?.[1]} di
              Kampus II untuk layanan siswa &amp; IT center.
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow-hp text-gold-600">Tentang Sekolah</p>
          <h2 className="font-sans mt-3.5 text-[28px] leading-[1.15] font-medium tracking-[-0.01em] text-primary-800 md:text-[40px]">
            Belajar di sekolah yang sudah terbiasa dengan standar industri
          </h2>
          <p className="mt-5 max-w-[30em] text-[16px] leading-[1.7] text-slate-blue md:text-[17px]">
            Berawal dari {firstYear.opened.length} kompetensi keahlian pada{" "}
            {firstYear.year}, SMK Muhammadiyah 7 Gondanglegi kini mengelola{" "}
            {majors.length} konsentrasi keahlian di dua kampus. Kurikulum
            disusun bersama mitra industri, sehingga siswa mengenal alat,
            prosedur, dan budaya kerja nyata sejak kelas X.
          </p>
          <ul className="mt-6 grid gap-3">
            {[
              `Ruang praktik per jurusan di ${facilityInventory.campusI.building}.`,
              "Pembiasaan ibadah dan penguatan Al-Qur'an melalui program boarding.",
              "Uji kompetensi kelas industri bersama mitra dan lembaga sertifikasi.",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-900" />
                <span className="text-[15.5px] leading-relaxed text-slate-blue">
                  {line}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-7 inline-block rounded-full bg-primary-800 px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-primary-900"
          >
            Profil lengkap sekolah
          </Link>
        </div>
      </div>
    </section>
  );
}
