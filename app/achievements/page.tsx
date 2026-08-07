import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import Image from "next/image";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { achievements } from "@/lib/data/achievements";
import { photos } from "@/lib/media";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Prestasi Siswa",
  description:
    "Prestasi SMK Muhammadiyah 7 Gondanglegi di kancah nasional dan internasional — robotik, desain, tenis meja, dan Hizbul Wathan.",
  path: "/achievements",
});

/**
 * Watak halaman: TIMELINE & SHOWCASE.
 *
 * Prestasi punya satu properti yang tidak dimiliki halaman lain: TAHUN. Maka
 * tahun jadi tulang punggung tata letaknya — diurutkan menurun, dicetak besar
 * dan mono di rel kiri, sehingga halaman terbaca sebagai garis waktu, bukan
 * dinding kartu identik. Prestasi internasional ditandai rule emas; itu satu-
 * satunya penanda hierarki yang dibutuhkan, jadi Badge tidak lagi dipakai.
 *
 * NOTE (P0A, 26 Jul 2026): removed a "40+ prestasi/tahun, 12 medali
 * internasional…" counter block — those numbers were never verified.
 */
const byYearDesc = [...achievements].sort((a, b) => b.year.localeCompare(a.year));

const internationalCount = achievements.filter(
  (a) => a.scope === "Internasional"
).length;

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Prestasi"
        title="Catatan Prestasi"
        description="Setiap capaian di halaman ini punya nama ajang dan tahunnya, dan bersumber dari laporan publik yang dapat diverifikasi."
        crumbs={[{ label: "Prestasi", href: "/achievements" }]}
        meta={[
          { label: "Tercatat", value: `${achievements.length} capaian` },
          { label: "Internasional", value: `${internationalCount} capaian` },
          {
            label: "Rentang",
            value: `${byYearDesc[byYearDesc.length - 1]?.year}–${byYearDesc[0]?.year}`,
          },
        ]}
      />

      {/* Garis waktu: tahun sebagai tulang punggung. */}
      <section className="py-16 md:py-22">
        <div className="container-site">
          <ol className="border-t-3 border-gold-300">
            {byYearDesc.map((a) => {
              const isInternational = a.scope === "Internasional";
              return (
                <li key={a.title}>
                  <Reveal>
                    <article className="rail-grid border-b border-line py-8">
                      <div className="flex items-baseline gap-4 lg:block">
                        <span className="font-mono text-4xl font-bold tracking-tight text-primary-900 tabular-nums xl:text-5xl">
                          {a.year}
                        </span>
                        <span
                          className={
                            isInternational
                              ? "rail-meta mt-2 block font-bold tracking-widest text-gold-600 uppercase"
                              : "rail-meta mt-2 block tracking-widest uppercase"
                          }
                        >
                          {a.scope}
                        </span>
                      </div>

                      <div
                        className={
                          isInternational
                            ? "rule-gold measure pt-5"
                            : "measure border-t border-line pt-5"
                        }
                      >
                        <h2 className="heading-3 flex gap-3 text-ink">
                          {a.title}
                        </h2>
                        <p className="rail-meta mt-3">
                          {a.student} · {a.level}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Showcase — slot dokumentasi, proporsi final. */}
      <section className="py-12 md:py-16">
        <div className="container-site">
          <Reveal className="rail-grid items-start border-t border-line pt-8">
            <p className="rail-meta tracking-widest text-slate-blue/70 uppercase">
              Dokumentasi
            </p>
            <p className="measure text-sm leading-relaxed text-slate-blue">
              Foto berikut berasal dari dokumentasi resmi sekolah. Tidak semua
              capaian di atas punya fotonya; yang belum ada tidak kami
              gantikan dengan gambar lain.
            </p>
          </Reveal>
          {/* Dua foto resmi, ukuran tidak sama besar — yang bercerita
              paling kuat (piala, wajah siswa) diberi porsi dua kolom. */}
          <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
            <StaggerItem className="md:col-span-2">
              <div className="relative aspect-3/2 overflow-hidden">
                <Image
                  src={photos.achievements.src}
                  alt={photos.achievements.alt}
                  fill
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="rail-meta mt-3">{photos.achievements.alt}</p>
            </StaggerItem>
            <StaggerItem>
              <div className="relative aspect-4/5 overflow-hidden">
                <Image
                  src={photos.robotThailand.src}
                  alt={photos.robotThailand.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="rail-meta mt-3">Asian Junior Robot Contest, Thailand</p>
            </StaggerItem>
          </Stagger>

          {/* Dua dokumentasi tambahan: robot rakitan siswa dan bidang lomba
              Auto Body Repair di LKS Kabupaten Malang — keduanya cocok dengan
              capaian yang tercatat di garis waktu di atas. */}
          <Stagger className="mt-4 grid gap-4 md:grid-cols-2">
            <StaggerItem>
              <div className="relative aspect-16/9 overflow-hidden bg-mist">
                <Image
                  src={photos.lksBodyRepair.src}
                  alt={photos.lksBodyRepair.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="rail-meta mt-3">
                LKS SMK Tingkat Kabupaten Malang — bidang Auto Body Repair
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="relative aspect-16/9 overflow-hidden bg-mist">
                <Image
                  src={photos.studentRobot.src}
                  alt={photos.studentRobot.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <p className="rail-meta mt-3">
                Robot rakitan siswa — roda mecanum, kontroler National Instruments
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Anak Anda Bisa Menjadi Catatan Berikutnya"
        description="Ekstrakurikuler robotik, tapak suci, dan panahan terbuka untuk seluruh siswa."
      />
    </>
  );
}
