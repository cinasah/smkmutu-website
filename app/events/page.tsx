import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { EventCard } from "@/components/shared/cards";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { events } from "@/lib/data/events";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Agenda Kegiatan",
  description: "Kalender kegiatan SMK Muhammadiyah 7 Gondanglegi.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Kalender Kegiatan SMK Mutu"
        description="Sebagian besar kegiatan kami terbuka untuk calon siswa dan masyarakat umum."
        crumbs={[{ label: "Agenda", href: "/events" }]}
      />

      <section className="pad-normal">
        <div className="container-site">
          <SectionHeading
            eyebrow="Mendatang"
            title="Agenda Semester Ini"
          />
          {events.length > 0 ? (
            <Stagger className="mx-auto mt-14 grid max-w-4xl gap-5">
              {events.map((event) => (
                <StaggerItem key={event.title}>
                  <EventCard event={event} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <Reveal className="mx-auto mt-14 flex max-w-md flex-col items-center gap-3 border border-dashed border-line bg-mist py-14 text-center">
              <span className="grid size-12 place-items-center bg-primary-100 text-primary-800">
                <CalendarDays className="size-5" aria-hidden="true" />
              </span>
              <p className="font-bold text-ink">Belum ada agenda terjadwal</p>
              <p className="text-sm text-slate-blue">
                Kalender kegiatan sedang kami konfirmasi bersama sekolah.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <CtaBanner
        title="Ingin Diundang ke Acara Kami?"
        description="Tinggalkan kontak Anda melalui formulir pendaftaran — kami akan mengabari setiap agenda terbuka terdekat."
      />
    </>
  );
}
