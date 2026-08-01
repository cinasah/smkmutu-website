import Image from "next/image";
import Link from "next/link";
import { achievements } from "@/lib/data/achievements";
import { photos } from "@/lib/media";

/**
 * SECTION 7 — PRESTASI.
 *
 * Redesain 31 Jul 2026 (klien: "hapus tabel tahun-tahun, tidak perlu ada
 * tahun segini ada ini itu"). Versi sebelumnya mendaftar 5 prestasi satu
 * per satu dengan badge tahun — persis pola "tabel tahun" yang keberatan.
 * Diganti dua angka ringkas (total tercatat, jumlah tingkat internasional)
 * plus SATU capaian tertinggi disebut dalam kalimat, bukan daftar. Rincian
 * lengkap per tahun tetap ada — di `/achievements`, halaman yang memang
 * dirancang untuk itu — beranda cuma perlu buktikan klaimnya, bukan
 * mengulang seluruh isinya.
 *
 * Foto dikurangi dari 4 jadi 2 (klien: "semua halaman terlalu banyak
 * elemen card" — grid foto kecil berbingkai bulat kena hitungan itu juga).
 * `lksBodyRepair`/`literacyOjk` tetap ada di halaman /achievements, cuma
 * tidak diulang di teaser beranda ini.
 */
const internationalCount = achievements.filter(
  (a) => a.scope === "Internasional"
).length;

export function AchievementsSection() {
  return (
    <section className="band-navy">
      <div className="reveal container-hp grid gap-12 py-16 md:grid-cols-[5fr_7fr] md:items-center md:py-24">
        <div>
          <p className="eyebrow-hp text-champagne">Prestasi</p>
          <h2 className="font-display mt-3.5 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-white md:text-[36px]">
            Diakui nasional, menembus internasional
          </h2>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-white/70">
            Termasuk medali emas International Islamic School Robotic
            Olympiad (IISRO) oleh tim robotik sekolah.
          </p>

          <div className="mt-8 flex gap-9">
            <div>
              <div className="font-display text-[34px] leading-none font-medium text-white">
                {achievements.length}
              </div>
              <div className="mt-1.5 text-[12.5px] font-semibold text-white/55">
                Prestasi tercatat
              </div>
            </div>
            <div>
              <div className="font-display text-[34px] leading-none font-medium text-white">
                {internationalCount}
              </div>
              <div className="mt-1.5 text-[12.5px] font-semibold text-white/55">
                Tingkat internasional
              </div>
            </div>
          </div>

          <Link
            href="/achievements"
            className="mt-7 inline-block font-bold text-champagne transition-colors hover:text-white"
          >
            Semua prestasi siswa →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="relative h-72 w-full overflow-hidden rounded-2xl">
            <Image
              src={photos.robotThailand.src}
              alt={photos.robotThailand.alt}
              fill
              sizes="(min-width: 768px) 28vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-9 h-72 w-full overflow-hidden rounded-2xl">
            <Image
              src={photos.achievements.src}
              alt={photos.achievements.alt}
              fill
              sizes="(min-width: 768px) 28vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
