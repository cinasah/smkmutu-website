import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { dailySchedule } from "@/lib/data/schedule";
import { extracurriculars } from "@/lib/data/school-record";
import { createMetadata } from "@/lib/seo";

/**
 * Content sweep — tiga hal dihapus dari halaman ini.
 *
 * 1. "Sistem House — Empat Keluarga, Satu SMK Mutu" dengan house Surya,
 *    Chandra, Bayu, Tirta beserta sifat masing-masing. Sistem house adalah
 *    ciri sekolah asrama bergaya Inggris; SMK Mutu tidak pernah menyebutnya.
 *    Seluruhnya karangan.
 * 2. Dua belas nama klub karangan (Robotik & Coding, Renang, Pecinta Alam,
 *    Debat Bahasa Inggris, Orkestra, …) dan klaim "20+ Klub". Diganti 27
 *    ekstrakurikuler asli dari menu resmi sekolah, dikelompokkan apa adanya.
 * 3. Jadwal harian asrama karangan — sekarang menampilkan status terbuka.
 */

const totalExtracurriculars = extracurriculars.reduce(
  (sum, group) => sum + group.items.length,
  0
);

export const metadata: Metadata = createMetadata({
  title: "Kehidupan Siswa",
  description: `Kegiatan siswa SMK Muhammadiyah 7 Gondanglegi: ${totalExtracurriculars} ekstrakurikuler mulai bela diri, olahraga, keislaman, seni, hingga robotik.`,
  path: "/student-life",
});

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Kehidupan Siswa"
        title="Yang Terjadi di Luar Jam Praktik"
        description={`${totalExtracurriculars} ekstrakurikuler yang berjalan di SMK Mutu, dari tapak suci sampai robotik.`}
        crumbs={[{ label: "Kehidupan Siswa", href: "/student-life" }]}
      />

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ekstrakurikuler"
            title={`${totalExtracurriculars} Kegiatan, ${extracurriculars.length} Rumpun`}
            description="Daftar ini mengikuti menu Ekstrakurikuler di situs resmi sekolah."
          />
          <div className="mt-14 space-y-12">
            {extracurriculars.map((group) => (
              <Reveal key={group.group}>
                <h2 className="text-xs font-semibold tracking-widest text-bronze uppercase">
                  {group.group}
                </h2>
                <Stagger className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <StaggerItem key={item}>
                      <p className="py-2.5 text-sm font-medium text-ink">
                        {item}
                      </p>
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ritme Harian"
            title="Keseharian Siswa Asrama"
          />
          {dailySchedule.length > 0 ? (
            <Stagger className="mx-auto mt-14 max-w-2xl divide-y divide-line border-y border-line">
              {dailySchedule.map((slot) => {
                return (
                  <StaggerItem key={slot.time}>
                    <div className="flex items-center gap-5 py-4">
                      <span className="font-mono text-sm font-bold text-navy-800 tabular-nums">
                        {slot.time}
                      </span>
                      <span className="text-sm font-medium text-ink">{slot.activity}</span>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          ) : (
            <Reveal className="mx-auto mt-12 flex max-w-2xl items-start gap-3 border border-gold-200 bg-gold-50 p-5 text-sm text-gold-900">
              <AlertTriangle
                className="mt-0.5 size-5 shrink-0 text-bronze"
                aria-hidden="true"
              />
              <p>
                <strong>Jadwal harian asrama belum tersedia.</strong> Sekolah
                belum pernah menerbitkan jadwal harian resmi, jadi halaman ini
                tidak menampilkan jam-jam kegiatan. Kami memilih mengosongkannya
                daripada menampilkan jadwal tebakan yang bisa dipercaya orang
                tua sebagai kenyataan.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
