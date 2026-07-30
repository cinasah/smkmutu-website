import Image from "next/image";
import { industryMentions } from "@/lib/data/industry";
import { industryClasses } from "@/lib/data/school-record";
import { industryLogos } from "@/lib/media";

/**
 * SECTION 3 — INDUSTRY PARTNERS, "Strip bukti". docs/ART_DIRECTION.md §3.
 *
 * Band gelap full-bleed. Bukti disajikan di atas bidang gelap sebagaimana
 * piagam atau plakat.
 *
 * Perubahan faktual paling penting di section ini: data kita punya DUA jenis
 * hubungan industri yang berbeda, dan versi sebelumnya mencampurnya jadi satu
 * grid logo.
 *
 *   1. KELAS INDUSTRI (school-record.ts, snapshot 2026-02-02) — kemitraan
 *      KURIKULUM, terikat jurusan tertentu, berlaku sekarang. Ini klaim
 *      terkuat yang dimiliki sekolah. → baris logo.
 *   2. CATATAN INDUSTRI (industry.ts, arsip berita 2016–2023) — peristiwa
 *      rekrutmen/PKL/kuliah tamu, HISTORIS. → tabel berkolom tahun.
 *
 * Memisahkannya adalah tuntutan kejujuran data, dan kebetulan menghasilkan
 * komposisi yang lebih baik: satu section, dua register, dua arah baca
 * (horizontal lalu vertikal).
 *
 * Tiap logo diberi caption jurusan yang terikat. Logo tanpa keterangan adalah
 * dekorasi; logo dengan keterangan adalah bukti.
 *
 * Redesign beranda (30 Jul 2026): dipindah dari token `band-dark`/`gold-*`
 * (sistem lama, masih dipakai halaman lain) ke `band-navy`/`champagne`/
 * `bronze` (palet baru beranda). Isinya TIDAK berubah — masih dua register
 * yang sama (kelas industri berjalan vs catatan historis). "HPI Agro" kini
 * punya lambang resmi (bundel desain 30 Jul 2026), jadi baris logo kelas
 * industri lengkap tujuh dari tujuh mitra.
 */
export function IndustryPartnersSection() {
  // Gabungkan daftar kelas industri dengan berkas logo yang tersedia.
  // Mitra tanpa logo resmi tetap tampil — sebagai wordmark, bukan dihapus.
  const partners = industryClasses.map((ic) => ({
    ...ic,
    logo: industryLogos.find((l) => l.partner === ic.partner) ?? null,
  }));

  return (
    <section
      className="band-navy pad-tight pb-16 md:pb-24"
      data-surface="dark"
      aria-labelledby="industri-title"
    >
      <div className="container-hp">
        <p className="eyebrow-hp text-champagne">Kelas industri</p>
        <h2
          id="industri-title"
          className="font-display mt-4 max-w-2xl text-[24px] leading-[1.2] font-medium text-white md:text-[32px]"
        >
          Kurikulum yang disusun bersama industri, di dalam sekolah.
        </h2>

        {/* Baris logo. Disejajarkan pada cap height optis lewat
            `opticalHeight` per berkas (lib/media.ts), bukan pada bounding box.
            Monokrom putih, bukan grayscale — grayscale adalah desaturasi
            setengah jalan, tampilan logo-wall murahan yang dilarang §2.6.
            Lambang yang punya `monoSrc` memakai berkas reversed-nya sendiri;
            selebihnya cukup `brightness(0) invert(1)`. Alasan lengkap ada di
            komentar `monoSrc` pada lib/media.ts. */}
        <ul className="mt-12 flex flex-wrap items-end gap-x-14 gap-y-12 md:mt-16 md:gap-x-20">
          {partners.map((p) => (
            <li key={p.partner} className="max-w-45">
              {p.logo ? (
                <Image
                  src={p.logo.monoSrc ?? p.logo.src}
                  alt={p.partner}
                  height={p.logo.opticalHeight}
                  width={Math.round(p.logo.opticalHeight * p.logo.ratio)}
                  className={p.logo.monoSrc ? undefined : "brightness-0 invert"}
                />
              ) : (
                // TODO(aset): lambang resmi belum ada untuk mitra ini.
                // Wordmark tipografis lebih jujur daripada logo tebakan.
                <span className="block font-mono text-base font-medium tracking-tight text-white">
                  {p.partner}
                </span>
              )}
              <p className="photo-caption mt-4 text-white/55">
                {p.majors.length > 0 ? p.majors.join(" · ") : "Lintas jurusan"}
              </p>
            </li>
          ))}
        </ul>

        {/* Register kedua: historis, bertahun, jelas dibedakan dari baris di
            atasnya oleh rule dan oleh arah baca yang berubah jadi vertikal. */}
        <div className="mt-16 border-t border-white/15 pt-10 md:mt-24">
          <p className="eyebrow-hp text-white/60">Catatan industri 2016–2023</p>
          <p className="body-sm measure mt-4 text-white/60">
            Riwayat, bukan daftar mitra aktif. Nama di bawah dikutip dari
            pemberitaan resmi sekolah pada tahun yang tercantum; status kerja
            sama saat ini sedang dikonfirmasi ulang.
          </p>

          <table className="mt-8 w-full text-left">
            <caption className="sr-only">
              Riwayat kerja sama industri SMK Mutu, 2016–2023
            </caption>
            <thead>
              <tr className="border-b border-white/15">
                <th scope="col" className="eyebrow-hp py-3 pr-6 text-[11px] text-white/60">
                  Tahun
                </th>
                <th scope="col" className="eyebrow-hp py-3 pr-6 text-[11px] text-white/60">
                  Perusahaan
                </th>
                <th scope="col" className="eyebrow-hp py-3 text-[11px] text-white/60">
                  Bentuk
                </th>
              </tr>
            </thead>
            <tbody>
              {industryMentions.map((m) => (
                <tr key={m.company} className="border-b border-white/10">
                  <td className="num-tabular py-4 pr-6 align-top text-sm whitespace-nowrap text-champagne">
                    {m.year}
                  </td>
                  <td className="py-4 pr-6 align-top text-sm text-white">
                    {m.company}
                  </td>
                  <td className="py-4 align-top text-sm text-white/60">
                    {m.relationship}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
