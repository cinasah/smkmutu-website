import Image from "next/image";
import Link from "next/link";
import { achievements } from "@/lib/data/achievements";
import { photos } from "@/lib/media";

/**
 * SECTION 7 — PRESTASI. Rebuilt against Home.dc.html's dark band (ruled
 * card list + 2×2 photo grid), swapped from the previous full data table.
 *
 * Design's own four achievement rows ("Juara Umum Pameran Teknologi SMK
 * se-Indonesia — Kemendikbud RI & Kemenpora RI", "Teladan Nasional Energi
 * Prakarsa — Presiden RI", "SMK Rujukan Nasional", "SMK Model Tingkat
 * Nasional") do NOT appear in `lib/data/achievements.ts`. That file's own
 * header note explains why: eight fabricated achievements were removed and
 * replaced with only what's publicly reported and sourced. Only the IISRO
 * 2013 gold medal overlaps between the two lists — kept, because it's the
 * one entry that's actually real. Everything below comes from the
 * verified file, not the design script.
 */
export function AchievementsSection() {
  const featured = achievements.slice(0, 5);

  return (
    <section className="band-navy">
      <div className="reveal container-hp grid gap-12 py-16 md:grid-cols-[5fr_7fr] md:items-center md:py-24">
        <div>
          <p className="eyebrow-hp text-champagne">Prestasi</p>
          <h2 className="font-display mt-3.5 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-white md:text-[36px]">
            Diakui nasional, menembus internasional
          </h2>

          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/14">
            {featured.map((a) => (
              <div
                key={a.title}
                className="grid grid-cols-[3.2rem_1fr] items-center gap-4.5 bg-navy-700 px-5.5 py-5"
              >
                <span className="font-display text-[22px] font-bold text-champagne">
                  {a.year}
                </span>
                <span>
                  <span className="block text-[15.5px] leading-snug font-bold text-white">
                    {a.title}
                  </span>
                  <span className="mt-1 block text-[13px] text-white/60">
                    {a.student} · {a.level}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/achievements"
            className="mt-6 inline-block font-bold text-champagne transition-colors hover:text-white"
          >
            Semua prestasi siswa →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="relative h-64 w-full overflow-hidden rounded-2xl">
            <Image
              src={photos.robotThailand.src}
              alt={photos.robotThailand.alt}
              fill
              sizes="(min-width: 768px) 28vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-9 h-64 w-full overflow-hidden rounded-2xl">
            <Image
              src={photos.achievements.src}
              alt={photos.achievements.alt}
              fill
              sizes="(min-width: 768px) 28vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-44 w-full overflow-hidden rounded-2xl">
            <Image
              src={photos.lksBodyRepair.src}
              alt={photos.lksBodyRepair.alt}
              fill
              sizes="(min-width: 768px) 28vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-9 h-44 w-full overflow-hidden rounded-2xl">
            <Image
              src={photos.literacyOjk.src}
              alt={photos.literacyOjk.alt}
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
