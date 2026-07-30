import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { NewsCard } from "@/components/shared/cards";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { news } from "@/lib/data/news";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Berita",
  description:
    "Berita dan cerita terbaru dari SMK Muhammadiyah 7 Gondanglegi.",
  path: "/news",
});

export default function NewsPage() {
  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        eyebrow="Berita"
        title="Kabar dari Kampus SMK Mutu"
        description="Prestasi, kegiatan, dan cerita dari sekolah."
        crumbs={[{ label: "Berita", href: "/news" }]}
      />

      <section className="pad-normal">
        <div className="container-site">
          {featured ? (
            <>
              <Reveal>
                <NewsCard post={featured} featured />
              </Reveal>
              <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <StaggerItem key={post.slug}>
                    <NewsCard post={post} />
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          ) : (
            <Reveal className="mx-auto flex max-w-md flex-col items-center gap-4 border border-dashed border-line bg-mist py-16 text-center">
              <span className="grid size-14 place-items-center bg-primary-100 text-primary-800">
                <Newspaper className="size-6" aria-hidden="true" />
              </span>
              <p className="font-bold text-ink">Belum ada berita terverifikasi</p>
              <p className="text-sm leading-relaxed text-slate-blue">
                Kami sedang mengumpulkan berita resmi bersama pihak sekolah.
                Kembali lagi nanti, atau ikuti kanal resmi sekolah untuk kabar
                terbaru.
              </p>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
