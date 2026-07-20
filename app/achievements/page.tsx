import type { Metadata } from "next";
import { Counter } from "@/components/shared/counter";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/lib/icon-map";
import { achievements } from "@/lib/data/misc";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Prestasi Siswa",
  description:
    "Prestasi siswa SMK Mutu di kancah provinsi, nasional, dan internasional — olimpiade sains, robotik, debat, tahfizh, seni, dan olahraga.",
  path: "/achievements",
});

const summary = [
  { value: 40, suffix: "+", label: "Prestasi per tahun" },
  { value: 12, suffix: "", label: "Medali internasional" },
  { value: 27, suffix: "", label: "Medali nasional" },
  { value: 60, suffix: "+", label: "Juara provinsi" },
];

const scopeVariant = {
  Internasional: "gold",
  Nasional: "primary",
  Provinsi: "outline",
} as const;

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Prestasi"
        title="Panggung demi Panggung yang Ditaklukkan"
        description="Setiap medali adalah cerita tentang kerja keras siswa, kesabaran pembina, dan doa keluarga."
        crumbs={[{ label: "Prestasi", href: "/achievements" }]}
      />

      {/* Summary counters */}
      <section className="bg-primary-950 pb-20">
        <div className="container-site">
          <Stagger className="glass-dark grid grid-cols-2 gap-px overflow-hidden rounded-4xl lg:grid-cols-4">
            {summary.map((s) => (
              <StaggerItem key={s.label} className="p-8 text-center sm:p-10">
                <p className="text-4xl font-extrabold text-gold-400">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[13px] font-medium text-primary-100/70">
                  {s.label}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Trophy wall */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Dinding Prestasi"
            title="Torehan Terbaru 2024–2026"
            description="Cuplikan pencapaian terbaik siswa kami dalam tiga tahun terakhir."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => {
              const Icon = getIcon(a.icon);
              return (
                <StaggerItem key={a.title}>
                  <article className="group h-full rounded-3xl border border-line bg-white p-6 shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-gold-300 hover:shadow-lift">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-12 place-items-center rounded-2xl bg-gold-100 text-gold-700 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <Badge variant={scopeVariant[a.scope]}>{a.scope}</Badge>
                    </div>
                    <h3 className="mt-4 font-bold text-ink">{a.title}</h3>
                    <p className="mt-2 text-sm text-slate-blue">
                      {a.student} · {a.level}
                    </p>
                    <p className="mt-1 text-xs font-bold text-gold-600">{a.year}</p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Anak Anda Bisa Menjadi Cerita Berikutnya"
        description="Dengan pembinaan berjenjang dan mentor berpengalaman, setiap siswa punya jalannya menuju panggung prestasi."
      />
    </>
  );
}
