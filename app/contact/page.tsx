import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { ContactSection } from "@/sections/home/faq-contact";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Hubungi Kami",
  description:
    "Hubungi SMK Muhammadiyah 7 Gondanglegi — alamat Kampus I dan Kampus II, telepon, WhatsApp, email, dan formulir kontak.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Pintu Kami Selalu Terbuka"
        description="Untuk pertanyaan SPMB, kunjungan kampus, kemitraan, atau apa pun — sampaikan, kami siap membantu."
        crumbs={[{ label: "Kontak", href: "/contact" }]}
      />
      <ContactSection />
    </>
  );
}
