import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { levels } from "@/lib/data/levels";
import { majors } from "@/lib/data/majors";
import { mission, objectives } from "@/lib/data/school-record";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Kurikulum & Akademik",
  description:
    "Desain pendidikan SMK Muhammadiyah 7 Gondanglegi menurut lima misi dan delapan tujuan resminya sendiri.",
  path: "/academics",
});

/**
 * Content sweep. Halaman ini sebelumnya membangun narasi "Empat Untaian
 * Kurikulum" — Kurikulum Merdeka, Kompetensi Keahlian, Tahfizh & Diniyah,
 * Karakter & Kewirausahaan — beserta kalimat pembuka "Kami tidak menumpuk
 * kurikulum, kami merajutnya". Empat untaian itu tidak pernah dirumuskan
 * sekolah; itu kerangka karangan, dan "kajian adab dan fikih keseharian"
 * di dalamnya tidak punya sumber sama sekali.
 *
 * Sekarang halaman memakai rumusan sekolah sendiri: lima Misi dan delapan
 * Tujuan resmi, verbatim dari school-record.ts. Kalau sekolah sudah
 * menuliskan desain pendidikannya, tidak ada alasan mengarang versi lain.
 */

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Akademik"
        title="Lima Misi, Delapan Tujuan"
        description="Desain pendidikan SMK Mutu tidak kami rumuskan ulang — di bawah adalah misi dan tujuan resmi sekolah, apa adanya."
        crumbs={[{ label: "Akademik", href: "/academics" }]}
      />

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Misi"
            title={`${mission.length} Misi Sekolah`}
            description="Kutipan resmi dari halaman Visi, Misi & Tujuan situs sekolah."
          />
          <Stagger className="mx-auto mt-14 max-w-3xl space-y-3.5">
            {mission.map((item, index) => (
              <StaggerItem key={item}>
                <div className="flex gap-4 bg-mist p-5 text-sm font-medium text-ink">
                  <span className="grid size-7 shrink-0 place-items-center bg-primary-900 text-xs font-semibold text-gold-300">
                    {index + 1}
                  </span>
                  {item}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Tujuan"
            title={`${objectives.length} Tujuan Pendidikan`}
          />
          <Stagger className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {objectives.map((item) => (
              <StaggerItem key={item}>
                <p className="py-3 text-sm font-medium text-ink">
                  {item}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Penerapan"
            title="Di Mana Misi Itu Dijalankan"
          />
          <Stagger className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
            <StaggerItem>
              <article className="h-full rounded-2xl border border-line bg-white p-7">
                <h3 className="font-bold text-ink">Konsentrasi Keahlian</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
                  {majors.length} jurusan kejuruan, dari Teknik Alat Berat sampai
                  Kuliner. Semuanya terakreditasi A.
                </p>
                <Button href="/jurusan" variant="outline" className="mt-6">
                  Lihat Jurusan
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </article>
            </StaggerItem>
            {levels.map((level) => (
              <StaggerItem key={level.slug}>
                <article className="h-full rounded-2xl border border-line bg-white p-7">
                  <h3 className="font-bold text-ink">{level.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
                    {level.tagline}
                  </p>
                  <Button
                    href={`/academics/${level.slug}`}
                    variant="outline"
                    className="mt-6"
                  >
                    Detail {level.short}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-10 text-center">
            <p className="text-sm text-slate-blue">
              Kelas yang dirancang bersama industri?{" "}
              <Link
                href="/academics/programs"
                className="font-bold text-primary-900 underline-offset-4 hover:underline"
              >
                Lihat Kelas Industri →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
