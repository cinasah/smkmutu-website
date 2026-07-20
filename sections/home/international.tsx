import { ArrowRight, CheckCircle } from "lucide-react";
import { Parallax } from "@/components/shared/parallax";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { internationalImage } from "@/lib/data/home";

const highlights = [
  "Kerangka Cambridge dari Primary hingga A-Level",
  "Native mentor & lingkungan bilingual setiap hari",
  "Pertukaran pelajar dan summer school mancanegara",
  "Pendampingan aplikasi universitas 5 benua",
];

export function InternationalSection() {
  return (
    <section className="section-pad relative isolate overflow-hidden bg-primary-950">
      <div
        aria-hidden="true"
        className="absolute -top-40 left-[-10%] size-[520px] rounded-full bg-primary-700/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-8%] bottom-[-30%] size-[460px] rounded-full bg-gold-500/15 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-20" />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow text-gold-400">Program Internasional</p>
            <h2 className="heading-2 mt-4 text-white">
              Berakar di Nusantara, Berdiri di Panggung Dunia
            </h2>
            <p className="body-lg mt-5 text-primary-100/85">
              Program unggulan SMK Mutu membekali siswa dengan kurikulum,
              bahasa, dan pengalaman lintas budaya yang dibutuhkan untuk
              diterima — dan berhasil — di universitas terbaik dunia.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 space-y-3.5">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[15px] font-medium text-white">
                  <CheckCircle
                    className="mt-0.5 size-5 shrink-0 text-gold-400"
                    aria-hidden="true"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.25}>
            <Button href="/academics/international" variant="gold" size="lg" className="mt-9">
              Jelajahi Program Internasional
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <Reveal variant="left">
          <Parallax offset={-36}>
            <div className="relative">
              <div className="aspect-4/3 overflow-hidden rounded-4xl shadow-lift">
                <PlaceholderImage spec={internationalImage} />
              </div>
              <div className="glass absolute -bottom-6 left-6 hidden rounded-2xl px-6 py-4 shadow-lift sm:block">
                <p className="text-3xl font-extrabold text-primary-900">30+</p>
                <p className="text-xs font-semibold text-slate-blue">
                  Alumni di kampus luar negeri
                </p>
              </div>
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
