import type { Metadata } from "next";
import { CalendarDays, Download, FileText } from "lucide-react";
import { AdmissionForm } from "@/components/forms/admission-form";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import { admissionSteps, faqs } from "@/lib/data/misc";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Pendaftaran Siswa Baru (PPDB)",
  description:
    "Alur, jadwal, syarat, dan formulir PPDB SMK Muhammadiyah 7 Gondanglegi tahun ajaran 2026/2027. Gelombang 2 dibuka hingga 31 Agustus 2026.",
  path: "/admissions",
});

const waves = [
  {
    name: "Gelombang 1",
    period: "Okt – Des 2025",
    status: "Ditutup",
    active: false,
  },
  {
    name: "Gelombang 2",
    period: "Jan – 31 Agu 2026",
    status: "Dibuka",
    active: true,
  },
  {
    name: "Gelombang Indent",
    period: "Sep 2026 dst.",
    status: "Segera",
    active: false,
  },
];

const requirements = [
  "Pas foto terbaru latar merah (digital)",
  "Akta kelahiran & Kartu Keluarga",
  "Rapor 2 semester terakhir",
  "Surat keterangan sehat dari dokter",
  "Sertifikat prestasi (jika ada, untuk jalur beasiswa)",
];

export default function AdmissionsPage() {
  const admissionFaqs = faqs.filter((f) => f.category === "Pendaftaran" || f.category === "Biaya");

  return (
    <>
      <PageHero
        eyebrow="PPDB 2026/2027"
        title="Mulai Perjalanan Ananda di SMK Mutu"
        description="Proses pendaftaran yang jelas, transparan, dan didampingi — dari formulir pertama hingga hari pertama di asrama."
        crumbs={[{ label: "Pendaftaran", href: "/admissions" }]}
      />

      {/* Waves */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Jadwal"
            title="Tiga Gelombang Pendaftaran"
            description="Kuota tiap gelombang terbatas dan dapat ditutup lebih awal jika kuota terpenuhi."
          />
          <Stagger className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-3">
            {waves.map((wave) => (
              <StaggerItem key={wave.name}>
                <article
                  className={`h-full rounded-3xl border p-7 text-center transition-all duration-300 ${
                    wave.active
                      ? "-translate-y-1 border-gold-400 bg-primary-950 text-white shadow-lift"
                      : "border-line bg-white shadow-soft"
                  }`}
                >
                  <CalendarDays
                    className={`mx-auto size-7 ${wave.active ? "text-gold-400" : "text-primary-800"}`}
                    aria-hidden="true"
                  />
                  <h3 className={`mt-4 font-bold ${wave.active ? "text-white" : "text-ink"}`}>
                    {wave.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${wave.active ? "text-primary-100/80" : "text-slate-blue"}`}
                  >
                    {wave.period}
                  </p>
                  <Badge
                    variant={wave.active ? "gold" : "outline"}
                    size="md"
                    className="mt-4"
                  >
                    {wave.status}
                  </Badge>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Steps timeline */}
      <section className="section-pad bg-mist">
        <div className="container-site">
          <SectionHeading
            eyebrow="Alur Seleksi"
            title="Lima Langkah Menuju Keluarga SMK Mutu"
          />
          <div className="mx-auto mt-16 max-w-3xl">
            <ol className="relative space-y-8">
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-7 w-px bg-primary-200"
              />
              {admissionSteps.map((step, i) => {
                const Icon = getIcon(step.icon);
                return (
                  <li key={step.step} className="relative">
                    <Reveal delay={i * 0.06}>
                      <div className="flex gap-6">
                        <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border-4 border-mist bg-primary-800 text-white shadow-card">
                          <Icon className="size-6" aria-hidden="true" />
                        </span>
                        <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
                          <p className="text-xs font-extrabold tracking-widest text-gold-600 uppercase">
                            Langkah {step.step}
                          </p>
                          <h3 className="mt-1 font-bold text-ink">{step.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-blue">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Requirements + form */}
      <section className="section-pad bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-600">Persyaratan</p>
              <h2 className="heading-2 mt-4 text-ink">Siapkan Dokumen Berikut</h2>
              <ul className="mt-7 space-y-3">
                {requirements.map((r) => (
                  <li
                    key={r}
                    className="flex items-start gap-3 rounded-2xl bg-mist p-4 text-sm font-medium text-ink"
                  >
                    <FileText
                      className="mt-0.5 size-4.5 shrink-0 text-primary-800"
                      aria-hidden="true"
                    />
                    {r}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="mt-7" aria-label="Unduh brosur PPDB (PDF)">
                <Download className="size-4" aria-hidden="true" />
                Unduh Brosur & Rincian Biaya
              </Button>
            </Reveal>

            <Reveal delay={0.15} className="mt-12">
              <h3 className="heading-4 mb-5 text-ink">FAQ Pendaftaran</h3>
              <Accordion
                defaultOpen={-1}
                items={admissionFaqs.slice(0, 4).map((f) => ({
                  title: f.question,
                  content: f.answer,
                }))}
              />
            </Reveal>
          </div>

          <Reveal variant="left">
            <div className="rounded-4xl border border-line bg-white p-7 shadow-card sm:p-10">
              <Badge variant="gold" size="md">
                Formulir Pendaftaran Awal
              </Badge>
              <h2 className="heading-3 mt-4 text-ink">
                Daftar Sekarang, Gratis & Tanpa Komitmen
              </h2>
              <p className="mt-2 mb-8 text-sm leading-relaxed text-slate-blue">
                Isi data awal berikut. Tim PPDB akan menghubungi Anda untuk
                pendampingan proses selanjutnya.
              </p>
              <AdmissionForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
