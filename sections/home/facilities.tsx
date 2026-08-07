import Image from "next/image";
import Link from "next/link";
import { VideoFacade } from "@/components/shared/video-facade";
import { facilityInventory } from "@/lib/data/school-record";
import { photos, videos } from "@/lib/media";

/**
 * SECTION 6 — FACILITIES, "Inventaris full-bleed". docs/ART_DIRECTION.md §3.
 *
 * Dua gerakan: panorama selebar layar, lalu dua daftar panjang.
 *
 * 29 ruang praktik (16 di Kampus I + 13 di Kampus II) adalah angka
 * mengesankan yang versi sebelumnya SEMBUNYIKAN — ia hanya menampilkan 10
 * nama pertama, di atas foto, di balik gradien. Sebagai dua daftar penuh,
 * panjangnya sendiri yang jadi pernyataan skala.
 *
 * Gradien `from-primary-950/95` dibuang: itu scrim, dan scrim dilarang
 * (§2.5 aturan 4). Konsekuensinya teks tidak bisa lagi menumpang di atas
 * foto — jadi ia turun ke bawahnya, sama seperti Hero. Fotonya utuh.
 *
 * `practiceTab` dipilih menggantikan `practiceTkr`: rasio aslinya 2,34:1,
 * satu-satunya aset di arsip yang memang panorama, dan isinya (alat berat,
 * helm putih) adalah bingkai paling "institut teknik" yang sekolah punya.
 */
export function FacilitiesSection() {
  const { campusI, campusII } = facilityInventory;
  const total = campusI.spaces.length + campusII.spaces.length;

  // Video profil terbaru di kanal resmi sekolah.
  const profile = videos[2];

  return (
    <section aria-labelledby="fasilitas-title">
      {/* (a) Panorama full-bleed. Tanpa overlay, tanpa teks di atasnya. */}
      <figure>
        <div className="relative aspect-16/9 w-full sm:aspect-[2.34/1]">
          <Image
            src={photos.practiceTab.src}
            alt={photos.practiceTab.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="container-site photo-caption mt-3">
          Praktik Teknik Alat Berat — Kampus I, Graha Teknologi
        </figcaption>
      </figure>

      {/* (b) Inventaris: dua kolom, daftar bergaris, tanpa ikon. */}
      <div className="container-site pad-tight">
        <div className="grid-12">
          <div className="col-span-4 md:col-span-10 md:col-start-2">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-slate-blue">
                  Bengkel &amp; laboratorium
                </p>
                <h2 id="fasilitas-title" className="heading-1 mt-4 text-ink">
                  {total} ruang praktik, dua kampus.
                </h2>
              </div>
              <Link
                href="/facilities"
                className="border-b border-gold-700 pb-1 text-sm font-semibold text-ink transition-colors hover:text-primary-800"
              >
                Seluruh fasilitas
              </Link>
            </div>

            <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {[campusI, campusII].map((campus, i) => (
                <div key={campus.building}>
                  <h3 className="heading-3 text-ink">{campus.building}</h3>
                  <p className="eyebrow mt-2 text-slate-blue">
                    Kampus {i === 0 ? "I" : "II"} ·{" "}
                    {String(campus.spaces.length).padStart(2, "0")} ruang
                  </p>
                  <ul className="mt-6">
                    {campus.spaces.map((space) => (
                      <li
                        key={space}
                        className="rail-meta border-t border-line py-2.5 text-ink last:border-b"
                      >
                        {space}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Video profil — facade, bukan iframe langsung. */}
            <div className="mt-16 md:mt-20">
              <p className="eyebrow text-slate-blue">Profil sekolah</p>
              <div className="mt-5">
                <VideoFacade
                  id={profile.id}
                  title={profile.title}
                  poster={photos.titanium}
                  caption="Video profil resmi — kanal YouTube SMK Mutu Gondanglegi"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
