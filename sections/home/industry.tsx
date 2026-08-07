import Image from "next/image";
import { industryClasses } from "@/lib/data/school-record";
import { industryLogos, photos } from "@/lib/media";

/**
 * SECTION — KELAS INDUSTRI. Band navy full-bleed.
 *
 * KELAS INDUSTRI (school-record.ts, snapshot 2026-02-02) — kemitraan
 * KURIKULUM, terikat jurusan tertentu, berlaku sekarang. Klaim terkuat
 * yang dimiliki sekolah soal industri.
 *
 * Perombakan 30 Jul 2026 (klien: "bagian biru … layout maupun bentuk tabel
 * list kurang enak dipandang"). Versi sebelumnya menaruh logo sebagai baris
 * mengambang ber-caption mungil, lalu `<table>` telanjang bergaris rambut di
 * atas navy — warisan sistem editorial lama, dan memang keras dilihat: garis
 * tipis di atas bidang gelap jadi berkedip, sementara logo tanpa wadah
 * tampak melayang tak beraturan karena tinggi optisnya berbeda-beda.
 *
 * Sekarang memakai idiom kartu yang sama dengan section Prestasi
 * (achievements.tsx): kartu `bg-primary-700` ber-radius, dipisah celah 1px lewat
 * `gap-px` di atas `bg-white/14` — pemisah tetap terbaca tanpa satu pun
 * garis rambut. Logo dapat wadah bertinggi tetap sehingga sejajar rapi
 * meski rasio berkasnya beragam.
 *
 * 31 Jul 2026 (klien: "untuk catatan industri hapus saja" + "terlalu banyak
 * elemen card"): register kedua — "Catatan Industri 2016–2023"
 * (`industryMentions`, arsip berita historis: rekrutmen/PKL/kuliah tamu,
 * status kini belum dikonfirmasi) — DIHAPUS dari section ini. Datanya sendiri
 * (`lib/data/industry.ts`) tidak dihapus — masih sourced dan masih dipakai di
 * `/layanan` — cuma berhenti dirender berulang sebagai daftar kartu bertahun
 * di beranda. Section ini sekarang murni kemitraan kelas industri yang
 * berjalan sekarang, satu register, bukan dua.
 *
 * Band photo (30 Jul 2026): `band-navy` (warna solid) diganti foto
 * `background-attachment: fixed` — treatment yang sama dengan cta-photo.tsx,
 * dipindah ke sini dari percobaan sebelumnya di stats.tsx atas permintaan
 * klien. `photos.practiceTab` (siswa Teknik Alat Berat) dipakai karena
 * temanya cocok langsung dengan "kelas industri", dan rasio panoramanya
 * (2.34:1) pas untuk band lebar penuh. Layer foto adalah div `aria-hidden`
 * terpisah, BUKAN pembungkus konten asli — meletakkan `role="img"` pada div
 * yang juga berisi heading/kartu/link akan menyembunyikan elemen interaktif
 * itu dari assistive tech (lihat catatan yang sama di cta-photo.tsx).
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
      className="relative overflow-hidden py-16 md:py-24"
      data-surface="dark"
      aria-labelledby="industri-title"
    >
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${photos.practiceTab.src})` }}
        className="absolute inset-0 bg-fixed bg-cover bg-center"
      />
      <div className="absolute inset-0 bg-primary-800/88" />
      <div className="reveal container-hp relative">
        <p className="eyebrow-hp text-gold-300">Kelas industri</p>
        <h2
          id="industri-title"
          className="font-sans mt-3.5 max-w-2xl text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-white md:text-[36px]"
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
              className="flex flex-col justify-between gap-6 rounded-2xl bg-primary-700 px-6 py-7"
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
      </div>
    </section>
  );
}
