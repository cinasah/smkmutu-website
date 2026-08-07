import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { graduateOutcomes, industryMentions } from "@/lib/data/industry";
import {
  facilityInventory,
  industryClasses,
  libraryServices,
} from "@/lib/data/school-record";
import { photos } from "@/lib/media";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Layanan Sekolah",
  description:
    "Bursa Kerja Khusus, praktik kerja lapangan, perpustakaan, dan jejaring alumni SMK Muhammadiyah 7 Gondanglegi.",
  path: "/layanan",
});

/**
 * Rute BARU, dibangun dari `_design_import/Layanan.dc.html` (30 Jul 2026).
 *
 * Sebelumnya tidak ada halaman untuk keempat layanan ini. `lib/data/navigation.ts`
 * mencatatnya sebagai backlog IA yang sengaja tidak ditautkan karena situs
 * lama tidak menyediakan halaman apa pun untuknya, dan `CLAUDE.md` §3
 * menyebut "PKL & Career Center (BKK)" sebagai satu dari lima deliverable
 * lomba yang belum ada. Yang berubah bukan sumbernya — melainkan bahwa
 * `lib/data/industry.ts` sekarang memuat rekrutmen, PKL, dan jejak lulusan
 * yang setiap barisnya dikutip dari pos berita bertanggal di domain sekolah
 * sendiri. Itu cukup untuk empat seksi yang jujur.
 *
 * Yang TIDAK diambil dari berkas desain, karena angkanya karangan:
 * "80+ mitra rekrutmen aktif", "12 rekrutmen on-site per tahun", "pemantauan
 * 6 bulan pasca lulus", "PKL enam bulan di kelas XI-XII", empat langkah alur
 * PKL, enam dokumen PKL, "12.000+ judul" koleksi perpustakaan, jam layanan
 * perpustakaan, dan tiga testimoni alumni bernama lengkap dengan kutipan.
 * Tidak satu pun punya sumber.
 *
 * Yang dipakai sebagai gantinya adalah catatan bertanggal yang memang ada,
 * ditampilkan sebagai catatan historis — BUKAN sebagai daftar kemitraan yang
 * sedang berjalan. `lib/data/industry.ts` menuliskan batasan itu secara
 * eksplisit dan seksi di bawah menyatakannya kepada pembaca.
 */
const recruitmentRecords = industryMentions.filter((m) =>
  m.relationship.startsWith("Rekrutmen")
);
const pklRecords = industryMentions.filter((m) =>
  m.relationship.includes("PKL")
);

/**
 * Dua foto alumni yang kaitannya ke catatan tertentu SUDAH terverifikasi
 * (lihat `lib/media.ts`): seragam TNI AL Sulianto, dan piagam Jabil Penang
 * yang keterangannya tercetak di dalam fotonya sendiri. Foto alumni ketiga
 * (`alumniJapan`) sengaja tidak dipasang — media.ts menyatakan kaitannya ke
 * cerita "lulusan di Jepang" belum terkonfirmasi.
 */
const alumniPhotos = [photos.alumniSulianto, photos.alumniMalaysia];

const libraryRooms = facilityInventory.campusII.spaces.filter((s) =>
  /perpustakaan|library/i.test(s)
);

