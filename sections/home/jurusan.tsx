import Image from "next/image";
import Link from "next/link";
import { MediaFrame } from "@/components/shared/media-frame";
import { majors } from "@/lib/data/majors";
import { photos } from "@/lib/media";

/**
 * SECTION 5 — JURUSAN. Rebuilt against Home.dc.html's featured-six card
 * grid — a real structural departure from the previous ruled-list-of-14
 * (design.md's "Semua kartu dilarang" rule no longer applies to the
 * homepage; see the note at the top of design.md).
 *
 * Card copy in the design ("Engine, chasis, dan kelistrikan mobil di
 * bengkel standar industri…") is invented procedural detail — every major
 * in `lib/data/majors.ts` has `detail.verification.status === "pending"`
 * with an EMPTY summary, precisely because the school hasn't confirmed that
 * level of detail yet. Cards below drop the invented description line and
 * keep only what's real: the official name, code, and a field label (an
 * editorial grouping for layout, not a claimed official taxonomy).
 *
 * Photos: only Teknik Kendaraan Ringan and Teknik Alat Berat have real
 * practicum photos in `lib/media.ts`. The other four featured majors use
 * the existing honest "media pending" panel instead of an unrelated stock
 * photo standing in for a workshop that hasn't been photographed yet.
 */
const FIELD_LABELS: Record<string, string> = {
  "teknik-kendaraan-ringan": "Teknologi & Rekayasa",
  "teknik-alat-berat": "Teknologi & Rekayasa",
  "teknik-komputer-jaringan-dan-telekomunikasi": "Informatika",
  "desain-komunikasi-visual": "Informatika",
  "asisten-keperawatan": "Kesehatan",
  "farmasi-klinis-dan-komunitas": "Kesehatan",
};

const featuredSlugs = Object.keys(FIELD_LABELS);

const featured = featuredSlugs
  .map((slug) => majors.find((m) => m.slug === slug))
  .filter((m): m is NonNullable<typeof m> => Boolean(m));

const REAL_PHOTOS: Record<string, (typeof photos)[keyof typeof photos]> = {
  "teknik-kendaraan-ringan": photos.practiceTkr,
  "teknik-alat-berat": photos.practiceTab,
};

export function JurusanSection() {
  return (
    <section className="pad-normal border-t border-line bg-white">
      <div className="container-hp">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-xl">
            <p className="eyebrow-hp text-bronze">Program Keahlian</p>
            <h2 className="font-display mt-3.5 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-navy-900 md:text-[36px]">
              Jurusan unggulan
            </h2>
          </div>
          <Link
            href="/jurusan"
            className="text-[15px] font-bold text-navy-900 transition-colors hover:text-bronze"
          >
            Lihat {majors.length} jurusan →
          </Link>
        </div>

        <div className="reveal-stagger mt-9 grid gap-5 md:grid-cols-3">
          {featured.map((m) => {
            const photo = REAL_PHOTOS[m.slug];
            return (
              <Link
                key={m.slug}
                href={`/jurusan/${m.slug}`}
                className="group block overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow,border-color] duration-250 ease-out hover:-translate-y-1 hover:border-navy-900/15 hover:shadow-[0_22px_40px_-16px_rgba(16,26,69,0.26)]"
              >
                {photo ? (
                  <div className="relative aspect-3/2 w-full overflow-hidden">
                    {/* Foto membesar 1,04 saat kartunya di-hover — cukup untuk
                        terasa merespons, belum cukup untuk melunakkan detail.
                        Durasinya (500ms) sengaja jauh lebih lambat daripada
                        angkatan kartunya (250ms) supaya keduanya tidak
                        bergerak seirama dan terbaca seperti satu lompatan. */}
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                ) : (
                  <MediaFrame ratio="editorial" caption={`Foto praktik ${m.name} menyusul`} />
                )}
                <div className="p-5.5">
                  <div className="eyebrow-hp text-[11.5px] text-bronze">
                    {FIELD_LABELS[m.slug]}
                  </div>
                  <div className="mt-2 text-[18px] leading-tight font-extrabold text-navy-900 transition-colors duration-200 group-hover:text-bronze">
                    {m.name}
                  </div>
                  <div className="mt-2 text-[13px] font-semibold tracking-wide text-slate-blue">
                    Kode {m.code}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
