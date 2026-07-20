import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import { GalleryGrid } from "@/components/shared/gallery-grid";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Galeri",
  description:
    "Galeri foto kegiatan SMK Muhammadiyah 7 Gondanglegi — akademik, asrama, seni, olahraga, dan momen kebersamaan di kampus.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Kampus Kami dalam Bingkai"
        description="Momen-momen terbaik dari keseharian SMK Mutu — pilih kategori untuk menjelajah."
        crumbs={[{ label: "Galeri", href: "/gallery" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <Reveal>
            <GalleryGrid />
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Ingin Melihat Lebih Dekat?"
        description="Galeri hanyalah jendela kecil. Kunjungi kampus kami dan rasakan suasananya secara langsung."
      />
    </>
  );
}
