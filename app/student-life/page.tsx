import type { Metadata } from "next";
import Image from "next/image";
import {
  AlertTriangle,
  BookOpenCheck,
  Clock,
  Cpu,
  HeartHandshake,
  Palette,
  ShieldCheck,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { dailySchedule } from "@/lib/data/schedule";
import { extracurriculars } from "@/lib/data/school-record";
import { photos } from "@/lib/media";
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
 *
 * Redesain visual (31 Jul 2026, klien: "halamannya terlalu biasa"). Versi
 * sebelumnya cuma daftar teks bersusun per rumpun — benar secara data tapi
 * tidak ada satu pun elemen visual. Sekarang tiap rumpun jadi kartu (ikon +
 * jumlah kegiatan + chip per item, bukan baris teks polos), dan satu rumpun
 * — Teknologi & Kejuruan — dapat modul sorotan dengan DUA foto asli
 * (`studentRobot`, `robotThailand`) karena Robotic adalah satu-satunya dari
 * 27 kegiatan yang benar-benar punya dokumentasi foto di `lib/media.ts`.
 * 26 kegiatan lain TIDAK diberi foto karangan/stok untuk menyamai —
 * itu justru klaim visual palsu (CLAUDE.md §1: jangan mengarang fakta).
 * Chip ber-ikon dan kartu berlapis cukup untuk membuat halaman ini terasa
 * dirancang, tanpa berpura-pura setiap kegiatan sudah difoto.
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

const GROUP_ICON: Record<string, LucideIcon> = {
  "Bela Diri": ShieldCheck,
  Olahraga: Trophy,
  "Keislaman & Kepanduan": BookOpenCheck,
  "Seni & Media": Palette,
  "Teknologi & Kejuruan": Cpu,
  "Kepemimpinan & Sosial": HeartHandshake,
};

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Kehidupan Siswa"
        title="Yang Terjadi di Luar Jam Praktik"
        description={`${totalExtracurriculars} ekstrakurikuler yang berjalan di SMK Mutu, dari tapak suci sampai robotik.`}
        crumbs={[{ label: "Kehidupan Siswa", href: "/student-life" }]}
        image={photos.campusMood}
        meta={[
          { label: "Total kegiatan", value: String(totalExtracurriculars) },
          { label: "Rumpun", value: String(extracurriculars.length) },
        ]}
      />

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ekstrakurikuler"
            title={`${totalExtracurriculars} Kegiatan, ${extracurriculars.length} Rumpun`}
            description="Daftar ini mengikuti menu Ekstrakurikuler di situs resmi sekolah, dikelompokkan apa adanya."
          />

          <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
            {extracurriculars.map((group) => {
              const Icon = GROUP_ICON[group.group] ?? Trophy;
              const isTech = group.group === "Teknologi & Kejuruan";
              return (
                <StaggerItem key={group.group}>
                  <div className="group h-full rounded-2xl border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-primary-800/15 hover:shadow-[0_26px_46px_-22px_rgba(16,26,69,0.24)] md:p-7">
                    <div className="flex items-center gap-3.5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-50 text-gold-600 transition-colors duration-300 group-hover:bg-gold-300/25">
                        <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-[16.5px] font-extrabold text-primary-800">
                          {group.group}
                        </h3>
                        <p className="text-[12.5px] font-semibold text-slate-blue">
                          {group.items.length} kegiatan
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line bg-mist px-3.5 py-1.5 text-[13px] font-semibold text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    {isTech && (
                      <p className="mt-5 text-[12.5px] leading-relaxed text-slate-blue">
                        Robotic — satu-satunya kegiatan di halaman ini yang
                        sudah punya dokumentasi foto. Lihat di bawah ↓
                      </p>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Modul sorotan — satu-satunya rumpun dengan foto asli, jadi
              satu-satunya yang dapat perlakuan band foto penuh. Bukan favoritisme
              editorial, ini kejujuran soal apa yang benar-benar sudah
              didokumentasikan sekolah (lihat catatan berkas di atas). */}
          <Reveal variant="zoom" className="mt-14">
            <div className="overflow-hidden rounded-[24px] bg-primary-800">
              <div className="grid gap-px bg-white/12 sm:grid-cols-2">
                <div className="relative aspect-4/3">
                  <Image
                    src={photos.studentRobot.src}
                    alt={photos.studentRobot.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-4/3">
                  <Image
                    src={photos.robotThailand.src}
                    alt={photos.robotThailand.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-7 md:p-9">
                <p className="eyebrow-hp text-gold-300">Sorotan · Teknologi &amp; Kejuruan</p>
                <h3 className="font-sans mt-3 text-[22px] leading-[1.2] font-medium text-white md:text-[28px]">
                  Robotic
                </h3>
                <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-white/70">
                  Robot rakitan siswa dengan roda mecanum dan kontroler
                  National Instruments, dan tim robotik SMK Mutu yang pernah
                  tampil di Asian Junior Robot Contest, Thailand.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ritme Harian"
            title="Keseharian Siswa Asrama"
          />
          {dailySchedule.length > 0 ? (
            <Reveal className="mx-auto mt-14 max-w-2xl overflow-hidden rounded-2xl border border-line bg-white">
              <Stagger className="divide-y divide-line">
                {dailySchedule.map((slot) => (
                  <StaggerItem key={slot.time}>
                    <div className="flex items-center gap-4 px-6 py-4">
                      <Clock
                        className="size-4 shrink-0 text-gold-600"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-sm font-bold text-primary-900 tabular-nums">
                        {slot.time}
                      </span>
                      <span className="text-sm font-medium text-ink">{slot.activity}</span>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>
          ) : (
            <Reveal className="mx-auto mt-12 flex max-w-2xl items-start gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-5 text-sm text-gold-900">
              <AlertTriangle
                className="mt-0.5 size-5 shrink-0 text-gold-600"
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
