import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { industryClasses } from "@/lib/data/school-record";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Kelas Industri",
  description:
    "Kelas industri SMK Muhammadiyah 7 Gondanglegi: kerja sama United Tractors, Daihatsu, Yamaha, Samsung, Panasonic, Kelas Ikatan Dinas, dan Excellence Class.",
  path: "/academics/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Kelas Industri"
        title="Kelas yang Dirancang Bersama Industri"
        description={`${industryClasses.length} kelas industri di SMK Mutu, masing-masing terhubung ke konsentrasi keahlian tertentu.`}
        crumbs={[
          { label: "Akademik", href: "/academics" },
          { label: "Kelas Industri", href: "/academics/programs" },
        ]}
      />

      <section className="container-site pt-10">
        <Reveal className="flex items-start gap-3 border border-gold-200 bg-gold-50 p-5 text-sm text-gold-900">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
          <p>
            <strong>Deskripsi kemitraan belum tersedia.</strong> Nama mitra dan
            jurusan yang ditautkan di bawah berasal dari menu resmi sekolah,
            tetapi halaman detail tiap kelas industri di situs sekolah belum
            berisi keterangan apa pun. Bentuk kerja sama, kuota, alur seleksi,
            dan jaminan penempatan kerja belum kami konfirmasi — dan tidak kami
            karang.
          </p>
        </Reveal>
      </section>

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow={`${industryClasses.length} Kelas`}
            title="Mitra Industri dan Jurusan Terkait"
            description="Daftar ini mengikuti struktur menu Kelas Industri di situs resmi sekolah."
          />
          <Stagger className="mx-auto mt-14 max-w-3xl divide-y divide-line border-y border-line">
            {industryClasses.map((industryClass) => (
              <StaggerItem key={industryClass.partner}>
                <article className="grid gap-2 py-6 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                  <h2 className="font-bold text-ink">{industryClass.partner}</h2>
                  {industryClass.majors.length > 0 ? (
                    <ul className="space-y-1 text-sm text-slate-blue">
                      {industryClass.majors.map((major) => (
                        <li key={major}>{major}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-blue italic">
                      Jurusan terkait sedang diverifikasi.
                    </p>
                  )}
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
