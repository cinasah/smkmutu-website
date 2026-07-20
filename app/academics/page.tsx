import type { Metadata } from "next";
import { ArrowRight, BookOpen, Compass, Globe, Moon } from "lucide-react";
import Link from "next/link";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { levels } from "@/lib/data/levels";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Kurikulum & Akademik",
  description:
    "Kurikulum terintegrasi SMK Mutu: Kurikulum Merdeka, kerangka Cambridge, program tahfizh, dan pendidikan karakter dalam satu desain pembelajaran utuh.",
  path: "/academics",
});

const strands = [
  {
    icon: Compass,
    title: "Kurikulum Merdeka",
    description:
      "Fondasi nasional dengan pembelajaran berdiferensiasi dan proyek penguatan profil pelajar — memastikan siswa unggul dalam asesmen nasional.",
  },
  {
    icon: Globe,
    title: "Kerangka Cambridge",
    description:
      "English, Mathematics, dan Science berstandar internasional dari Primary hingga A-Level, dengan asesmen berkala berbahasa Inggris.",
  },
  {
    icon: Moon,
    title: "Tahfizh & Diniyah",
    description:
      "Hafalan bertahap dengan talaqqi personal serta kajian adab dan fikih keseharian yang aplikatif sesuai usia.",
  },
  {
    icon: BookOpen,
    title: "Karakter & Kepemimpinan",
    description:
      "Kurikulum karakter terstruktur: mentoring pekanan, organisasi siswa, ekspedisi, dan proyek sosial sebagai laboratorium kepemimpinan.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Akademik"
        title="Satu Desain Kurikulum, Empat Untaian Kekuatan"
        description="Kami tidak menumpuk kurikulum — kami merajutnya. Nasional, internasional, tahfizh, dan karakter saling menguatkan dalam satu pengalaman belajar."
        crumbs={[{ label: "Akademik", href: "/academics" }]}
      />

      {/* Curriculum strands */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Kurikulum"
            title="Empat Untaian Kurikulum SMK Mutu"
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strands.map((s) => (
              <StaggerItem key={s.title}>
                <article className="group h-full rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-lift">
                  <span className="grid size-13 place-items-center rounded-2xl bg-primary-800 text-white shadow-card transition-transform duration-300 group-hover:-rotate-6">
                    <s.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-bold text-ink">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
                    {s.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Per-level curriculum tabs */}
      <section className="section-pad bg-mist">
        <div className="container-site">
          <SectionHeading
            eyebrow="Per Jenjang"
            title="Bagaimana Kurikulum Diterapkan di Tiap Jenjang"
            description="Pilih jenjang untuk melihat penekanan kurikulumnya."
          />
          <Reveal className="mt-12">
            <Tabs
              tabs={levels.map((level) => ({
                label: level.short,
                content: (
                  <div className="grid gap-8 rounded-4xl border border-line bg-white p-8 shadow-card sm:p-10 lg:grid-cols-2">
                    <div>
                      <p className="eyebrow text-[11px] text-gold-600">
                        {level.ages}
                      </p>
                      <h3 className="heading-3 mt-2 text-ink">{level.name}</h3>
                      <p className="mt-2 font-semibold text-primary-700">
                        {level.tagline}
                      </p>
                      <p className="mt-4 leading-relaxed text-slate-blue">
                        {level.description}
                      </p>
                      <Button href={`/academics/${level.slug}`} className="mt-7">
                        Detail Jenjang {level.short}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                    <ul className="space-y-3.5">
                      {level.curriculum.map((c, i) => (
                        <li
                          key={c}
                          className="flex gap-4 rounded-2xl bg-mist p-4 text-sm font-medium text-ink"
                        >
                          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-800 text-xs font-extrabold text-gold-400">
                            {i + 1}
                          </span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              }))}
            />
          </Reveal>

          <Reveal className="mt-10 text-center">
            <p className="text-sm text-slate-blue">
              Ingin melihat program penunjang akademik?{" "}
              <Link
                href="/academics/programs"
                className="font-bold text-primary-800 underline-offset-4 hover:underline"
              >
                Jelajahi Program Unggulan →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
