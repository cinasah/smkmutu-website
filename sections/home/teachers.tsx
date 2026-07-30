import { ArrowRight, Users } from "lucide-react";
import { TeacherCard } from "@/components/shared/cards";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Carousel } from "@/components/shared/carousel";
import { teachers } from "@/lib/data/people";

/**
 * NOTE (P0A, 26 Jul 2026): `teachers` is empty pending real, consented
 * profiles from the school (previously six fabricated names/quotes).
 * Renders an honest placeholder instead of an empty carousel.
 * See docs/CONTENT_STRATEGY.md §4–§5.
 */
export function TeachersSection() {
  return (
    <section className="pad-normal">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Pendidik Kami"
            title="Guru & Tenaga Kependidikan"
            description="Profil pendidik sedang kami siapkan bersama pihak sekolah."
          />
          <Reveal delay={0.15}>
            <Button href="/about/leadership" variant="outline">
              Pimpinan Sekolah
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        {teachers.length > 0 ? (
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
        ) : (
          <Reveal className="mt-14 flex flex-col items-center gap-3 border border-dashed border-line bg-white py-14 text-center">
            <span className="grid size-12 place-items-center bg-primary-100 text-primary-800">
              <Users className="size-5" aria-hidden="true" />
            </span>
            <p className="font-bold text-ink">Profil pendidik segera hadir</p>
            <p className="max-w-sm text-sm text-slate-blue">
              Menunggu konfirmasi nama, jabatan, dan izin foto dari sekolah.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
