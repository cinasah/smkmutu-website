import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { founding, leadershipRoster } from "@/lib/data/school-record";
import { photos } from "@/lib/media";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Pimpinan Sekolah",
  description: "Tim kepemimpinan SMK Muhammadiyah 7 Gondanglegi.",
  path: "/about/leadership",
});

/**
 * Seksi "Staf Kepemimpinan" dari `_design_import/Tentang.dc.html` (grid kartu
 * empat kolom) dipindahkan ke halaman ini, bukan ke /about — /about sudah
 * menautkan ke sini, dan menempatkan roster yang sama di dua halaman adalah
 * duplikasi.
 *
 * Kartu desain berisi foto + jabatan + nama. Yang tersedia hanya nama:
 * `leadershipRoster` bersumber dari sitemap profil tim situs sekolah, dan
 * halaman profil masing-masing orang TIDAK terarsip — jabatannya tidak
 * diketahui, dan `school-record.ts` menuliskan larangannya secara eksplisit
 * ("Jangan menebak jabatan siapa pun"). Jadi kartunya dipakai apa adanya
 * dengan slot jabatan diisi status terbuka, bukan tebakan.
 *
 * Cabang `leaders.length > 0` dari versi sebelumnya DIHAPUS, bukan
 * di-restyle: `Leader.image` bertipe `ImageSpec` yang tidak punya field
 * `src`, jadi cabang itu tidak akan pernah bisa merender foto asli tanpa
 * perubahan tipe. Ketika sekolah mengirim nama + jabatan + foto berizin,
 * `types/index.ts` harus diperbarui lebih dulu; menyimpan cabang mati yang
 * merender placeholder hanya menyembunyikan pekerjaan itu.
 */
export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Pimpinan"
        title="Tim yang menjalankan sekolah"
        description="Nama-nama dalam struktur kepemimpinan SMK Muhammadiyah 7 Gondanglegi, dikutip dari profil tim di situs resmi sekolah."
        crumbs={[
          { label: "Tentang", href: "/about" },
          { label: "Pimpinan", href: "/about/leadership" },
        ]}
        meta={[
          { label: "Nama tercatat", value: String(leadershipRoster.length) },
          { label: "Penyelenggara", value: "PCM Gondanglegi" },
        ]}
        image={photos.campusMood}
      />

      <section className="container-hp py-16 md:py-22">
        <SectionHeading
          eyebrow="Staf Kepemimpinan"
          title={`${leadershipRoster.length} nama di struktur kepemimpinan`}
          description="Situs resmi sekolah memuat nama-nama ini, tetapi halaman profil masing-masing belum bisa diakses — jabatannya belum diketahui. Kami menampilkan namanya saja daripada menebak siapa menjabat apa."
        />

        <ul className="mt-9 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {leadershipRoster.map((name) => (
            <li
              key={name}
              className="rounded-[18px] border border-line bg-white px-5.5 py-6"
            >
              <p className="eyebrow-hp text-[11.5px] text-slate-blue/80">
                Jabatan dikonfirmasi
              </p>
              <p className="mt-2 text-[16.5px] leading-[1.3] font-extrabold text-primary-800">
                {name}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-9 rounded-[18px] border border-line bg-white p-7">
          <p className="eyebrow-hp text-[11.5px] text-slate-blue/80">
            Badan penyelenggara
          </p>
          <p className="mt-2.5 text-[16.5px] leading-[1.5] font-bold text-primary-800">
            {founding.initiator}
          </p>
          <p className="mt-4 border-t border-line pt-4 text-[14.5px] leading-[1.65] text-slate-blue">
            Bagan struktur organisasi sekolah — garis koordinasi dari badan
            penyelenggara ke kepala sekolah, wakil kepala, dan ketua
            konsentrasi keahlian — belum dikonfirmasi sekolah, jadi belum
            ditampilkan.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Ingin berdiskusi dengan tim kami?"
        description="Panitia SPMB terbuka untuk berdialog tentang pendidikan putra-putri Anda."
      />
    </>
  );
}
