import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { MajorGrid, type MajorField } from "@/app/jurusan/major-grid";
import { achievements } from "@/lib/data/achievements";
import { majors } from "@/lib/data/majors";
import {
  extracurricularTotal,
  extracurriculars,
  industryClasses,
} from "@/lib/data/school-record";
import { industryLogos, photos } from "@/lib/media";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Jurusan & Kompetensi Keahlian",
  description: `${majors.length} konsentrasi keahlian SMK Muhammadiyah 7 Gondanglegi — otomotif, alat berat, kelistrikan, mekatronika, TKJ, farmasi, keperawatan, DKV, perhotelan, kuliner, perbankan, dan perkantoran.`,
  path: "/jurusan",
});

/**
 * Dibangun ulang dari `_design_import/Program.dc.html` (30 Jul 2026).
 *
 * Berkas desain memuat empat blok: jurusan, kelas industri, ekstrakurikuler,
 * dan prestasi. Tiga yang terakhir SUDAH punya halamannya sendiri di situs
 * ini (/academics/programs, /student-life, /achievements), jadi di sini
 * ketiganya dirender sebagai blok ringkas yang menautkan ke sana — bukan
 * disalin utuh. Menyalinnya berarti tiga halaman punya dua sumber tampilan
 * yang harus dijaga sinkron.
 *
 * Klaim desain yang TIDAK dipakai karena tidak bersumber:
 * - Empat langkah kelas industri ("Rekrutmen bersama", "Bengkel standar
 *   mitra", "Guru dilatih", "Uji & penempatan"). `lib/data/programs.ts`
 *   mencatat halaman detail tiap kelas industri di situs lama masih berisi
 *   "Lorem ipsum" — tidak ada satu kalimat asli tentang bentuk kerja
 *   samanya.
 * - "17 mitra aktif" dan "kuota 32 siswa per jurusan".
 * - "Talent Day setiap Sabtu" dan "lebih dari 30 bidang ekstrakurikuler".
 *   Jumlah sebenarnya dihitung dari `extracurriculars` di school-record.ts,
 *   dan tidak ada sumber untuk ritual Sabtu bernama Talent Day.
 * - Deskripsi, nama lab, dan prospek kerja per jurusan (lihat major-grid.tsx).
 *
 * BIDANG KEAHLIAN di bawah adalah pengelompokan EDITORIAL untuk keperluan
 * filter, bukan taksonomi resmi yang diklaim sekolah — sama seperti
 * `FIELD_LABELS` di `sections/home/jurusan.tsx`, dan dengan peringatan yang
 * sama. Nama dan kode jurusannya sendiri bersumber dari menu resmi sekolah.
 */
const fields: MajorField[] = [
  {
    id: "teknik",
    label: "Teknologi & Rekayasa",
    slugs: [
      "teknik-instalasi-tenaga-listrik",
      "teknik-kendaraan-ringan",
      "mekatronika",
      "teknik-ototronik",
      "teknik-sepeda-motor",
      "teknik-alat-berat",
    ],
  },
  {
    id: "informatika",
    label: "Informatika",
    slugs: [
      "teknik-komputer-jaringan-dan-telekomunikasi",
      "desain-komunikasi-visual",
    ],
  },
  {
    id: "kesehatan",
    label: "Kesehatan",
    slugs: ["farmasi-klinis-dan-komunitas", "asisten-keperawatan"],
  },
  {
    id: "bisnis",
    label: "Bisnis & Layanan",
    slugs: ["manajemen-perkantoran", "perhotelan", "layanan-perbankan", "kuliner"],
  },
];

const documentation = [
  {
    photo: photos.practiceTab,
    caption: "TAB — praktik di unit alat berat sekolah",
    wide: true,
  },
  {
    photo: photos.practiceTkr,
    caption: "TKR — pendampingan instruktur di ruang mesin",
    wide: false,
  },
  {
    photo: photos.studentsCorridor,
    caption: "Koridor Kampus II, antara jam praktik",
    wide: false,
  },
];

