import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, CheckCircle } from "lucide-react";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { scholarships } from "@/lib/data/scholarships";
import { admission } from "@/lib/data/school-record";
import { createMetadata } from "@/lib/seo";

/**
 * Content sweep. Halaman ini sebelumnya menjanjikan "Empat jalur beasiswa
 * hingga 100%" lengkap dengan nama program, persentase cakupan, dan kriteria
 * seleksi — seluruhnya karangan (lihat scholarships.ts). Menjanjikan potongan
 * biaya yang belum tentu ada adalah kesalahan paling mahal yang bisa dibuat
 * halaman sekolah: orang tua bisa mengambil keputusan finansial berdasarkan
 * angka itu.
 *
 * Halaman dipertahankan karena Beasiswa ada di navigasi final, tetapi kini
 * menampilkan status terbuka sampai sekolah mengonfirmasi programnya.
 */
export const metadata: Metadata = createMetadata({
  title: "Beasiswa",
  description:
    "Informasi beasiswa SMK Muhammadiyah 7 Gondanglegi — program resmi sedang dikonfirmasi ke pihak sekolah.",
  path: "/scholarships",
});

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Beasiswa"
        title="Informasi Beasiswa"
        description="Halaman ini hanya akan memuat program yang benar-benar dikonfirmasi sekolah."
        crumbs={[{ label: "Beasiswa", href: "/scholarships" }]}
      />

      <section className="py-16 md:py-22">
        <div className="container-site">
          {scholarships.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Jalur Beasiswa"
                title="Pilih Jalur yang Sesuai Potensi Ananda"
              />
              <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
                {scholarships.map((s) => {
                  return (
                    <StaggerItem key={s.title}>
                      <article className="group h-full rounded-2xl border border-line bg-white p-8 transition-colors duration-150 ease-out hover:border-gold-600/40">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <span className="grid size-14 place-items-center bg-primary-900 text-white transition-transform duration-300 group-hover:-rotate-6">
                          </span>
                          <Badge variant="gold" size="md">
                            {s.coverage}
                          </Badge>
                        </div>
                        <h3 className="heading-4 mt-6 text-ink">{s.title}</h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
                          {s.description}
                        </p>
                        <p className="mt-5 text-xs font-semibold tracking-widest text-slate-blue uppercase">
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
            </>
          ) : (
            <Reveal className="mx-auto flex max-w-2xl items-start gap-3 border border-gold-200 bg-gold-50 p-6 text-sm text-gold-900">
              <AlertTriangle
                className="mt-0.5 size-5 shrink-0 text-gold-600"
                aria-hidden="true"
              />
              <div>
                <p>
                  <strong>Program beasiswa sekolah belum dikonfirmasi.</strong>{" "}
                  Situs resmi SMK Mutu belum pernah menerbitkan daftar beasiswa,
                  jadi halaman ini tidak menampilkan nama program, besaran
                  potongan biaya, maupun kriteria seleksi. Kami memilih
                  mengosongkannya daripada menjanjikan keringanan biaya yang
                  belum tentu ada.
                </p>
                <p className="mt-3">
                  Yang sudah pasti: biaya pendaftaran{" "}
                  {admission.requirements[1]
                    ?.replace("Uang pendaftaran ", "")
                    .replace(".", "")}
                  . Untuk pertanyaan keringanan biaya, hubungi panitia SPMB.
                </p>
              </div>
            </Reveal>
          )}

          <Reveal className="mx-auto mt-14 max-w-2xl text-center">
            <Button href="/admissions" size="lg">
              Lihat Informasi SPMB
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Ada Pertanyaan Soal Biaya?"
        description="Hubungi panitia SPMB di Kampus I atau Kampus II untuk rincian biaya dan kemungkinan keringanan."
      />
    </>
  );
}
