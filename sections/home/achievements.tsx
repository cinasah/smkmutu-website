import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/lib/icon-map";
import { achievements } from "@/lib/data/misc";

const scopeVariant = {
  Internasional: "gold",
  Nasional: "primary",
  Provinsi: "outline",
} as const;

export function AchievementsSection() {
  const doubled = [...achievements, ...achievements];

  return (
    <section className="section-pad overflow-hidden bg-white">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Prestasi"
            title="Torehan yang Kami Rayakan Bersama"
            description="Dari olimpiade sains hingga panggung seni dunia — prestasi adalah buah dari budaya tekun yang dibangun setiap hari."
          />
          <Reveal delay={0.15}>
            <Button href="/achievements" variant="outline">
              Semua Prestasi
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </div>

      {/* Marquee of achievement cards */}
      <Reveal className="mt-14">
        <div
          className="group/marquee relative"
          aria-label="Daftar prestasi berjalan"
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent"
          />
          <div className="flex w-max animate-marquee gap-6 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap">
            {doubled.map((a, i) => {
              const Icon = getIcon(a.icon);
              return (
                <article
                  key={`${a.title}-${i}`}
                  aria-hidden={i >= achievements.length}
                  className="w-80 shrink-0 rounded-3xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gold-100 text-gold-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <Badge variant={scopeVariant[a.scope]}>{a.scope}</Badge>
                  </div>
                  <h3 className="mt-4 line-clamp-2 font-bold text-ink">{a.title}</h3>
                  <p className="mt-2 text-sm text-slate-blue">
                    {a.student} · {a.level}
                  </p>
                  <p className="mt-1 text-xs font-bold text-gold-600">{a.year}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
