import type { Metadata } from "next";
import { ArrowRight, CheckCircle } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import { scholarships } from "@/lib/data/misc";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Beasiswa",
  description:
    "Empat jalur beasiswa SMK Mutu hingga 100%: Prestasi Akademik, Tahfizh, Talenta Seni & Olahraga, dan Afirmasi untuk keluarga prasejahtera.",
  path: "/scholarships",
});

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Beasiswa"
        title="Prestasi Membuka Pintu, Bukan Biaya"
        description="Kami percaya anak-anak terbaik bangsa lahir dari berbagai latar belakang. Empat jalur beasiswa kami hadir memastikan tidak ada potensi yang terhenti karena biaya."
        crumbs={[{ label: "Beasiswa", href: "/scholarships" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Empat Jalur"
            title="Pilih Jalur yang Sesuai Potensi Ananda"
            description="Seluruh beasiswa berlaku selama masa studi dengan evaluasi tahunan yang suportif."
          />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
            {scholarships.map((s) => {
              const Icon = getIcon(s.icon);
              return (
                <StaggerItem key={s.title}>
                  <article className="group h-full rounded-4xl border border-line bg-white p-8 shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-gold-300 hover:shadow-lift">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <span className="grid size-14 place-items-center rounded-2xl bg-primary-800 text-white shadow-card transition-transform duration-300 group-hover:-rotate-6">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <Badge variant="gold" size="md">
                        {s.coverage}
                      </Badge>
                    </div>
                    <h3 className="heading-4 mt-6 text-ink">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
                      {s.description}
                    </p>
                    <p className="mt-5 text-xs font-extrabold tracking-widest text-slate-blue uppercase">
                      Kriteria
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {s.criteria.map((c) => (
                        <li key={c} className="flex gap-2.5 text-sm text-slate-blue">
                          <CheckCircle
                            className="mt-0.5 size-4 shrink-0 text-gold-600"
                            aria-hidden="true"
                          />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal className="mx-auto mt-14 max-w-2xl text-center">
            <p className="text-slate-blue">
              Pendaftaran beasiswa menyatu dengan alur PPDB — cukup centang
              opsi jalur beasiswa saat mengisi formulir dan lampirkan dokumen
              pendukung.
            </p>
            <Button href="/admissions" size="lg" className="mt-7">
              Daftar via Jalur Beasiswa
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Ragu Ananda Memenuhi Kriteria?"
        description="Ceritakan potensi dan kondisi keluarga Anda — tim beasiswa kami akan membantu menemukan jalur yang paling tepat."
      />
    </>
  );
}
