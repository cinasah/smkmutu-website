import {
  extracurricularTotal,
  founding,
  totalAreaSqm,
} from "@/lib/data/school-record";
import { site } from "@/lib/site";

/**
 * SECTION 3 — STATS BAR. New in this redesign (Home.dc.html).
 *
 * Design shows "30+ Ekstrakurikuler Talent Day" — "Talent Day" (a named
 * Saturday-enrichment ritual) doesn't appear anywhere in
 * `lib/data/school-record.ts`, and the real extracurricular count is 27,
 * not the rounded-up "30+". Swapped for the exact, sourced number.
 */
const accreditationLetter = site.accreditation.match(/Terakreditasi (\w)/)?.[1] ?? "A";

const stats = [
  { value: String(founding.year), label: "Berdiri di Gondanglegi" },
  { value: accreditationLetter, label: "Akreditasi seluruh jurusan" },
  { value: String(extracurricularTotal), label: "Ekstrakurikuler siswa" },
  {
    value: `${totalAreaSqm.toLocaleString("id-ID")} m²`,
    label: "Dua kampus terpadu",
  },
] as const;

// Sengaja TANPA `.reveal`: section ini duduk tepat di bawah lipatan. Animasi
// gulir `view()` memetakan opasitas ke posisi elemen, jadi elemen yang sudah
// separuh terlihat saat halaman dibuka akan berhenti di opasitas separuh
// sampai pengguna menggulir — terlihat seperti bug, bukan animasi. Reveal
// hanya dipasang pada section yang pasti berada jauh di bawah lipatan.
// Sengaja TANPA `.reveal`: section ini duduk tepat di bawah lipatan. Animasi
// gulir `view()` memetakan opasitas ke posisi elemen, jadi elemen yang sudah
// separuh terlihat saat halaman dibuka akan berhenti di opasitas separuh
// sampai pengguna menggulir — terlihat seperti bug, bukan animasi. Reveal
// hanya dipasang pada section yang pasti berada jauh di bawah lipatan.
export function Stats() {
  return (
    <section className="container-hp pt-16 md:pt-24">
      <div className="grid grid-cols-2 gap-6 rounded-[20px] border border-line bg-white p-7 md:grid-cols-4 md:gap-8 md:p-9">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-display text-[clamp(30px,3.3vw,48px)] leading-none font-normal whitespace-nowrap text-navy-800">
              {s.value}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-slate-blue">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
