import { ArrowRight } from "lucide-react";
import { EventCard, NewsCard } from "@/components/shared/cards";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { news } from "@/lib/data/news";
import { events } from "@/lib/data/misc";

export function NewsSection() {
  return (
    <section className="section-pad bg-mist">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Berita Terbaru"
            title="Kabar dari Kampus"
            description="Prestasi, kegiatan, dan cerita inspiratif terbaru dari keluarga besar SMK Mutu."
          />
          <Reveal delay={0.15}>
            <Button href="/news" variant="outline">
              Semua Berita
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.slice(0, 3).map((post) => (
            <StaggerItem key={post.slug}>
              <NewsCard post={post} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function EventsSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Agenda Mendatang"
            title="Jangan Lewatkan Momen Penting"
            description="Dari open house hingga kompetisi antar sekolah — catat tanggalnya dan jadilah bagian dari kegiatan kami."
          />
          <Reveal delay={0.15}>
            <Button href="/events" className="mt-8">
              Lihat Semua Agenda
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <Stagger className="space-y-5">
          {events.slice(0, 3).map((event) => (
            <StaggerItem key={event.title}>
              <EventCard event={event} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
