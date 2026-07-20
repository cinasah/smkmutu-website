import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { SectionHeading } from "@/components/shared/section-heading";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { levels } from "@/lib/data/levels";

export function AcademicsSection() {
  return (
    <section className="section-pad bg-mist">
      <div className="container-site">
        <SectionHeading
          eyebrow="Jenjang Pendidikan"
          title="Satu Kampus, Tiga Jenjang Bersambung"
          description="Perjalanan pendidikan yang dirancang berkesinambungan dari SD hingga SMA — setiap jenjang membangun fondasi bagi jenjang berikutnya."
        />
        <Stagger className="mt-16 grid gap-6 lg:grid-cols-3">
          {levels.map((level) => (
            <StaggerItem key={level.slug}>
              <article className="group relative h-full overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-400 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative aspect-4/3 overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <PlaceholderImage spec={level.image} hideLabel />
                  </div>
                  <Badge variant="glass" className="absolute top-4 left-4">
                    {level.ages}
                  </Badge>
                </div>
                <div className="p-7">
                  <p className="eyebrow text-[11px] text-gold-600">{level.short}</p>
                  <h3 className="heading-3 mt-2 text-ink transition-colors duration-300 group-hover:text-primary-800">
                    <Link href={`/academics/${level.slug}`}>
                      <span className="absolute inset-0" aria-hidden="true" />
                      {level.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-primary-700">
                    {level.tagline}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-blue">
                    {level.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary-800">
                    Pelajari jenjang ini
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
