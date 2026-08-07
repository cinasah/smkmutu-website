import type { Metadata } from "next";
import Link from "next/link";
import { AdmissionForm } from "@/components/forms/admission-form";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { admissionSteps } from "@/lib/data/admissions";
import { faqs } from "@/lib/data/faq";
import { admission } from "@/lib/data/school-record";
import { photos } from "@/lib/media";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Pendaftaran Siswa Baru (SPMB)",
  description:
    "Alur, gelombang, syarat, dan lokasi pendaftaran siswa baru SMK Muhammadiyah 7 Gondanglegi di Kampus I dan Kampus II.",
  path: "/admissions",
});

/**
 * Dibangun ulang dari `_design_import/SPMB.dc.html` (30 Jul 2026).
 *
 * Urutan seksi mengikuti berkas desain: pembuka bertombol → jadwal
 * gelombang → alur + syarat → biaya → formulir + FAQ. `CtaBanner` tetap
 * tidak dipakai di sini: mengajak mendaftar di halaman pendaftaran adalah
 * pengulangan yang justru menandai template.
 *
 * Angka dan tanggal di halaman ini seluruhnya milik tahun ajaran yang
 * tercatat di `admission.academicYear` — versi resmi terakhir yang pernah
 * dipublikasikan sekolah (lihat `admission.source`). Jadwal tahun ajaran
 * berikutnya belum diumumkan; tahunnya ditampilkan apa adanya, bukan
 * dinaikkan.
 *
 * Yang TIDAK diambil dari berkas desain:
 *
 * - "Seleksi Penerimaan Murid Baru 2026/2027" dan "Gelombang 1 dibuka ·
 *   kuota terbatas". Tidak ada satu sumber pun untuk siklus 2026/2027, dan
 *   gelombang terakhir yang tercatat justru sudah ditutup 13 Juli 2025.
 *   Menyatakan pendaftaran sedang dibuka adalah kesalahan termahal yang
 *   bisa dilakukan halaman ini.
 * - Tiga gelombang berikut tanggal tes, tanggal pengumuman, dan potongan
 *   biaya per gelombang. Yang bersumber hanya nama dan rentang tanggal dua
 *   gelombang.
 * - Seluruh seksi "Jalur Pendaftaran" (lima jalur berfoto lengkap dengan
 *   kuota). Tidak ada jalur pendaftaran mana pun di layer data.
 * - Tabel biaya reguler vs kelas industri. Berkas desainnya sendiri
 *   memberi catatan kaki "Simulasi contoh untuk kebutuhan tampilan situs" —
 *   itu pengakuan bahwa angkanya karangan. Diganti keterangan biaya yang
 *   memang bersumber: biaya pendaftaran, cakupan daftar ulang, dan tambahan
 *   SPP kelas industri.
 * - Kantor SPMB "Kampus 2 lantai 1", WhatsApp 0812-3456-7890, dan
 *   spmb@smkmutu.sch.id — kontak panitia yang sebenarnya ada di
 *   `admission.registrationDeskContacts`.
 */
/**
 * Dua keterangan biaya yang memang bersumber dikutip dari `admission`, bukan
 * ditulis ulang sebagai angka baru di berkas ini — kalau sekolah memperbarui
 * nominalnya, satu tempat yang berubah.
 */
const registrationFee = admission.requirements.find((r) =>
  r.startsWith("Uang pendaftaran")
);
const industryClassFee = admission.notes.find((n) =>
  n.includes("Kelas Industri")
);

