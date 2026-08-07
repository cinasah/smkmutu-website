import type { Metadata } from "next";
import { AlertTriangle, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { majors } from "@/lib/data/majors";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return majors.map((major) => ({ slug: major.slug }));
}

function findMajor(slug: string) {
  return majors.find((major) => major.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const major = findMajor(slug);
  if (!major) return {};

  return createMetadata({
    title: `Jurusan ${major.name}`,
    description: `Kompetensi keahlian ${major.name} di SMK Muhammadiyah 7 Gondanglegi.`,
    path: `/jurusan/${major.slug}`,
  });
}

export default async function JurusanDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const major = findMajor(slug);
  if (!major) notFound();
  const isPending = major.detail.verification.status === "pending";

  return (
    <>
      <PageHero
        eyebrow="Jurusan"
        title={major.name}
        crumbs={[
          { label: "Jurusan", href: "/jurusan" },
          { label: major.name, href: `/jurusan/${major.slug}` },
        ]}
      />

      <section className="container-site pt-10">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center bg-primary-900 text-white">
            { }
          </span>
          <h2 className="heading-3 text-ink">{major.name}</h2>
        </div>
      </section>

      {isPending && (
        <section className="container-site pt-8">
          <Reveal className="flex items-start gap-3 border border-gold-200 bg-gold-50 p-5 text-sm text-gold-900">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
            <p>
              <strong>Sedang dikonfirmasi:</strong>{" "}
              {major.detail.verification.status === "pending"
                ? major.detail.verification.note
                : ""}{" "}
              Kompetensi yang dipelajari, alat & fasilitas praktik,
              sertifikasi yang didapat, prospek kerja, dan mitra PKL untuk
              jurusan ini akan tampil di sini setelah data resmi diterima dari{" "}
              {major.detail.verification.status === "pending"
                ? major.detail.verification.owner
                : "sekolah"}
              . Kami memilih menampilkan status ini secara jujur daripada
              mengarang isinya.
            </p>
          </Reveal>
        </section>
      )}

      <section className="py-16 md:py-22">
        <div className="container-site">
          <Reveal className="rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
            <p className="body-lg text-slate-blue">
              Ingin tahu detail jurusan {major.name} secara langsung? Tim SPMB
              kami siap menjawab lewat WhatsApp.
            </p>
            <div className="mt-6 flex justify-center">
              <Button
                href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
                variant="gold"
                size="lg"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Tanya via WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
