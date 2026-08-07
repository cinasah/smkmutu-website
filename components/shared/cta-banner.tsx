import Link from "next/link";
import { majors } from "@/lib/data/majors";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

/**
 * Pita penutup halaman. Dibangun ulang dari seksi penutup `Program.dc.html`
 * (baris ~239-250): panel `#F1F3F8` ber-radius 22px, judul Newsreader 32px di
 * kiri, dua tombol pil di kanan — navy berisian sebagai aksi utama, putih
 * bergaris sebagai aksi sekunder.
 *
 * Versi sebelumnya sengaja MENOLAK tombol pil dan memakai satu tautan
 * bergaris bawah di tengah kekosongan; alasannya masuk akal untuk sistem
 * editorial lama, tapi sistem itu sudah tidak dipakai beranda dan kini juga
 * tidak dipakai halaman dalam. Menahannya berarti dasar 14 halaman tetap
 * terlihat seperti situs yang berbeda dari beranda — persis keluhan klien
 * yang sedang diperbaiki.
 *
 * Tombol kedua desain menunjuk "Info PKL" (Layanan.dc.html#pkl); di sini ia
 * menunjuk /jurusan, satu-satunya tujuan sekunder yang pasti ada di setiap
 * halaman pemakai komponen ini dan relevan untuk semua (jumlah jurusan
 * diambil dinamis dari lib/data/majors.ts, bukan angka tetap).
 */
export function CtaBanner({
  title = "Penerimaan peserta didik baru dibuka setiap tahun ajaran.",
  description = "Informasi jalur, persyaratan, dan alur pendaftaran tersedia di halaman SPMB.",
}: CtaBannerProps) {
  return (
    <section className="container-hp py-16 md:py-24" aria-labelledby="spmb-title">
      <div className="flex flex-wrap items-center justify-between gap-7 rounded-[22px] bg-mist p-8 md:p-11">
        <div className="max-w-xl">
          <h2
            id="spmb-title"
            className="font-sans text-[24px] leading-[1.14] font-medium tracking-[-0.012em] text-primary-800 md:text-[32px]"
          >
            {title}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-slate-blue md:text-[16.5px]">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admissions"
            className="rounded-full bg-primary-800 px-6.5 py-3.5 text-[15.5px] font-extrabold text-white transition-colors duration-150 hover:bg-primary-900"
          >
            Daftar SPMB
          </Link>
          <Link
            href="/jurusan"
            className="rounded-full border border-line bg-white px-6.5 py-3.5 text-[15.5px] font-bold text-primary-800 transition-colors duration-150 hover:border-primary-800"
          >
            Lihat {majors.length} jurusan
          </Link>
        </div>
      </div>
    </section>
  );
}
