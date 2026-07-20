import type { Metadata } from "next";
import { ArrowRight, Globe, GraduationCap, Languages, Plane } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { internationalImage } from "@/lib/data/home";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Program Internasional",
  description:
    "Program internasional SMK Mutu: kerangka Cambridge, persiapan IELTS/SAT, pertukaran pelajar, summer school, dan pendampingan aplikasi universitas dunia.",
  path: "/academics/international",
});

const tracks = [
  {
    icon: Globe,
    title: "Cambridge Pathway",
    description:
      "Checkpoint, IGCSE, hingga A-Level — jalur akademik berstandar dunia yang diakui universitas di 160+ negara.",
  },
  {
    icon: Languages,
    title: "Language Certification",
    description:
      "Kelas persiapan intensif IELTS, TOEFL iBT, dan HSK dengan simulasi tes berkala dan target skor personal.",
  },
  {
    icon: Plane,
    title: "Global Exposure",
    description:
      "Pertukaran pelajar, summer school, dan konferensi pelajar internasional di Asia, Australia, dan Eropa.",
  },
  {
    icon: GraduationCap,
    title: "University Pathway",
    description:
      "Konselor khusus mendampingi riset jurusan, penulisan esai, portofolio, hingga aplikasi beasiswa luar negeri.",
  },
];

const milestones = [
  { value: "30+", label: "Alumni di kampus mancanegara" },
  { value: "12", label: "Sekolah & universitas mitra global" },
  { value: "7.0", label: "Rata-rata band IELTS siswa jalur internasional" },
  { value: "5", label: "Benua tujuan studi lanjut alumni" },
];

export default function InternationalPage() {
  return (
    <>
      <PageHero
        eyebrow="Program Internasional"
        title="Jalur Menuju Universitas Dunia"
        description="Dirancang bagi siswa yang bermimpi belajar melampaui batas negeri — tanpa tercerabut dari akar budaya dan imannya."
        crumbs={[
          { label: "Akademik", href: "/academics" },
          { label: "Program Internasional", href: "/academics/international" },
        ]}
      />

      {/* Tracks */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Empat Pilar Program"
            title="Dari Kelas Global hingga Gerbang Universitas"
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((t) => (
              <StaggerItem key={t.title}>
                <article className="group h-full rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-lift">
                  <span className="grid size-13 place-items-center rounded-2xl bg-primary-800 text-white shadow-card transition-transform duration-300 group-hover:-rotate-6">
                    <t.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-bold text-ink">{t.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
                    {t.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-pad relative isolate overflow-hidden bg-primary-950">
        <div
          aria-hidden="true"
          className="absolute -top-32 right-[-10%] size-[480px] rounded-full bg-gold-500/15 blur-3xl"
        />
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="right">
            <div className="aspect-4/3 overflow-hidden rounded-4xl shadow-lift">
              <PlaceholderImage spec={internationalImage} />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow text-gold-400">Rekam Jejak</p>
              <h2 className="heading-2 mt-4 text-white">
                Bukti, Bukan Sekadar Janji
              </h2>
              <p className="body-lg mt-5 text-primary-100/85">
                Sejak dibuka pada 2021, jalur internasional SMK Mutu telah
                mengantar puluhan siswa menembus universitas impian mereka di
                dalam dan luar negeri.
              </p>
            </Reveal>
            <Stagger className="mt-9 grid grid-cols-2 gap-5">
              {milestones.map((m) => (
                <StaggerItem key={m.label}>
                  <div className="glass-dark rounded-3xl p-6">
                    <p className="text-3xl font-extrabold text-gold-400">
                      {m.value}
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-primary-100/75">
                      {m.label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2}>
              <Button href="/admissions" variant="gold" size="lg" className="mt-9">
                Gabung Jalur Internasional
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
