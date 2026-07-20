import { ArrowRight, Clock } from "lucide-react";
import { Parallax } from "@/components/shared/parallax";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import { dailySchedule } from "@/lib/data/misc";
import type { ImageSpec } from "@/types";

const lifeImage: ImageSpec = {
  alt: "Siswa asrama belajar bersama di lounge",
  prompt:
    "Cozy evening scene of boarding students studying together in a warm dormitory lounge with bookshelves, table lamps, and large windows showing dusk sky, genuine laughter, warm cinematic light, 4:5",
  tone: "night",
  icon: "sparkles",
  label: "Kehidupan Asrama",
};

export function StudentLifeSection() {
  return (
    <section className="section-pad overflow-hidden bg-mist">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2">
        {/* Visual side */}
        <Reveal variant="right" className="relative">
          <Parallax offset={-40}>
            <div className="relative">
              <div className="aspect-4/5 overflow-hidden rounded-4xl shadow-lift">
                <PlaceholderImage spec={lifeImage} />
              </div>
              {/* Floating schedule chip */}
              <div className="glass absolute -right-4 bottom-10 hidden max-w-[240px] rounded-2xl p-5 shadow-lift sm:block">
                <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-primary-800 uppercase">
                  <Clock className="size-3.5" aria-hidden="true" />
                  Ritme Harian
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-blue">
                  Terstruktur namun manusiawi: ibadah, belajar, olahraga, dan
                  istirahat dalam keseimbangan.
                </p>
              </div>
            </div>
          </Parallax>
        </Reveal>

        {/* Copy + schedule */}
        <div>
          <Reveal>
            <p className="eyebrow text-gold-600">Kehidupan Siswa</p>
            <h2 className="heading-2 mt-4 text-ink">
              24 Jam yang Membentuk Karakter
            </h2>
            <p className="body-lg mt-5 text-slate-blue">
              Di SMK Mutu, pendidikan tidak berhenti saat bel pulang.
              Setiap rutinitas — dari tahajud hingga lampu padam — dirancang
              menumbuhkan kemandirian, empati, dan kedisiplinan.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ol className="mt-8 space-y-0">
              {dailySchedule.slice(0, 6).map((item, i) => {
                const Icon = getIcon(item.icon);
                return (
                  <li key={item.time} className="relative flex gap-5 pb-5">
                    {i < 5 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-10 left-5 h-full w-px bg-primary-200"
                      />
                    )}
                    <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-primary-200 bg-white text-primary-800 shadow-soft">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="pt-1.5">
                      <span className="text-xs font-extrabold tracking-wider text-gold-600">
                        {item.time}
                      </span>
                      <p className="text-sm font-semibold text-ink">
                        {item.activity}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          <Reveal delay={0.25}>
            <Button href="/student-life" className="mt-6">
              Lihat Keseharian Lengkap
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