export default function JurusanPage() {
  const highlights = achievements.slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Program Keahlian"
        title={`${majors.length} konsentrasi keahlian, kelas industri, dan ruang berprestasi`}
        description="Seluruh jurusan terakreditasi A, masing-masing dengan ruang praktik dan mitra industrinya sendiri."
        crumbs={[{ label: "Jurusan", href: "/jurusan" }]}
        meta={[
          { label: "Jumlah", value: `${majors.length} jurusan` },
          { label: "Akreditasi", value: "A — BAN-S/M" },
          { label: "Jenjang", value: "Kelas X–XII" },
        ]}
        image={photos.practiceTkr}
      />

      {/* ---------------------------------------------------------------- */}
      {/* JURUSAN */}
      <section id="jurusan" className="container-hp py-16 md:py-22">
        <SectionHeading
          className="max-w-xl"
          eyebrow="Konsentrasi Keahlian"
          title="Pilih bidang, lihat detail jurusannya"
        />

        {/* Desain menaruh pil filter di kanan judul pada satu baris. Di sini
            ia turun ke barisnya sendiri: lima pil dengan label sepanjang
            "Teknologi & Rekayasa" tidak muat bersama judul 40px di lebar
            mana pun di bawah 1240px, dan membungkusnya di kanan membuat
            barisnya pecah tidak beraturan. */}
        <div className="mt-8">
          <MajorGrid majors={majors} fields={fields} />
        </div>

        <p className="mt-8 rounded-[18px] border border-line bg-white px-6 py-5 text-[14.5px] leading-[1.65] text-slate-blue">
          <strong className="font-bold text-primary-800">Sedang dikonfirmasi.</strong>{" "}
          Nama dan kode {majors.length} jurusan di atas diambil dari menu resmi
          sekolah, tetapi nomenklatur kompetensi keahlian dapat berubah tiap
          tahun ajaran mengikuti Kurikulum Merdeka. Detail kompetensi, alat
          praktik, sertifikasi, dan mitra PKL setiap jurusan belum
          dikonfirmasi Waka Kurikulum — halaman jurusan menampilkan status ini
          secara terbuka, bukan mengarang isinya.
        </p>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* DOKUMENTASI PRAKTIK — foto resmi sekolah, komposisi mengikuti rasio
          aslinya: TAB panorama 2.34:1 dibentang penuh, dua foto 3:2 di
          bawahnya. */}
      <section className="border-y border-line bg-white py-16 md:py-22">
        <div className="container-hp">
          <SectionHeading
            eyebrow="Dokumentasi"
            title="Bengkel dan ruang praktik"
            description="Foto resmi sekolah. Dokumentasi bengkel jurusan lain sedang dihimpun bersama humas."
          />
          <div className="mt-9 grid gap-4">
            {documentation
              .filter((d) => d.wide)
              .map((d) => (
                <figure key={d.photo.src}>
                  <div className="relative aspect-[1024/438] w-full overflow-hidden rounded-[18px]">
                    <Image
                      src={d.photo.src}
                      alt={d.photo.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-[13px] font-semibold text-slate-blue">
                    {d.caption}
                  </figcaption>
                </figure>
              ))}
            <div className="grid gap-4 md:grid-cols-2">
              {documentation
                .filter((d) => !d.wide)
                .map((d) => (
                  <figure key={d.photo.src}>
                    <div className="relative aspect-3/2 w-full overflow-hidden rounded-[18px]">
                      <Image
                        src={d.photo.src}
                        alt={d.photo.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-[13px] font-semibold text-slate-blue">
                      {d.caption}
                    </figcaption>
                  </figure>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* KELAS INDUSTRI */}
      <section id="industri" className="bg-primary-800 py-16 text-white md:py-22">
        <div className="container-hp">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-15">
            <div>
              <SectionHeading
                dark
                eyebrow="Kelas Industri"
                title="Belajar dengan kurikulum dan standar mitra"
                description={`${industryClasses.length} kelas industri berjalan di SMK Mutu, masing-masing terhubung ke konsentrasi keahlian tertentu.`}
              />
              <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
                Bentuk kerja sama, kuota, alur seleksi, dan jaminan penempatan
                kerja tiap kelas belum dikonfirmasi sekolah — halaman detailnya
                menampilkan status itu apa adanya.
              </p>
              <Link
                href="/academics/programs"
                className="mt-7 inline-block rounded-full bg-gold-300 px-6 py-3.5 text-[15px] font-extrabold text-primary-800 transition-colors duration-150 hover:bg-white"
              >
                Lihat {industryClasses.length} kelas industri
              </Link>
            </div>

            <ul className="grid gap-3">
              {industryClasses.map((c) => (
                <li
                  key={c.partner}
                  className="rounded-[14px] border border-white/16 bg-primary-700 px-5.5 py-4.5"
                >
                  <p className="text-[16px] font-bold">{c.partner}</p>
                  <p className="mt-1 text-[14px] leading-[1.55] text-white/70">
                    {c.majors.length > 0
                      ? c.majors.join(" · ")
                      : "Jurusan terkait sedang diverifikasi."}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 border-t border-white/14 pt-11">
            <p className="eyebrow-hp text-gold-300">Mitra kelas industri</p>
            {/* Hanya lambang mitra kelas industri yang berjalan
                (`industryLogos`). `industryMentionLogos` sengaja tidak ikut:
                itu catatan historis rekrutmen/PKL, bukan mitra kurikuler —
                lihat `lib/media.ts`. */}
            <ul className="mt-7 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
              {industryLogos.map((logo) => (
                <li
                  key={logo.src}
                  className="grid h-23 place-items-center rounded-[14px] bg-white px-5"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    height={logo.opticalHeight}
                    width={Math.round(logo.opticalHeight * logo.ratio)}
                    className="h-auto max-w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* EKSTRAKURIKULER */}
      <section id="ekstra" className="container-hp py-16 md:py-22">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-15">
          <div>
            <SectionHeading
              eyebrow="Ekstrakurikuler"
              title={`${extracurricularTotal} kegiatan pilihan siswa`}
              description="Bela diri, olahraga, keislaman dan kepanduan, seni dan media, teknologi kejuruan, sampai kepemimpinan dan sosial."
            />
            <Link
              href="/student-life"
              className="mt-7 inline-block rounded-full bg-primary-800 px-6 py-3.5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-primary-900"
            >
              Kehidupan siswa
            </Link>
          </div>

          <div className="grid gap-6">
            {extracurriculars.map((group) => (
              <div key={group.group}>
                <h3 className="text-[13px] font-bold tracking-[0.1em] text-slate-blue uppercase">
                  {group.group}
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-white px-3.5 py-2 text-[13.5px] font-semibold text-primary-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PRESTASI */}
      <section id="prestasi" className="border-t border-line bg-white py-16 md:py-22">
        <div className="container-hp">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              className="max-w-2xl"
              eyebrow="Prestasi"
              title="Rekam jejak nasional dan internasional"
              description={`${achievements.length} capaian tercatat, tiap capaian punya tahun dan sumbernya.`}
            />
            <Link
              href="/achievements"
              className="text-[15px] font-bold text-primary-800 transition-colors hover:text-gold-600"
            >
              Lihat semua prestasi →
            </Link>
          </div>
          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {highlights.map((a) => (
              <li
                key={a.title}
                className="rounded-[18px] border border-line bg-white p-6"
              >
                <p className="font-sans text-[clamp(23px,2.3vw,34px)] leading-none font-normal text-primary-900">
                  {a.year}
                </p>
                <h3 className="mt-3 text-[17.5px] leading-[1.35] font-extrabold text-primary-800">
                  {a.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-slate-blue">
                  {a.student}
                </p>
                <p className="eyebrow-hp mt-3.5 text-[11.5px] text-gold-600">
                  {a.scope}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Sudah menemukan jurusan yang cocok?"
        description="Panitia SPMB membantu memetakan pilihan jurusan sesuai minat dan rencana karier."
      />
    </>
  );
}
