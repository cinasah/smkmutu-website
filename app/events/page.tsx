import type { Metadata } from "next";
import { EventCard } from "@/components/shared/cards";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { events } from "@/lib/data/misc";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Agenda Kegiatan",
  description:
    "Kalender kegiatan SMK Mutu: open house PPDB, science fair, kompetisi debat, family day, dan agenda sekolah lainnya.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Kalender Kegiatan SMK Mutu"
        description="Catat tanggalnya — sebagian besar kegiatan kami terbuka untuk calon siswa dan masyarakat umum."
        crumbs={[{ label: "Agenda", href: "/events" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Mendatang"
            title="Agenda Semester Ini"
            description="Kegiatan bertanda PPDB sangat kami rekomendasikan bagi keluarga calon siswa."
          />
          <Stagger className="mx-auto mt-14 grid max-w-4xl gap-5">
            {events.map((event) => (
              <StaggerItem key={event.title}>
                <EventCard event={event} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Ingin Diundang ke Acara Kami?"
        description="Tinggalkan kontak Anda melalui formulir pendaftaran — kami akan mengabari setiap agenda terbuka terdekat."
      />
    </>
  );
}
