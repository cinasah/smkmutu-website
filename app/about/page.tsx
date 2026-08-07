import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { MediaFrame } from "@/components/shared/media-frame";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { photos } from "@/lib/media";
import { historyTimeline } from "@/lib/data/history";
import { majors } from "@/lib/data/majors";
import { values } from "@/lib/data/values";
import {
  accreditation,
  campuses,
  founding,
  leadershipRoster,
  majorTimeline,
  mission,
  objectives,
  totalAreaSqm,
  vision,
} from "@/lib/data/school-record";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Tentang SMK Mutu",
  description:
    "Profil, visi, misi, kepemimpinan, dan akreditasi SMK Muhammadiyah 7 Gondanglegi — sekolah menengah kejuruan Islami di Gondanglegi, Kabupaten Malang.",
  path: "/about",
});

/**
 * Dibangun ulang dari `_design_import/Tentang.dc.html` (30 Jul 2026).
 *
 * TATA LETAK dari berkas desain, ISI dari layer data. Yang diambil apa
 * adanya: pembuka berfoto ber-scrim navy, seksi profil dua kolom (teks +
 * kartu fakta di kiri, tumpukan foto + kartu navy "Dua kampus" di kanan),
 * kartu Visi navy bersanding daftar Misi bernomor, dan panel akreditasi
 * gradien navy dengan huruf "A" raksasa plus tabel per jurusan.
 *
 * Yang TIDAK diambil, karena isinya karangan di berkas desain:
 *
 * - Sambutan Kepala Sekolah lengkap dengan nama, foto, dan tiga paragraf
 *   kutipan. `lib/data/people.ts` mengosongkan `leaders` justru karena nama
 *   dan jabatan pimpinan belum dikonfirmasi sekolah. Seksinya tetap ada
 *   dengan bentuk yang sama, isinya status terbuka.
 * - Bagan struktur organisasi tiga tingkat (Badan Penyelenggara → Kepala
 *   Sekolah → empat Wakil Kepala berikut unit di bawahnya). Hanya tingkat
 *   teratas yang bersumber (`founding.initiator`); nama kepala sekolah dan
 *   pembagian empat bidang wakil tidak ada di satu berkas data pun, dan
 *   `lib/data/navigation.ts` sudah mencatat "Struktur Organisasi" sebagai
 *   item backlog yang belum punya konten. Bagan dengan dua dari tiga
 *   tingkatnya kosong bukan bagan.
 * - "120+ guru", "40+ tenaga kependidikan", "80% bersertifikat", dan sembilan
 *   foto guru. `teachers` kosong dan tidak ada satu angka pun soal jumlah
 *   pendidik di layer data.
 * - Tahun akreditasi per jurusan (2022/2023/2024). `accreditation` hanya
 *   menyatakan seluruh kompetensi keahlian terakreditasi A — tanpa tahun,
 *   tanpa nomor SK. Kolom tahun dihapus, huruf mutunya dipertahankan.
 * - "SMK Model Tingkat Nasional". "SMK Rujukan Nasional" bersumber
 *   (`lib/data/home.ts`, dikuatkan `lib/data/industry.ts`), yang satunya
 *   tidak muncul di mana pun.
 *
 * Ditahan dari versi sebelumnya karena bersumber dan tidak ada di desain:
 * delapan Tujuan sekolah, empat Nilai Inti, dan riwayat tiga tonggak.
 */
const facts = [
  { label: "Berdiri", value: String(founding.year) },
  { label: "NPSN", value: site.npsn },
  { label: "NSS", value: founding.nss },
  { label: "Akreditasi", value: "A — BAN-S/M" },
  { label: "Konsentrasi keahlian", value: `${majors.length} program` },
  {
    label: "Luas dua kampus",
    value: `${totalAreaSqm.toLocaleString("id-ID")} m²`,
  },
];

const expansion = majorTimeline
  .slice(1)
  .map((entry) => `${entry.opened.join(", ")} (${entry.year})`)
  .join("; ");

