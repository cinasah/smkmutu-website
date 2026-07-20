import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { getIcon } from "@/lib/icon-map";
import { historyTimeline, values } from "@/lib/data/misc";
import { principal } from "@/lib/data/people";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Tentang SMK Mutu",
  description:
    "Sejarah, visi, misi, dan nilai-nilai SMK Muhammadiyah 7 Gondanglegi — sekolah berasrama SD, SMP, SMA dengan kurikulum internasional dan pendidikan karakter.",
  path: "/about",
});

const missions = [
  "Menyelenggarakan pendidikan terintegrasi yang memadukan kurikulum nasional, kerangka internasional, dan nilai keislaman.",
  "Menumbuhkan akhlak mulia melalui keteladanan, pembiasaan, dan pengasuhan asrama yang hangat.",
  "Membangun budaya riset, literasi, dan berpikir kritis sejak jenjang dasar.",
  "Mengembangkan ekosistem bilingual dan jejaring global bagi seluruh warga sekolah.",
  "Melahirkan pemimpin muda yang berdaya juang, peduli sesama, dan siap berkontribusi bagi bangsa.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Cahaya Pagi yang Menumbuhkan Generasi"
        description="Berdiri sejak 1994 di Gondanglegi, Kabupaten Malang, SMK Mutu tumbuh dari dua kompetensi keahlian menjadi sekolah kejuruan terakreditasi A dengan belasan konsentrasi keahlian."
        crumbs={[{ label: "Tentang", href: "/about" }]}
      />

      {/* History timeline */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Sejarah Kami"
            title="Perjalanan Sejak 2009"
            description="Dari tiga ruang kelas sederhana menjadi kampus terpadu 12 hektar — setiap babak adalah amanah yang kami jaga."
          />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-5 w-px bg-primary-200 sm:left-1/2"
            />
            <ol className="space-y-10">
              {historyTimeline.map((item, i) => (
                <li key={item.year} className="relative">
                  <Reveal variant={i % 2 === 0 ? "right" : "left"}>
                    <div
                      className={`flex gap-6 sm:w-1/2 ${
                        i % 2 === 0
                          ? "sm:pr-10"
                          : "sm:ml-auto sm:flex-row-reverse sm:pl-10 sm:text-right"
                      }`}
                    >
                      <span className="absolute left-5 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full border-4 border-white bg-primary-800 text-[10px] font-extrabold text-gold-400 shadow-card sm:left-1/2">
                        {item.year.slice(2)}
                      </span>
                      <div className="ml-12 rounded-3xl border border-line bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:ml-0">
                        <p className="text-sm font-extrabold text-gold-600">
                          {item.year}
                        </p>
                        <h3 className="mt-1 font-bold text-ink">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-blue">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-pad bg-mist">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative isolate h-full overflow-hidden rounded-4xl bg-primary-950 p-9 text-white shadow-lift sm:p-12">
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 size-56 rounded-full bg-gold-400/15 blur-3xl"
              />
              <span className="grid size-14 place-items-center rounded-2xl bg-gold-400 text-primary-950 shadow-gold">
                <Eye className="size-6" aria-hidden="true" />
              </span>
              <h2 className="heading-3 mt-7">Visi</h2>
              <p className="body-lg mt-4 text-primary-100/90">
                Menjadi sekolah berasrama rujukan Asia Tenggara yang melahirkan
                generasi cendekia — berilmu mendalam, berakhlak mulia, dan
                berdaya saing global — pada tahun 2035.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-4xl border border-line bg-white p-9 shadow-card sm:p-12">
              <span className="grid size-14 place-items-center rounded-2xl bg-primary-800 text-white shadow-card">
                <Target className="size-6" aria-hidden="true" />
              </span>
              <h2 className="heading-3 mt-7 text-ink">Misi</h2>
              <ol className="mt-5 space-y-3.5">
                {missions.map((m, i) => (
                  <li key={m} className="flex gap-3.5 text-sm leading-relaxed text-slate-blue">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-xs font-extrabold text-gold-800">
                      {i + 1}
                    </span>
                    {m}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Nilai Inti"
            title="Lima Nilai yang Kami Hidupi"
            description="Nilai bukan poster di dinding — ia hidup dalam keputusan kecil setiap hari, di kelas maupun asrama."
          />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => {
              const Icon = getIcon(v.icon);
              return (
                <StaggerItem key={v.title}>
                  <article className="group h-full rounded-3xl border border-line bg-white p-6 text-center shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-gold-300 hover:shadow-lift">
                    <span className="mx-auto grid size-13 place-items-center rounded-2xl bg-gold-100 text-gold-700 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-bold text-ink">{v.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-slate-blue">
                      {v.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Principal message */}
      <section className="section-pad bg-mist">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal variant="right">
            <div className="relative mx-auto max-w-sm">
              <div className="aspect-3/4 overflow-hidden rounded-4xl shadow-lift">
                <PlaceholderImage spec={principal.image} />
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-5 -bottom-5 -z-10 size-40 rounded-4xl bg-gold-400"
              />
            </div>
          </Reveal>
          <Reveal variant="left">
            <p className="eyebrow text-gold-600">Sambutan</p>
            <h2 className="heading-2 mt-4 text-ink">
              Dari Meja Direktur Pendidikan
            </h2>
            <div className="mt-6 space-y-4">
              {principal.message.map((p) => (
                <p key={p.slice(0, 24)} className="leading-relaxed text-slate-blue">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-7 border-l-4 border-gold-400 pl-5">
              <p className="font-bold text-ink">{principal.name}</p>
              <p className="text-sm text-slate-blue">{principal.role}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
