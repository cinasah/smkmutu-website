import Image from "next/image";
import Link from "next/link";
import { extracurriculars } from "@/lib/data/school-record";
import { photos } from "@/lib/media";

/**
 * SECTION 7 — STUDENT ACTIVITIES, "Contact sheet". docs/ART_DIRECTION.md §3.
 *
 * Satu-satunya section yang sengaja tidak rapi. Di sinilah ketidakteraturan
 * LAYAK — kehidupan siswa memang tidak teratur. Semua section lain
 * berdisiplin, dan itulah yang membuat yang satu ini bisa longgar tanpa
 * terlihat berantakan.
 *
 * Judul diletakkan DI DALAM slot ubin kosong, bukan berdiri di atas mosaik.
 *
 * Keragaman ubin datang dari SPAN yang berbeda-beda, bukan dari memaksa crop.
 * Art direction meminta satu ubin 4:5 tegak; tidak ada foto kegiatan
 * berorientasi potret di arsip, dan memotong foto 3:2 jadi 4:5 akan memenggal
 * barisan upacara. Rasio asli tiap foto dihormati.
 * TODO(aset E5–E10): 26 ekstrakurikuler, nol foto. Satu ubin tegak 4:5
 * (tahfidz atau bela diri) akan melengkapi mosaik ini.
 *
 * Dibuang: kartu jenjang berikon `GraduationCap` (dua kartu bergaris dengan
 * kotak ikon biru — pola template), dan tombol "Jadwalkan Kunjungan Kampus"
 * yang mengulang ajakan yang sudah dipegang Section SPMB.
 */
export function StudentActivitiesSection() {
  const total = extracurriculars.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section className="bg-mist pad-normal" aria-labelledby="kegiatan-title">
      <div className="container-site">
        {/* Mosaik: empat ubin, empat lebar berbeda, judul di slot kelima. */}
        <div className="grid-12 gap-y-8">
          <figure className="col-span-4 md:col-span-5">
            <div className="relative aspect-3/2 w-full">
              <Image
                src={photos.studentsCorridor.src}
                alt={photos.studentsCorridor.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Koridor kampus, antar jam praktik
            </figcaption>
          </figure>

          {/* Slot judul — ubin tanpa gambar. */}
          <div className="col-span-4 md:col-span-3 md:self-end md:pb-10">
            <p className="eyebrow text-slate-blue">Kegiatan siswa</p>
            <h2 id="kegiatan-title" className="heading-1 mt-4 text-ink">
              {total} Ekstrakurikuler
            </h2>
          </div>

          <figure className="col-span-4 md:col-span-4 md:mt-16">
            <div className="relative aspect-4/3 w-full">
              <Image
                src={photos.awardCeremony.src}
                alt={photos.awardCeremony.alt}
                fill
                sizes="(min-width: 768px) 32vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Penyerahan penghargaan di aula sekolah
            </figcaption>
          </figure>

          <figure className="col-span-4 md:col-span-7 md:col-start-2">
            <div className="relative aspect-3/2 w-full">
              <Image
                src={photos.campusCeremony.src}
                alt={photos.campusCeremony.alt}
                fill
                sizes="(min-width: 768px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Upacara di halaman The Titanium Building, Kampus II
            </figcaption>
          </figure>

          <figure className="col-span-4 md:col-span-3 md:mt-20">
            <div className="relative aspect-16/10 w-full">
              <Image
                src={photos.literacyOjk.src}
                alt={photos.literacyOjk.alt}
                fill
                sizes="(min-width: 768px) 24vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="photo-caption mt-3">
              Juara lomba literasi keuangan OJK
            </figcaption>
          </figure>
        </div>

        {/* 26 ekstrakurikuler sebagai daftar mono — panjangnya yang bicara. */}
        <div className="mt-20 border-t border-ink/15 pt-10">
          <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {extracurriculars.map((group) => (
              <div key={group.group}>
                <p className="eyebrow text-gold-700">{group.group}</p>
                <ul className="mt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rail-meta border-t border-line py-2 text-ink last:border-b"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Link
            href="/student-life"
            className="mt-12 inline-block border-b border-gold-700 pb-1 text-sm font-semibold text-ink transition-colors hover:text-primary-800"
          >
            Kehidupan siswa
          </Link>
        </div>
      </div>
    </section>
  );
}