export default function AdmissionsPage() {
  const admissionFaqs = faqs.filter(
    (f) => f.category === "Pendaftaran" || f.category === "Biaya"
  );

  return (
    <>
      <PageHero
        variant="statement"
        eyebrow={`Data resmi terakhir · Tahun ajaran ${admission.academicYear}`}
        title="Seleksi Penerimaan Murid Baru SMK Mutu"
        description="Pendaftaran dilayani di Kampus I dan Kampus II, atau secara online. Panitia SPMB menghubungi setiap pendaftar untuk langkah berikutnya."
        crumbs={[{ label: "Pendaftaran", href: "/admissions" }]}
        image={photos.campusCeremony}
        meta={[
          { label: "Tahun ajaran", value: admission.academicYear },
          { label: "Gelombang", value: `${admission.waves.length} periode` },
          { label: "Lokasi daftar", value: "2 kampus" },
        ]}
        actions={
          <>
            <Link
              href="#formulir"
              className="rounded-full bg-white px-7 py-4 text-[15.5px] font-extrabold text-primary-800 transition-colors duration-150 hover:bg-gold-300"
            >
              Isi formulir sekarang
            </Link>
            <Link
              href="#biaya"
              className="rounded-full border-[1.5px] border-white/42 px-7 py-4 text-[15.5px] font-bold text-white transition-colors duration-150 hover:bg-white/14"
            >
              Lihat keterangan biaya
            </Link>
          </>
        }
      />

      {/* ---------------------------------------------------------------- */}
      {/* JADWAL */}
      <section id="jadwal" className="container-hp py-16 md:py-22">
        <SectionHeading
          eyebrow="Jadwal"
          title={`${admission.waves.length} gelombang pendaftaran`}
          description={`Gelombang di bawah adalah jadwal resmi terakhir yang dipublikasikan sekolah, untuk tahun ajaran ${admission.academicYear}.`}
        />

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {admission.waves.map((wave, i) => (
            <article
              key={wave.name}
              className="rounded-[18px] border border-line bg-white p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow-hp text-[12px] text-slate-blue/80">
                  {wave.name}
                </span>
                <span className="rounded-full bg-mist px-3 py-1 text-[12px] font-extrabold text-primary-900">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="font-sans mt-3.5 text-[clamp(21px,2.3vw,30px)] leading-[1.15] font-normal text-primary-800">
                {wave.period}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 rounded-[18px] border border-line bg-white px-6 py-5 text-[14.5px] leading-[1.65] text-slate-blue">
          <strong className="font-bold text-primary-800">
            Jadwal tahun ajaran berjalan belum diumumkan.
          </strong>{" "}
          Gelombang, syarat, dan keterangan biaya di halaman ini ditampilkan
          apa adanya beserta tahunnya, bukan dinaikkan tanggalnya. Tanggal
          tes, tanggal pengumuman, dan potongan biaya per gelombang belum
          pernah dipublikasikan sekolah. Hubungi panitia SPMB untuk jadwal
          terbaru.
        </p>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* ALUR + SYARAT */}
      <section
        id="alur"
        className="border-y border-line bg-white py-16 md:py-22"
      >
        <div className="container-hp grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Alur Pendaftaran"
              title={`${admissionSteps.length} langkah menuju keluarga SMK Mutu`}
            />
            <ol className="mt-8 grid gap-4">
              {admissionSteps.map((step) => (
                <li
                  key={step.step}
                  className="grid grid-cols-[46px_1fr] items-start gap-4.5 rounded-[18px] border border-line bg-white p-6"
                >
                  <span className="grid size-11.5 place-items-center rounded-xl bg-primary-800 text-[17px] font-extrabold text-white">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-extrabold text-primary-800">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-slate-blue">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="rounded-[20px] bg-mist p-7 md:p-8">
            <h2 className="eyebrow-hp text-[12px] text-slate-blue/85">
              Syarat pendaftaran
            </h2>
            <ul className="mt-4.5 grid gap-3">
              {admission.requirements.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary-900"
                  />
                  <span className="text-[15.5px] leading-[1.55] text-primary-800">
                    {r}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6.5 border-t border-line pt-5.5">
              <h2 className="eyebrow-hp text-[12px] text-slate-blue/85">
                Panitia SPMB
              </h2>
              <div className="mt-4 grid gap-4.5">
                {admission.registrationDeskContacts.map((desk) => (
                  <div key={desk.campus}>
                    <p className="text-[15px] font-bold text-primary-800">
                      {desk.campus}
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.6] text-slate-blue">
                      {desk.address}
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.6] text-slate-blue tabular-nums">
                      {desk.phone} · WA {desk.whatsapp}
                    </p>
                  </div>
                ))}
                <p className="text-[14px] font-semibold text-primary-800">
                  {admission.email}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* BIAYA */}
      <section id="biaya" className="bg-primary-800 py-16 text-white md:py-22">
        <div className="container-hp">
          <SectionHeading
            className="max-w-2xl"
            dark
            eyebrow="Biaya Pendidikan"
            title="Apa yang sudah tercakup, dan apa yang belum diumumkan"
            description="Sekolah belum mempublikasikan rincian nominal biaya pendidikan per tahun ajaran. Yang tercatat resmi adalah biaya pendaftaran dan cakupan daftar ulang di bawah ini."
          />

          <div className="mt-9 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="h-fit rounded-[18px] border border-white/16 bg-primary-700 p-7">
              <h3 className="eyebrow-hp text-gold-300">Biaya pendaftaran</h3>
              <p className="mt-4 text-[16px] leading-[1.65] text-white/85">
                {registrationFee}
              </p>
              {industryClassFee && (
                <p className="mt-3.5 border-t border-white/16 pt-3.5 text-[14.5px] leading-[1.65] text-white/70">
                  {industryClassFee}
                </p>
              )}
            </div>

            <div className="rounded-[18px] border border-white/16 bg-primary-700 p-7">
              <h3 className="eyebrow-hp text-gold-300">
                Tercakup dalam daftar ulang
              </h3>
              <ul className="mt-4 grid gap-3">
                {admission.notes
                  .filter((n) => n !== industryClassFee)
                  .map((note) => (
                    <li key={note} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-300"
                      />
                      <span className="text-[14.5px] leading-[1.6] text-white/80">
                        {note}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <p className="mt-5 text-[13.5px] leading-[1.6] text-white/55">
            Nominal daftar ulang, SPP bulanan, dan biaya asrama per tahun
            ajaran ditetapkan panitia SPMB dan belum dipublikasikan — halaman
            ini tidak menampilkan simulasi angka.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FORMULIR + FAQ */}
      <section id="formulir" className="container-hp py-16 md:py-22">
        <div className="grid gap-11 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div className="rounded-[22px] border border-line bg-white p-7 md:p-10">
            <p className="eyebrow-hp text-gold-600">Formulir Pendaftaran</p>
            <h2 className="font-sans mt-3 text-[24px] leading-[1.14] font-medium tracking-[-0.012em] text-primary-800 md:text-[32px]">
              Data calon murid
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.65] text-slate-blue">
              Isi data awal berikut. Panitia SPMB akan menghubungi Anda untuk
              langkah selanjutnya.
            </p>
            <div className="mt-8">
              <AdmissionForm />
            </div>
          </div>

          <div
            id="faq"
            className="rounded-[20px] border border-line bg-white p-7 md:p-8"
          >
            <p className="eyebrow-hp text-gold-600">Pertanyaan umum</p>
            <h2 className="font-sans mt-3 text-[22px] leading-[1.15] font-medium tracking-[-0.012em] text-primary-800 md:text-[26px]">
              FAQ pendaftaran
            </h2>
            <div className="mt-6">
              <Accordion
                defaultOpen={-1}
                items={admissionFaqs.map((f) => ({
                  title: f.question,
                  content: f.answer,
                }))}
              />
            </div>
            <Link
              href="/faq"
              className="mt-6 inline-block text-[15px] font-bold text-primary-800 transition-colors hover:text-gold-600"
            >
              Lihat seluruh tanya jawab →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
