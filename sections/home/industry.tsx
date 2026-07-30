import Image from "next/image";
import { industryMentions } from "@/lib/data/industry";
import { industryClasses } from "@/lib/data/school-record";
import { industryLogos } from "@/lib/media";

/**
 * SECTION — KELAS INDUSTRI. Band navy full-bleed.
 *
 * Data sekolah punya DUA jenis hubungan industri yang berbeda, dan keduanya
 * tidak boleh dicampur jadi satu grid logo:
 *
 *   1. KELAS INDUSTRI (school-record.ts, snapshot 2026-02-02) — kemitraan
 *      KURIKULUM, terikat jurusan tertentu, berlaku sekarang. Klaim terkuat
 *      yang dimiliki sekolah.
 *   2. CATATAN INDUSTRI (industry.ts, arsip berita 2016–2023) — peristiwa
 *      rekrutmen/PKL/kuliah tamu, HISTORIS, status kini belum dikonfirmasi.
 *
 * Pemisahan itu tuntutan kejujuran data, bukan pilihan estetis.
 *
 * Perombakan 30 Jul 2026 (klien: "bagian biru … layout maupun bentuk tabel
 * list kurang enak dipandang"). Versi sebelumnya menaruh logo sebagai baris
 * mengambang ber-caption mungil, lalu `<table>` telanjang bergaris rambut di
 * atas navy — warisan sistem editorial lama, dan memang keras dilihat: garis
 * tipis di atas bidang gelap jadi berkedip, sementara logo tanpa wadah
 * tampak melayang tak beraturan karena tinggi optisnya berbeda-beda.
 *
 * Sekarang keduanya memakai idiom kartu yang sama dengan section Prestasi
 * (achievements.tsx): kartu `bg-navy-700` ber-radius, dipisah celah 1px lewat
 * `gap-px` di atas `bg-white/14` — pemisah tetap terbaca tanpa satu pun
 * garis rambut. Logo dapat wadah bertinggi tetap sehingga sejajar rapi
 * meski rasio berkasnya beragam.
 *
 * Isi TIDAK berubah — masih dua register yang sama, dari sumber yang sama.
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
      className="band-navy py-16 md:py-24"
      data-surface="dark"
      aria-labelledby="industri-title"
    >
      <div className="reveal container-hp">
        <p className="eyebrow-hp text-champagne">Kelas industri</p>
        <h2
          id="industri-title"
          className="font-display mt-3.5 max-w-2xl text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-white md:text-[36px]"
        >
          Kurikulum yang disusun bersama industri, di dalam sekolah.
        </h2>

        {/* Kartu logo. DUA batas sekaligus — `max-h-12` DAN `max-w-[140px]` —
            bukan tinggi optis saja. Alasannya: rasio berkas di sini terentang
            dari 2,3 (emblem United Tractors) sampai 6,5 (wordmark Panasonic).
            Menyamakan tinggi saja membuat wordmark melebar sampai 140-an px
            sementara emblem berhenti di 80-an, dan di dalam kartu terpisah —
            beda dengan baris rapat versi lama — ketimpangan lebar itulah yang
            terbaca sebagai "logo yang satu jauh lebih besar". Dengan dua batas,
            wordmark mentok lebarnya (tinggi ±22px) dan emblem mentok tingginya
            (lebar ±110px), sehingga bobot optisnya setara.
            Ukuran intrinsik dikirim 3× lipat supaya Next menyiapkan berkas
            yang cukup tajam saat lambang bertinggi rendah diperbesar sampai
            batas 48px — tanpa itu, emblem kecil tampak buram.
            Monokrom putih, bukan grayscale: grayscale adalah desaturasi
            setengah jalan yang berakhir seperti logo-wall murahan. Lambang
            ber-`monoSrc` memakai berkas reversed-nya sendiri; sisanya cukup
            `brightness(0) invert(1)`. */}
        <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <li
              key={p.partner}
              className="flex flex-col justify-between gap-6 rounded-2xl bg-navy-700 px-6 py-7"
            >
              <span className="flex h-12 items-center">
                {p.logo ? (
                  <Image
                    src={p.logo.monoSrc ?? p.logo.src}
                    alt={p.partner}
                    height={p.logo.opticalHeight * 3}
                    width={Math.round(p.logo.opticalHeight * 3 * p.logo.ratio)}
                    className={
                      p.logo.monoSrc
                        ? "h-auto max-h-12 w-auto max-w-[140px] object-contain"
                        : "h-auto max-h-12 w-auto max-w-[140px] object-contain brightness-0 invert"
                    }
                  />
                ) : (
                  // TODO(aset): lambang resmi belum ada untuk mitra ini.
                  // Wordmark tipografis lebih jujur daripada logo tebakan.
                  <span className="text-[17px] font-bold text-white">
                    {p.partner}
                  </span>
                )}
              </span>
              <span className="text-[13.5px] leading-relaxed text-white/60">
                {p.majors.length > 0 ? p.majors.join(" · ") : "Lintas jurusan"}
              </span>
            </li>
          ))}
        </ul>

        {/* Register kedua: historis, bertahun, dibedakan dari kartu di atasnya
            oleh jarak dan oleh penegasan tertulis bahwa ini riwayat. */}
        <div className="mt-14 md:mt-20">
          <p className="eyebrow-hp text-white/60">Catatan industri 2016–2023</p>
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-white/60">
            Riwayat, bukan daftar mitra aktif. Nama di bawah dikutip dari
            pemberitaan resmi sekolah pada tahun yang tercantum; status kerja
            sama saat ini sedang dikonfirmasi ulang.
          </p>

          <ul className="mt-7 grid gap-px overflow-hidden rounded-2xl bg-white/14">
            {industryMentions.map((m) => (
              <li
                key={m.company}
                className="grid grid-cols-[3.2rem_1fr] items-center gap-4.5 bg-navy-700 px-5.5 py-5"
              >
                <span className="font-display text-[22px] font-bold text-champagne">
                  {m.year}
                </span>
                <span>
                  <span className="block text-[15.5px] leading-snug font-bold text-white">
                    {m.company}
                  </span>
                  <span className="mt-1 block text-[13px] text-white/60">
                    {m.relationship}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
