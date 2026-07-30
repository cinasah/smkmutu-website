import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import Image from "next/image";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { photos } from "@/lib/media";
import {
  campuses,
  facilityInventory,
  libraryServices,
  totalAreaSqm,
} from "@/lib/data/school-record";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Fasilitas Kampus",
  description:
    "Fasilitas SMK Muhammadiyah 7 Gondanglegi di dua kampus: Graha Teknologi dengan 16 bengkel dan laboratorium kejuruan, serta The Titanium Building tujuh lantai.",
  path: "/facilities",
});

/**
 * Watak halaman: KATALOG VISUAL.
 *
 * Sekolah ini punya 29 ruang praktik bernama. Menyajikannya sebagai 29 kartu
 * adalah cara tercepat membuatnya terasa seperti template — dan tidak
 * terbaca. Maka: dua bab, satu per kampus, masing-masing dibuka foto
 * sinematik dan nomor besar, lalu daftar ruang sebagai indeks bernomor rapat.
 * Katalog, bukan tumpukan kartu.
 */
const campusChapters = [
  { campus: campuses[0], inventory: facilityInventory.campusI, anchor: "kampus-i" },
  { campus: campuses[1], inventory: facilityInventory.campusII, anchor: "kampus-ii" },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fasilitas"
        title="Dua Kampus, Dua Peran"
        description="Kampus I untuk ruang praktik, Kampus II untuk layanan publik dan ruang teori."
        crumbs={[{ label: "Fasilitas", href: "/facilities" }]}
        meta={[
          { label: "Total lahan", value: `${totalAreaSqm.toLocaleString("id-ID")} m²` },
          {
            label: "Ruang tercatat",
            value: `${facilityInventory.campusI.spaces.length + facilityInventory.campusII.spaces.length} ruang`,
          },
          { label: "Kampus", value: `${campuses.length} lokasi` },
        ]}
      />

      {campusChapters.map(({ campus, inventory, anchor }, chapterIndex) => (
        <section key={campus.name} id={anchor} className="py-16 md:py-22">
          <div className="container-site">
            {/* Tiap bab kampus dibuka fotonya sendiri, dipotong 21:9.
                Kampus I belum punya foto resmi di arsip sekolah, jadi ia
                memakai foto suasana kampus — dan itu dinyatakan di keterangan,
                bukan disamarkan. */}
            <Reveal className="relative aspect-[21/9] overflow-hidden">
              <Image
                src={chapterIndex === 0 ? photos.campusMood.src : photos.titanium.src}
                alt={chapterIndex === 0 ? photos.campusMood.alt : photos.titanium.alt}
                fill
                sizes="100vw"
                className="object-cover object-[50%_40%]"
              />
            </Reveal>
            <p className="rail-meta mt-3">
              {chapterIndex === 0
                ? "Suasana kampus SMK Mutu — dokumentasi khusus Graha Teknologi belum tersedia"
                : `${inventory.building}, ${campus.name}`}
            </p>

            <div className="rail-grid mt-10 border-t-3 border-champagne pt-8">
              <div>
                <p className="index-num">
                  {String(chapterIndex + 1).padStart(2, "0")}
                </p>
                <p className="rail-meta mt-3 space-y-1">
                  <span className="block tracking-widest text-slate-blue/70 uppercase">
                    {campus.name}
                  </span>
                  <span className="block text-sm font-bold text-ink">
                    {campus.areaSqm.toLocaleString("id-ID")} m²
                  </span>
                </p>
                <p className="rail-meta mt-4">{campus.address}</p>
              </div>

              <div>
                <h2 className="heading-1 text-ink">{inventory.building}</h2>
                <p className="body-lg measure mt-4 text-slate-blue">{campus.role}</p>

                <Stagger className="mt-10 grid gap-x-12 sm:grid-cols-2">
                  {inventory.spaces.map((space, i) => (
                    <StaggerItem key={space}>
                      <div className="flex gap-4 py-2.5">
                        <span className="index-num pt-0.5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm font-medium text-ink">{space}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Perpustakaan — bab ketiga, kerapatan lebih tinggi. */}
      <section id="perpustakaan" className="py-12 md:py-16">
        <div className="container-site">
          <SectionHeading
            eyebrow="Perpustakaan"
            title="Layanan Perpustakaan Sekolah"
            description="Daftar layanan mengikuti struktur halaman perpustakaan di situs resmi sekolah."
            meta={[`${libraryServices.length} layanan`, "Keterangan menyusul"]}
          />
          <Stagger className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {libraryServices.map((service, i) => (
              <StaggerItem key={service}>
                <div className="flex gap-4 py-2.5">
                  <span className="index-num pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-medium text-ink">{service}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="rail-meta mt-8">
            Keterangan tiap layanan belum tersedia di situs sekolah dan sedang
            diverifikasi.
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Lihat Langsung Ruang Praktiknya"
        description="Hubungi kami untuk jadwal kunjungan ke Kampus I dan Kampus II."
      />
    </>
  );
}
