import { ArrowRight } from "lucide-react";
import { TeacherCard } from "@/components/shared/cards";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Carousel } from "@/components/shared/carousel";
import { teachers } from "@/lib/data/people";

export function TeachersSection() {
  return (
    <section className="section-pad bg-mist">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Pendidik Kami"
            title="Guru yang Mengenal Setiap Nama"
            description="135+ pendidik dan pengasuh profesional — bergelar magister dan doktor, bersertifikasi internasional, dan yang terpenting: hadir sepenuh hati."
          />
          <Reveal delay={0.15}>
            <Button href="/about/leadership" variant="outline">
              Pimpinan Sekolah
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <Carousel
            label="Galeri pendidik"
            slideClassName="basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            autoplay
          >
            {teachers.map((teacher) => (
              <TeacherCard key={teacher.name} teacher={teacher} />
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