export default function AboutPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        eyebrow="Tentang Kami"
        title="Tentang SMK Muhammadiyah 7 Gondanglegi"
        description="Profil, visi, kepemimpinan, dan mutu penyelenggaraan pendidikan di dua kampus SMK Mutu."
        crumbs={[{ label: "Tentang", href: "/about" }]}
        image={photos.campusAerial}
      />

      {/* ---------------------------------------------------------------- */}
      {/* PROFIL — dua kolom: narasi + kartu fakta | tumpukan foto + kampus */}
      <section id="profil" className="container-hp py-16 md:py-22">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-15">
          <div>
            <SectionHeading
              eyebrow="Profil Sekolah"
              title="Tiga dekade menyiapkan tenaga kerja terampil"
            />
            <p className="mt-5 text-[16px] leading-[1.7] text-slate-blue md:text-[17px]">
              SMK Muhammadiyah 7 Gondanglegi (SMK Mutu) berdiri pada{" "}
              {founding.year} atas prakarsa {founding.initiator}, disahkan
              melalui {founding.decree}, dengan{" "}
              {majorTimeline[0].opened.length} kompetensi keahlian:{" "}
              {majorTimeline[0].opened.join(" dan ")}.
            </p>
            <p className="mt-3.5 text-[16px] leading-[1.7] text-slate-blue md:text-[17px]">
              Seiring kebutuhan masyarakat, sekolah membuka {expansion}. Kini
              terdapat {majors.length} konsentrasi keahlian yang seluruhnya
              terakreditasi A.
            </p>

            <dl className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="rounded-[14px] border border-line bg-white px-4.5 py-4"
                >
                  <dt className="eyebrow-hp text-[11.5px] text-slate-blue/80">
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 text-[16px] font-bold text-primary-800">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-3.5">
            <div className="relative aspect-[1024/532] w-full overflow-hidden rounded-[18px]">
              <Image
                src={photos.titanium.src}
                alt={photos.titanium.alt}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {[photos.practiceTkr, photos.studentsCorridor].map((photo) => (
                <div
                  key={photo.src}
                  className="relative aspect-3/2 w-full overflow-hidden rounded-[18px]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="rounded-[18px] bg-primary-800 p-6.5 text-white">
              <p className="eyebrow-hp text-gold-300">Dua kampus</p>
              <dl className="mt-3.5 grid gap-3.5">
                {campuses.map((campus) => (
                  <div key={campus.name}>
                    <dt className="text-[15px] font-bold">
                      {campus.name} —{" "}
                      {campus.areaSqm.toLocaleString("id-ID")} m²
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-white/75">
                      {campus.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* SAMBUTAN — bentuk desain dipertahankan, isinya status terbuka */}
      <section
        id="sambutan"
        className="border-y border-line bg-white py-16 md:py-22"
      >
        <div className="container-hp grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-15">
          <MediaFrame
            ratio="portrait"
            caption="Foto resmi kepala sekolah menyusul"
          />
          <div>
            <SectionHeading
              eyebrow="Sambutan Kepala Sekolah"
              title="Sambutan resmi sedang dikonfirmasi"
            />
            <p className="mt-5 text-[16px] leading-[1.75] text-slate-blue md:text-[17px]">
              Kami sedang mengonfirmasi sambutan resmi dari pimpinan sekolah
              bersama pihak SMK Muhammadiyah 7 Gondanglegi. Bagian ini akan
              diperbarui setelah teks dan foto resmi diterima — situs ini tidak
              menampilkan kutipan atau nama pejabat yang belum terverifikasi.
            </p>
            <p className="mt-3.5 text-[16px] leading-[1.75] text-slate-blue md:text-[17px]">
              Sementara itu, arah sekolah bisa dibaca langsung dari dokumen
              resminya sendiri: visi, lima misi, dan delapan tujuan pendidikan
              di bawah ini dikutip apa adanya dari halaman Visi &amp; Misi
              sekolah.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* VISI & MISI */}
      <section id="visi-misi" className="container-hp py-16 md:py-22">
        <div className="grid gap-11 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="h-fit rounded-[20px] bg-primary-800 p-8 text-white md:p-9.5">
            {/* "Visi"/"Misi"/"Tujuan" dijadikan h2 sungguhan, bukan <p> bergaya
                eyebrow: seksi ini tidak punya judul lain, dan tanpa ini
                outline dokumen melompat dari h1 halaman ke h3. */}
            <h2 className="eyebrow-hp text-gold-300">Visi</h2>
            <p className="mt-4.5 text-[22px] leading-[1.4] font-bold tracking-[-0.01em] md:text-[26px]">
              {vision}
            </p>
            <p className="mt-7 border-t border-white/16 pt-6 text-[14.5px] leading-[1.65] text-white/75">
              Empat kata pertama visi — Islami, Unggul, Profesional,
              Entrepreneur — diuraikan sebagai nilai inti sekolah di bagian
              bawah halaman ini.
            </p>
          </div>

          <div>
            <h2 className="eyebrow-hp text-gold-600">Misi</h2>
            <ol className="mt-4.5 grid gap-3">
              {mission.map((m, i) => (
                <li
                  key={m}
                  className="grid grid-cols-[34px_1fr] items-center gap-4 rounded-[14px] border border-line bg-white px-5.5 py-5"
                >
                  <span className="grid size-8.5 place-items-center rounded-[10px] bg-mist text-[14px] font-extrabold text-primary-900">
                    {i + 1}
                  </span>
                  <span className="text-[15.5px] leading-[1.55] font-semibold text-primary-800 md:text-[16px]">
                    {m}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <p className="eyebrow-hp text-gold-600">Tujuan</p>
          <h2 className="font-sans mt-3 text-[22px] leading-[1.15] font-medium tracking-[-0.012em] text-primary-800 md:text-[28px]">
            {objectives.length} tujuan pendidikan
          </h2>
          <ol className="mt-6 grid gap-x-10 gap-y-1 md:grid-cols-2">
            {objectives.map((g, i) => (
              <li key={g} className="flex gap-4 py-2.5">
                <span className="pt-0.5 text-[13px] font-extrabold tracking-[0.1em] text-gold-600 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-[1.6] text-slate-blue">
                  {g}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* NILAI INTI */}
      <section className="border-y border-line bg-white py-16 md:py-22">
        <div className="container-hp">
          <SectionHeading
            eyebrow="Nilai Inti"
            title="Empat kata dari visi"
            description="Setiap kata dijelaskan memakai kalimat misi dan tujuan sekolah sendiri, bukan definisi baru."
          />
          <div className="mt-9 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <article
                key={v.title}
                className="flex min-h-52 flex-col justify-between rounded-2xl border border-line bg-white p-6.5"
              >
                <span className="text-[13px] font-bold tracking-[0.2em] text-gold-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[19px] font-extrabold text-primary-800">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-slate-blue">
                    {v.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* RIWAYAT */}
      <section className="container-hp py-16 md:py-22">
        <SectionHeading
          eyebrow="Riwayat"
          title="Tonggak yang terverifikasi"
          description="Riwayat lengkap akan diperbarui setelah konfirmasi dari pihak sekolah."
          meta={[`${historyTimeline.length} tonggak`, "Sumber: situs resmi sekolah"]}
        />
        <ol className="mt-9 grid gap-4.5 md:grid-cols-3">
          {historyTimeline.map((item) => (
            <li
              key={item.year}
              className="rounded-2xl border border-line bg-white p-6.5"
            >
              <p className="font-sans text-[clamp(28px,2.8vw,38px)] leading-none font-normal text-primary-900">
                {item.year}
              </p>
              <h3 className="mt-3.5 text-[17.5px] leading-[1.3] font-extrabold text-primary-800">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-slate-blue">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* KEPEMIMPINAN & TENAGA PENDIDIK */}
      <section
        id="pimpinan"
        className="border-y border-line bg-white py-16 md:py-22"
      >
        <div className="container-hp grid gap-11 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Kepemimpinan & Tenaga Pendidik"
              title="Tim yang menjalankan sekolah"
              description={`Situs resmi sekolah memuat ${leadershipRoster.length} nama dalam profil tim, tetapi halaman profil masing-masing belum bisa diakses — jabatannya belum diketahui dan tidak kami tebak.`}
            />
            <p className="mt-4 text-[15px] leading-[1.7] text-slate-blue">
              Bagan struktur organisasi, jumlah guru dan tenaga kependidikan,
              serta rincian sertifikasi pendidik belum dikonfirmasi sekolah dan
              karena itu belum ditampilkan di sini.
            </p>
            <Link
              href="/about/leadership"
              className="mt-7 inline-block rounded-full bg-primary-800 px-6 py-3.5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-primary-900"
            >
              Lihat {leadershipRoster.length} nama di struktur kepemimpinan
            </Link>
          </div>
          <div className="rounded-[18px] border border-line bg-white p-7">
            <p className="eyebrow-hp text-[11.5px] text-slate-blue/80">
              Penyelenggara
            </p>
            <p className="mt-2.5 text-[16.5px] leading-[1.5] font-bold text-primary-800">
              {founding.initiator}
            </p>
            <p className="mt-4 border-t border-line pt-4 text-[14.5px] leading-[1.6] text-slate-blue">
              Badan penyelenggara sekolah sejak pendirian pada {founding.year}.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* AKREDITASI */}
      <section id="akreditasi" className="container-hp py-16 md:py-22">
        <div className="grid gap-11 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="rounded-[20px] bg-[linear-gradient(155deg,#1B2A6B_0%,#101A45_100%)] p-8 text-white md:p-9.5">
            <p className="eyebrow-hp text-gold-300">Akreditasi</p>
            <div className="mt-5 flex items-end gap-3.5">
              <span className="font-sans text-[92px] leading-[0.8] font-semibold">
                A
              </span>
              <span className="pb-2 text-[15px] leading-[1.5] text-white/78">
                Badan Akreditasi Nasional
                <br />
                Sekolah/Madrasah
              </span>
            </div>
            <dl className="mt-6.5 grid gap-2.5 text-[14.5px] text-white/78">
              {[
                ["NPSN", site.npsn],
                ["NSS", founding.nss],
                ["SK Pendirian", founding.decree],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="shrink-0">{label}</dt>
                  <dd className="text-right font-bold text-white">{value}</dd>
                </div>
              ))}
            </dl>
            {founding.decreeNeedsConfirmation && (
              <p className="mt-5 border-t border-white/16 pt-4 text-[13px] leading-[1.55] text-white/60">
                Nomor SK berakhiran &ldquo;/74&rdquo; sementara tanggalnya 1994.
                Ditulis persis seperti di situs sekolah dan sedang
                dikonfirmasi ulang.
              </p>
            )}
          </div>

          <div>
            <h2 className="font-sans text-[24px] leading-[1.14] font-medium tracking-[-0.012em] text-primary-800 md:text-[34px]">
              Seluruh konsentrasi keahlian terakreditasi A
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-blue md:text-[16.5px]">
              {accreditation.text} Sekolah juga tercatat berstatus SMK Rujukan
              Nasional dan menerima penghargaan SMK Unggul Utama pada 2024.
            </p>
            <div className="mt-6.5 overflow-hidden rounded-2xl border border-line bg-white">
              {majors.map((m) => (
                <div
                  key={m.slug}
                  className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 last:border-b-0"
                >
                  <span className="min-w-0 text-[15px] font-semibold text-primary-800">
                    {m.name}
                  </span>
                  <span className="shrink-0 rounded-full bg-mist px-3 py-1 text-[13px] font-extrabold text-primary-900">
                    A
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[13px] leading-[1.55] text-slate-blue/80">
              Nomor SK, masa berlaku, dan tanggal penetapan akreditasi per
              kompetensi keahlian belum diterima, jadi tidak ditampilkan.
            </p>
            <Link
              href="/jurusan"
              className="mt-6 inline-block text-[15px] font-bold text-primary-800 transition-colors hover:text-gold-600"
            >
              Lihat semua {majors.length} jurusan →
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
