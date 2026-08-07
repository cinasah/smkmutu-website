import Link from "next/link";
import { majors } from "@/lib/data/majors";

/**
 * SECTION 2 — QUICK LINKS. New in this redesign (Home.dc.html): three cards
 * overlapping the hero's bottom edge, each pointing at the question a
 * first-time visitor is most likely to have.
 *
 * Design's card 3 says "BKK & penempatan kerja" — our real IA has no /bkk
 * page yet (see lib/data/navigation.ts's own note on this: pages the old
 * school site never had aren't linked to avoid dead ends). Retitled to
 * point at /achievements, which is where graduate placement stories
 * (`lib/data/industry.ts` → `graduateOutcomes`) actually live on this site.
 */
const links = [
  {
    eyebrow: "Calon Siswa",
    title: "Alur & jalur SPMB",
    desc: "Informasi gelombang, syarat, dan alur pendaftaran.",
    href: "/admissions",
  },
  {
    eyebrow: "Akademik",
    title: null, // filled dynamically below with major count
    desc: "Otomotif, kelistrikan, informatika, kesehatan, bisnis, kuliner.",
    href: "/jurusan",
  },
  {
    eyebrow: "Lulusan",
    title: "Prestasi & penempatan kerja",
    desc: "Kisah penempatan kerja dan capaian siswa yang bersumber.",
    href: "/achievements",
  },
] as const;

export function QuickLinks() {
  return (
    <section className="container-hp relative z-10 -mt-14 md:-mt-16">
      <div className="grid gap-4 sm:grid-cols-3">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="block rounded-2xl border border-line bg-white p-6 shadow-[0_14px_30px_-16px_rgba(16,26,69,0.2)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary-900/30"
          >
            <div className="eyebrow-hp text-[11.5px] text-gold-600">{l.eyebrow}</div>
            <div className="mt-2 text-[19px] font-extrabold text-primary-800">
              {l.title ?? `${majors.length} konsentrasi keahlian`}
            </div>
            <div className="mt-1.5 text-[14.5px] leading-relaxed text-slate-blue">
              {l.desc}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
