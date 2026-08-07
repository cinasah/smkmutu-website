import Link from "next/link";
import { JurusanCard } from "@/sections/home/jurusan-card";
import { majors } from "@/lib/data/majors";
import { photos, videos } from "@/lib/media";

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
 *
 * Hover/press preview (klien 31 Jul 2026, "kartunya membesar lalu memutar
 * potongan video"): `JurusanCard` (client component) scales the whole card
 * and, only where a video actually exists for that exact jurusan in
 * `lib/media.ts videos` (title matched by hand below, not guessed), plays
 * an ~8s muted loop after a hover-intent delay. Two of six have real
 * footage — Keperawatan and Farmasi. The other four keep the same
 * scale/lift motion without a fabricated video standing in for one that
 * was never filmed.
 */
const REAL_VIDEOS: Record<string, string> = {
  "asisten-keperawatan": videos.find((v) => v.title.includes("Keperawatan"))!.id,
  "farmasi-klinis-dan-komunitas": videos.find((v) => v.title.includes("Farmasi"))!.id,
};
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
            <p className="eyebrow-hp text-gold-600">Program Keahlian</p>
            <h2 className="font-sans mt-3.5 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-primary-800 md:text-[36px]">
              Jurusan unggulan
            </h2>
          </div>
          <Link
            href="/jurusan"
            className="text-[15px] font-bold text-primary-800 transition-colors hover:text-gold-600"
          >
            Lihat {majors.length} jurusan →
          </Link>
        </div>

        <div className="reveal-stagger mt-9 grid gap-5 md:grid-cols-3">
          {featured.map((m) => (
            <JurusanCard
              key={m.slug}
              slug={m.slug}
              name={m.name}
              code={m.code}
              fieldLabel={FIELD_LABELS[m.slug]}
              photo={REAL_PHOTOS[m.slug]}
              videoId={REAL_VIDEOS[m.slug]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
