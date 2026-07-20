import type { Metadata } from "next";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FaqExplorer } from "@/components/shared/faq-explorer";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { faqs } from "@/lib/data/misc";
import { createMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Tanya Jawab (FAQ)",
  description:
    "Jawaban atas pertanyaan yang sering diajukan tentang SMK Mutu: jenjang, kurikulum, asrama, pendaftaran, biaya, dan beasiswa.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="FAQ"
        title="Ada yang Ingin Anda Tanyakan?"
        description="Kami kumpulkan jawaban atas pertanyaan yang paling sering diajukan para orang tua. Pilih kategori untuk mempersempit."
        crumbs={[{ label: "FAQ", href: "/faq" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <Reveal>
            <FaqExplorer />
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Belum Menemukan Jawabannya?"
        description="Tim kami senang menjawab langsung — hubungi via WhatsApp atau kirim pesan melalui formulir kontak."
      />
    </>
  );
}
