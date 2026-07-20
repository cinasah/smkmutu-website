import type { Metadata } from "next";
import { FacilityCard } from "@/components/shared/cards";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { facilities } from "@/lib/data/facilities";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Fasilitas Kampus",
  description:
    "Jelajahi fasilitas kampus SMK Mutu seluas 12 hektar: asrama modern, masjid, perpustakaan dua lantai, laboratorium sains, sport center, dan banyak lagi.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fasilitas"
        title="Kampus yang Dirancang untuk Bertumbuh"
        description="12 hektar ruang belajar, beribadah, berkarya, dan beristirahat — semuanya dalam satu kawasan hijau yang aman."
        crumbs={[{ label: "Fasilitas", href: "/facilities" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Jelajahi Kampus"
            title="Sembilan Fasilitas Utama"
            description="Setiap fasilitas dirawat dengan standar tinggi dan dirancang mendukung tumbuh kembang siswa secara utuh."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <StaggerItem key={facility.title}>
                <FacilityCard facility={facility} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Lihat Langsung Fasilitas Kami"
        description="Foto tidak pernah cukup. Ikuti Campus Tour setiap Sabtu dan rasakan sendiri suasana kampus SMK Mutu."
      />
    </>
  );
}