export default function LayananPage() {
  return (
    <>
      <PageHero
        eyebrow="Layanan"
        title="Layanan untuk siswa, orang tua, dan alumni"
        description="Dari penempatan kerja sampai perpustakaan — layanan yang mendampingi siswa sejak kelas X hingga setelah lulus."
        crumbs={[{ label: "Layanan", href: "/layanan" }]}
        image={photos.studentsCorridor}
      />

      {/* ---------------------------------------------------------------- */}
      {/* BKK */}
      <section id="bkk" className="container-hp py-16 md:py-22">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-15">
          <div>
            <SectionHeading
              eyebrow="Bursa Kerja Khusus"
              title="BKK: dari uji kompetensi ke surat panggilan kerja"
              description="Bursa Kerja Khusus menjembatani lulusan dengan mitra industri. Mitra membuka seleksi langsung di sekolah, dan sebagian merekrut alumni yang sudah bekerja maupun yang belum."
            />
            <p className="mt-4 text-[15px] leading-[1.7] text-slate-blue">
              Alur layanan BKK — pendataan minat kerja, pembekalan wawancara,
              dan pemantauan penempatan — belum dikonfirmasi sekolah, jadi
              tidak dirinci di sini. Yang ditampilkan di samping adalah
              rekrutmen yang benar-benar pernah diberitakan sekolah, lengkap
              dengan tahunnya.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-primary-800 px-6 py-3.5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-primary-900"
              >
                Hubungi sekolah
              </Link>
              <Link
                href="/jurusan#industri"
                className="rounded-full border border-line bg-white px-6 py-3.5 text-[15px] font-bold text-primary-800 transition-colors duration-150 hover:border-primary-800"
              >
                Mitra industri
              </Link>
            </div>
          </div>

          <div>
            <h3 className="eyebrow-hp text-[11.5px] text-slate-blue/80">
              Rekrutmen yang tercatat
            </h3>
            <ul className="mt-3.5 overflow-hidden rounded-[18px] border border-line bg-white">
              {recruitmentRecords.map((r) => (
                <li
                  key={r.company}
                  className="border-b border-line px-5.5 py-4.5 last:border-b-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="text-[15.5px] font-bold text-primary-800">
                      {r.company}
                    </p>
                    <p className="shrink-0 text-[13px] font-semibold text-gold-600 tabular-nums">
                      {r.year}
                    </p>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-blue">
                    {r.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3.5 text-[13px] leading-[1.55] text-slate-blue/80">
              Catatan historis dari arsip berita sekolah, bukan daftar
              kemitraan yang sedang berjalan.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PKL */}
      <section
        id="pkl"
        className="border-y border-line bg-white py-16 md:py-22"
      >
        <div className="container-hp">
          <SectionHeading
            className="max-w-2xl"
            eyebrow="Praktik Kerja Lapangan"
            title="Bekerja di industri nyata sebelum lulus"
            description="Siswa menjalani praktik kerja lapangan di perusahaan mitra, dengan pembimbing sekolah dan pembimbing industri."
          />

          <div className="mt-9 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[18px] border border-line bg-white p-7">
              <h3 className="eyebrow-hp text-[11.5px] text-slate-blue/80">
                Penempatan PKL yang tercatat
              </h3>
              <ul className="mt-3.5 grid gap-3">
                {pklRecords.map((r) => (
                  <li key={r.company}>
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <p className="text-[15.5px] font-bold text-primary-800">
                        {r.company}
                      </p>
                      <p className="shrink-0 text-[13px] font-semibold text-gold-600 tabular-nums">
                        {r.year}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-blue">
                      {r.detail}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-[14px] leading-[1.65] text-slate-blue">
                Durasi, jadwal per tingkat, alur pembekalan, dan daftar
                dokumen yang harus disiapkan siswa belum dikonfirmasi sekolah
                — bagian ini akan dilengkapi setelah panduan PKL resmi
                diterima, bukan diisi dengan perkiraan.
              </p>
            </div>

            <div className="rounded-[18px] bg-primary-800 p-7 text-white">
              <h3 className="eyebrow-hp text-gold-300">Kelas industri</h3>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-white/80">
                {industryClasses.length} kelas industri berjalan di sekolah,
                masing-masing terhubung ke konsentrasi keahlian tertentu.
                Mitranya adalah titik masuk paling jelas untuk penempatan PKL
                maupun rekrutmen lulusan.
              </p>
              <Link
                href="/academics/programs"
                className="mt-6 inline-block rounded-full bg-gold-300 px-5.5 py-3 text-[14.5px] font-extrabold text-primary-800 transition-colors duration-150 hover:bg-white"
              >
                Lihat kelas industri
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PERPUSTAKAAN */}
      <section id="perpustakaan" className="container-hp py-16 md:py-22">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-15">
          <div>
            <SectionHeading
              eyebrow="Perpustakaan"
              title="Ruang baca dan katalog digital"
              description={`Perpustakaan sekolah menjalankan ${libraryServices.length} layanan, dari sirkulasi sampai bimbingan literasi informasi.`}
            />
            <ul className="mt-6 grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {libraryServices.map((s, i) => (
                <li key={s} className="flex gap-3.5 py-2">
                  <span className="pt-0.5 text-[13px] font-extrabold text-gold-600 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-[1.6] text-slate-blue">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-[1.65] text-slate-blue/85">
              Jumlah koleksi, jam layanan, dan syarat peminjaman belum
              dikonfirmasi sekolah.
            </p>
          </div>

          <div className="rounded-[18px] border border-line bg-white p-7">
            <h3 className="eyebrow-hp text-[11.5px] text-slate-blue/80">
              Ruang di {facilityInventory.campusII.building}
            </h3>
            <ul className="mt-3.5 grid gap-2.5">
              {libraryRooms.map((room) => (
                <li
                  key={room}
                  className="rounded-[14px] bg-mist px-5 py-4 text-[15.5px] font-bold text-primary-800"
                >
                  {room}
                </li>
              ))}
            </ul>
            <Link
              href="/facilities#perpustakaan"
              className="mt-6 inline-block text-[15px] font-bold text-primary-800 transition-colors hover:text-gold-600"
            >
              Lihat seluruh fasilitas sekolah →
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* ALUMNI */}
      <section id="alumni" className="bg-primary-800 py-16 text-white md:py-22">
        <div className="container-hp">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-15">
            <div>
              <SectionHeading
                dark
                eyebrow="Alumni"
                title="Ke mana lulusan SMK Mutu pergi"
                description="Catatan lulusan yang diberitakan sekolah sendiri — bekerja di industri, di instansi negara, dan di luar negeri."
              />
              <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
                Data tracer study, jumlah keterserapan kerja, dan struktur
                ikatan alumni belum dikonfirmasi sekolah, jadi belum
                ditampilkan sebagai angka.
              </p>
              <Link
                href={`mailto:${site.email}`}
                className="mt-7 inline-block rounded-full bg-gold-300 px-6 py-3.5 text-[15px] font-extrabold text-primary-800 transition-colors duration-150 hover:bg-white"
              >
                Hubungi sekolah lewat surel
              </Link>
            </div>

            <ul className="grid gap-3">
              {graduateOutcomes.map((o) => (
                <li
                  key={o.headline}
                  className="rounded-[14px] border border-white/16 bg-primary-700 px-5.5 py-4.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="text-[15.5px] leading-[1.4] font-bold">
                      {o.headline}
                    </p>
                    <p className="shrink-0 text-[13px] font-semibold text-gold-300 tabular-nums">
                      {o.year}
                    </p>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-white/70">
                    {o.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid gap-5 border-t border-white/14 pt-11 sm:grid-cols-2">
            {alumniPhotos.map((photo) => (
              <figure key={photo.src}>
                <div className="relative aspect-3/2 w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] leading-[1.55] font-semibold text-white/70">
                  {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Punya pertanyaan tentang layanan sekolah?"
        description="Hubungi sekolah untuk informasi BKK, PKL, perpustakaan, dan jejaring alumni."
      />
    </>
  );
}
